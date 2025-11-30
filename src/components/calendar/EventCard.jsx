import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users } from "lucide-react";
import { format } from "date-fns";

export default function EventCard({ event, compact = false, clubs = [] }) {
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

  const getClubName = (clubId) => {
    const club = clubs.find(c => c.id === clubId);
    return club ? club.name : 'Unknown Club';
  };

  if (compact) {
    return (
      <div className="p-3 bg-white/50 rounded-lg border border-gray-100 hover:bg-white/70 transition-colors">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 text-sm">{event.title}</h4>
            <p className="text-xs text-gray-600">{getClubName(event.club_id)}</p>
          </div>
          <Badge className={getEventTypeColor(event.event_type)}>
            {event.event_type.replace('_', ' ')}
          </Badge>
        </div>
        <div className="flex items-center text-xs text-gray-500 space-x-3">
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {format(new Date(event.start_date), 'h:mm a')}
          </div>
          <div className="flex items-center">
            <MapPin className="w-3 h-3 mr-1" />
            {event.location}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className="club-card border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{event.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{getClubName(event.club_id)}</p>
            <p className="text-gray-600 text-sm">{event.description}</p>
          </div>
          <Badge className={getEventTypeColor(event.event_type)}>
            {event.event_type.replace('_', ' ')}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-2" />
            {format(new Date(event.start_date), 'MMM d, yyyy h:mm a')}
            {event.end_date && ` - ${format(new Date(event.end_date), 'h:mm a')}`}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-2" />
            {event.location}
          </div>
          {event.max_attendees && (
            <div className="flex items-center text-sm text-gray-500">
              <Users className="w-4 h-4 mr-2" />
              Max {event.max_attendees} attendees
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
