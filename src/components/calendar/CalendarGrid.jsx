import React from "react";
import { Badge } from "@/components/ui/badge";
import { startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek } from "date-fns";

export default function CalendarGrid({ 
  currentDate, 
  selectedDate, 
  onDateSelect, 
  events, 
  getEventsForDate,
  clubs 
}) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getEventColor = (event) => {
    const colors = {
      meeting: 'bg-blue-500',
      workshop: 'bg-purple-500',
      social: 'bg-pink-500',
      fundraiser: 'bg-green-500',
      competition: 'bg-orange-500',
      community_service: 'bg-indigo-500'
    };
    return colors[event.event_type] || 'bg-gray-500';
  };

  const getClubName = (clubId) => {
    const club = clubs.find(c => c.id === clubId);
    return club ? club.name : 'Unknown Club';
  };

  return (
    <div className="w-full">
      {/* Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          const dayEvents = getEventsForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isSelected = isSameDay(day, selectedDate);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={index}
              onClick={() => onDateSelect(day)}
              className={`
                min-h-[100px] p-2 border border-gray-100 cursor-pointer transition-all duration-200
                ${isCurrentMonth ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 text-gray-400'}
                ${isSelected ? 'ring-2 ring-purple-500 bg-purple-50' : ''}
                ${isToday ? 'bg-blue-50 border-blue-200' : ''}
                hover:shadow-md
              `}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-medium ${isToday ? 'text-blue-600 font-bold' : ''}`}>
                  {day.getDate()}
                </span>
                {dayEvents.length > 0 && (
                  <Badge variant="secondary" className="text-xs px-1 bg-purple-100 text-purple-800">
                    {dayEvents.length}
                  </Badge>
                )}
              </div>
              
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className={`text-xs p-1 rounded text-white truncate ${getEventColor(event)}`}
                    title={`${event.title} - ${getClubName(event.club_id)}`}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-500 font-medium">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
