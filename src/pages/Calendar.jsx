import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Event } from "@/entities/Event";
import { Club } from "@/entities/Club";
import { ClubMembership } from "@/entities/ClubMembership";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Users,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";

import EventCard from "../components/calendar/EventCard";
import CalendarGrid from "../components/calendar/CalendarGrid";
import CreateEventModal from "../components/calendar/CreateEventModal";

export default function Calendar() {
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedClub, setSelectedClub] = useState('all');
  const [selectedEventType, setSelectedEventType] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      const [allEvents, allClubs] = await Promise.all([
        Event.list(),
        Club.filter({ status: 'active' })
      ]);

      let relevantEvents = allEvents;
      
      // Filter events based on user role
      if (currentUser.role === 'student') {
        const memberships = await ClubMembership.filter({ 
          user_email: currentUser.email, 
          status: 'approved' 
        });
        const myClubIds = memberships.map(m => m.club_id);
        relevantEvents = allEvents.filter(event => 
          myClubIds.includes(event.club_id)
        );
      }

      setEvents(relevantEvents);
      setClubs(allClubs);
    } catch (error) {
      console.error("Error loading calendar data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getEventsForDate = (date) => {
    return getFilteredEvents().filter(event => 
      isSameDay(new Date(event.start_date), date)
    );
  };

  const getFilteredEvents = () => {
    let filtered = events;
    
    if (selectedClub !== 'all') {
      filtered = filtered.filter(event => event.club_id === selectedClub);
    }
    
    if (selectedEventType !== 'all') {
      filtered = filtered.filter(event => event.event_type === selectedEventType);
    }
    
    return filtered;
  };

  const getEventTypeColor = (eventType) => {
    const colors = {
      meeting: 'bg-blue-100 text-blue-800',
      workshop: 'bg-purple-100 text-purple-800',
      social: 'bg-pink-100 text-pink-800',
      fundraiser: 'bg-green-100 text-green-800',
      competition: 'bg-orange-100 text-orange-800',
      community_service: 'bg-indigo-100 text-indigo-800'
    };
    return colors[eventType] || 'bg-gray-100 text-gray-800';
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => 
      direction === 'prev' ? subMonths(prev, 1) : addMonths(prev, 1)
    );
  };

  const getTodaysEvents = () => {
    return getEventsForDate(new Date());
  };

  const getUpcomingEvents = () => {
    return getFilteredEvents()
      .filter(event => new Date(event.start_date) > new Date())
      .sort((a, b) => new Date(a.start_date) - new Date(b.start_date))
      .slice(0, 5);
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 gradient-bg min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Event Calendar</h1>
            <p className="text-gray-600">Stay updated with all club activities and events</p>
          </div>
          <div className="flex items-center gap-3">
            {(user?.role === 'admin' || user?.role === 'teacher') && (
              <Button 
                onClick={() => setShowCreateModal(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Select value={selectedClub} onValueChange={setSelectedClub}>
            <SelectTrigger className="w-full md:w-48 bg-white/70">
              <SelectValue placeholder="Filter by club" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Clubs</SelectItem>
              {clubs.map(club => (
                <SelectItem key={club.id} value={club.id}>{club.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedEventType} onValueChange={setSelectedEventType}>
            <SelectTrigger className="w-full md:w-48 bg-white/70">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="meeting">Meeting</SelectItem>
              <SelectItem value="workshop">Workshop</SelectItem>
              <SelectItem value="social">Social</SelectItem>
              <SelectItem value="fundraiser">Fundraiser</SelectItem>
              <SelectItem value="competition">Competition</SelectItem>
              <SelectItem value="community_service">Community Service</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <Card className="club-card border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">
                    {format(currentDate, 'MMMM yyyy')}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => navigateMonth('prev')}
                      className="h-8 w-8"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => navigateMonth('next')}
                      className="h-8 w-8"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CalendarGrid
                  currentDate={currentDate}
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                  events={getFilteredEvents()}
                  getEventsForDate={getEventsForDate}
                  clubs={clubs}
                />
              </CardContent>
            </Card>
          </div>

          {/* Events Sidebar */}
          <div className="space-y-6">
            {/* Today's Events */}
            <Card className="club-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getTodaysEvents().length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No events today</p>
                  ) : (
                    getTodaysEvents().map((event, index) => (
                      <EventCard key={index} event={event} compact={true} clubs={clubs} />
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Selected Date Events */}
            {!isSameDay(selectedDate, new Date()) && (
              <Card className="club-card border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">
                    {format(selectedDate, 'MMMM d, yyyy')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {getEventsForDate(selectedDate).length === 0 ? (
                      <p className="text-gray-500 text-center py-4">No events on this day</p>
                    ) : (
                      getEventsForDate(selectedDate).map((event, index) => (
                        <EventCard key={index} event={event} compact={true} clubs={clubs} />
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Upcoming Events */}
            <Card className="club-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Upcoming</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getUpcomingEvents().length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No upcoming events</p>
                  ) : (
                    getUpcomingEvents().map((event, index) => (
                      <EventCard key={index} event={event} compact={true} clubs={clubs} />
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <CreateEventModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={async (eventData) => {
            await Event.create(eventData);
            loadData();
            setShowCreateModal(false);
          }}
          clubs={clubs}
        />
      )}
    </div>
  );
}
