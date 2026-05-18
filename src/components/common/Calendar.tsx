import React from 'react';
import type { CalendarEvent } from '@/types/index';
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';

interface CalendarProps {
  events: CalendarEvent[];
  month?: number;
  year?: number;
}

const Calendar: React.FC<CalendarProps> = ({ events, month, year }) => {
  const today = new Date();
  const currentMonth = month || today.getMonth();
  const currentYear = year || today.getFullYear();

  const getDaysInMonth = (m: number, y: number) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (m: number, y: number) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const days = [];

  // Empty cells
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthName = format(new Date(currentYear, currentMonth), 'MMMM yyyy', { locale: es });

  const getEventsForDay = (day: number | null) => {
    if (!day) return [];
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date.startsWith(dateStr));
  };

  return (
    <div className="card">
      <h3 className="font-hebrew font-bold text-2xl mb-6 capitalize">{monthName}</h3>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Day headers */}
        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab'].map((day) => (
          <div key={day} className="text-center font-bold text-sm text-gray-600 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}

        {/* Day cells */}
        {days.map((day, idx) => {
          const dayEvents = getEventsForDay(day);
          return (
            <div
              key={idx}
              className={`
                min-h-24 p-2 rounded-lg border
                ${day === null
                  ? 'bg-gray-50 dark:bg-gray-800 border-transparent'
                  : day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()
                  ? 'bg-primary-100 dark:bg-primary-900 border-primary-300 dark:border-primary-700'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }
              `}
            >
              {day && (
                <>
                  <div className="font-bold text-sm mb-1">{day}</div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map((event, eventIdx) => (
                      <div
                        key={eventIdx}
                        className="text-xs bg-primary-200 dark:bg-primary-800 text-primary-800 dark:text-primary-100 px-1 py-0.5 rounded truncate"
                        title={event.title}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500">+{dayEvents.length - 2} más</div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      {events.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h4 className="font-bold text-sm mb-3">Próximos eventos</h4>
          <div className="space-y-2">
            {events.slice(0, 5).map((event, idx) => (
              <div key={idx} className="text-sm">
                <div className="font-hebrew font-semibold">{event.title}</div>
                <div className="text-gray-600 dark:text-gray-400 text-xs">
                  {format(parse(event.date, 'yyyy-MM-dd', new Date()), 'd MMMM yyyy', { locale: es })}
                </div>
                {event.hebrew && (
                  <div className="text-gray-500 text-xs font-hebrew">{event.hebrew}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
