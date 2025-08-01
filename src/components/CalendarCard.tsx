import React, { useState, useEffect } from 'react';
import api, { CalendarEvent } from '../api';

const CalendarCard: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [events, setEvents] = useState<Record<number, string[]>>({});
  const [loading, setLoading] = useState<boolean>(true);
  
  // Sample data for March 2022
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysInMonth = 31; // March has 31 days
  const firstDayOfMonth = 2; // March 1, 2022 was a Tuesday (index 2)
  
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await api.getCalendarEvents(3, 2022); // March 2022
        
        // Convert API events to the format we need
        const eventsByDay: Record<number, string[]> = {};
        
        data.forEach(event => {
          const dateParts = event.date.split('/');
          const day = parseInt(dateParts[1]); // Get the day part
          
          if (!eventsByDay[day]) {
            eventsByDay[day] = [];
          }
          
          eventsByDay[day].push(event.title);
        });
        
        setEvents(eventsByDay);
      } catch (error) {
        console.error('Error fetching calendar events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);
  
  // Generate calendar days
  const calendarDays = [];
  
  // Add empty cells for days before the 1st of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">My Calendar</h2>
        <div className="text-purple-500 bg-purple-100 dark:bg-purple-900 dark:text-purple-300 p-2 rounded-lg transition-colors duration-200">
          📅
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 dark:border-purple-400"></div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium dark:text-white">March 2022</h3>
            <div className="flex space-x-2">
              <button className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                ◀️
              </button>
              <button className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                ▶️
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-1">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => (
              <div 
                key={index} 
                className={`aspect-square flex flex-col items-center justify-center rounded-lg cursor-pointer relative transition-colors duration-200 ${day === null ? '' : 'hover:bg-gray-100 dark:hover:bg-gray-700'} ${
                  day === selectedDate ? 'bg-blue-500 text-white hover:bg-blue-500 dark:hover:bg-blue-600' : ''
                } ${events[day as number] && day !== selectedDate ? 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-30' : ''}`}
                onClick={() => day !== null && setSelectedDate(day)}
              >
                {day !== null && (
                  <>
                    <span className={`text-sm ${day === selectedDate ? 'font-bold' : ''} ${day !== selectedDate ? 'dark:text-white' : ''}`}>{day}</span>
                    {events[day] && events[day].length > 0 && day !== selectedDate && (
                      <span className="absolute bottom-1 w-1 h-1 bg-blue-500 rounded-full"></span>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
          
          {selectedDate && events[selectedDate] && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Events on March {selectedDate}</h4>
              <div className="space-y-2">
                {events[selectedDate].map((event, index) => (
                  <div key={index} className="text-sm bg-blue-50 dark:bg-blue-900 dark:bg-opacity-30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-lg">
                    {event}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CalendarCard;