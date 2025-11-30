import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Plus } from 'lucide-react';
import { format } from 'date-fns';
import CreateEventModal from '../calendar/CreateEventModal';

export default function ClubEvents({ events, isLeader, clubId, onRefresh }) {
  const [showCreateModal, setShowCreateModal] = useState(false);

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
  
  const upcomingEvents = events.filter(e => new Date(e.start_date) >= new Date());

  const handleEventCreated = () => {
    setShowCreateModal(false);
    if (onRefresh) {
      onRefresh();
    }
  };

  return (
    <>
      <Card className="club-card border-0 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Upcoming Events</CardTitle>
          {isLeader && (
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Event
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingEvents.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No upcoming events scheduled</p>
            ) : (
              upcomingEvents.map((event) => (
                <div key={event.id} className="p-4 bg-white/50 rounded-lg border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    <Badge className={getEventTypeColor(event.event_type)}>
                      {event.event_type.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(new Date(event.start_date), 'MMM d, yyyy h:mm a')}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {event.location}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
      {showCreateModal && (
        <CreateEventModal 
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleEventCreated}
          clubs={[]} // Not needed as we pass default club id
          defaultClubId={clubId}
        />
      )}
    </>
  );
}
