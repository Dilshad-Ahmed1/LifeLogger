import { Reminder, CalendarEvent } from '../types';
import { Bell, Calendar, MapPin, Users, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { storage } from '../storage';

interface RemindersCalendarProps {
  reminders: Reminder[];
  events: CalendarEvent[];
  onUpdate: () => void;
}

export function RemindersCalendar({ reminders, events, onUpdate }: RemindersCalendarProps) {
  const handleToggleReminder = (id: string, completed: boolean) => {
    storage.updateReminder(id, { completed: !completed });
    onUpdate();
  };

  const handleDeleteReminder = (id: string) => {
    storage.deleteReminder(id);
    onUpdate();
  };

  const handleDeleteEvent = (id: string) => {
    storage.deleteCalendarEvent(id);
    onUpdate();
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
  };

  const isUpcoming = (dateStr: string) => {
    return new Date(dateStr) > new Date();
  };

  const isPast = (dateStr: string) => {
    return new Date(dateStr) < new Date();
  };

  const upcomingReminders = reminders.filter(r => !r.completed && isUpcoming(r.reminderDate));
  const completedReminders = reminders.filter(r => r.completed);
  const upcomingEvents = events.filter(e => isUpcoming(e.eventDate));
  const pastEvents = events.filter(e => isPast(e.eventDate));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Bell className="w-6 h-6 text-blue-500" />
          Reminders ({upcomingReminders.length} upcoming)
        </h2>

        {upcomingReminders.length === 0 && completedReminders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No reminders yet. They'll appear here when extracted from your conversations.
          </p>
        ) : (
          <div className="space-y-3">
            {upcomingReminders.map((reminder) => {
              const { date, time } = formatDateTime(reminder.reminderDate);
              return (
                <div
                  key={reminder.id}
                  className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <button
                    onClick={() => handleToggleReminder(reminder.id, reminder.completed)}
                    className="mt-1 flex-shrink-0"
                  >
                    <Circle className="w-5 h-5 text-blue-500 hover:text-blue-600" />
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-medium">{reminder.description}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {date} at {time}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteReminder(reminder.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              );
            })}

            {completedReminders.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-gray-700 mt-6 mb-2">Completed</h3>
                {completedReminders.slice(0, 5).map((reminder) => {
                  const { date } = formatDateTime(reminder.reminderDate);
                  return (
                    <div
                      key={reminder.id}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 opacity-60"
                    >
                      <button
                        onClick={() => handleToggleReminder(reminder.id, reminder.completed)}
                        className="mt-1 flex-shrink-0"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      </button>

                      <div className="flex-1 min-w-0">
                        <p className="text-gray-700 line-through">{reminder.description}</p>
                        <p className="text-sm text-gray-500 mt-1">{date}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteReminder(reminder.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-purple-500" />
          Calendar Events ({upcomingEvents.length} upcoming)
        </h2>

        {upcomingEvents.length === 0 && pastEvents.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No events yet. They'll appear here when extracted from your conversations.
          </p>
        ) : (
          <div className="space-y-3">
            {upcomingEvents.map((event) => {
              const { date, time } = formatDateTime(event.eventDate);
              return (
                <div
                  key={event.id}
                  className="p-4 bg-purple-50 rounded-lg border border-purple-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{event.title}</h3>
                    <button
                      onClick={() => handleDeleteEvent(event.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-gray-700 text-sm mb-3">{event.description}</p>

                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{date} at {time}</span>
                    </div>

                    {event.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    )}

                    {event.participants.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{event.participants.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {pastEvents.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-gray-700 mt-6 mb-2">Past Events</h3>
                {pastEvents.slice(0, 5).map((event) => {
                  const { date, time } = formatDateTime(event.eventDate);
                  return (
                    <div
                      key={event.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 opacity-60"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-700">{event.title}</h3>
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{date} at {time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
