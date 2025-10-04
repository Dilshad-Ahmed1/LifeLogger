import { Conversation, Task, Reminder, CalendarEvent, PersonalGoal, WellnessEntry } from './types';

const CONVERSATIONS_KEY = 'conversations';
const TASKS_KEY = 'tasks';
const REMINDERS_KEY = 'reminders';
const EVENTS_KEY = 'calendar_events';
const GOALS_KEY = 'personal_goals';
const WELLNESS_KEY = 'wellness_entries';

export const storage = {
  getConversations(): Conversation[] {
    const data = localStorage.getItem(CONVERSATIONS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveConversation(conversation: Conversation): void {
    const conversations = this.getConversations();
    conversations.unshift(conversation);
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
  },

  updateConversation(id: string, updates: Partial<Conversation>): void {
    const conversations = this.getConversations().map(conv =>
      conv.id === id ? { ...conv, ...updates } : conv
    );
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
  },

  deleteConversation(id: string): void {
    const conversations = this.getConversations().filter(c => c.id !== id);
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));

    const tasks = this.getTasks().filter(t => t.conversationId !== id);
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));

    const reminders = this.getReminders().filter(r => r.conversationId !== id);
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));

    const events = this.getCalendarEvents().filter(e => e.conversationId !== id);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  },

  getTasks(): Task[] {
    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveTasks(tasks: Task[]): void {
    const existingTasks = this.getTasks();
    const allTasks = [...existingTasks, ...tasks];
    localStorage.setItem(TASKS_KEY, JSON.stringify(allTasks));
  },

  updateTask(id: string, updates: Partial<Task>): void {
    const tasks = this.getTasks().map(task =>
      task.id === id ? { ...task, ...updates } : task
    );
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },

  deleteTask(id: string): void {
    const tasks = this.getTasks().filter(t => t.id !== id);
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },

  getReminders(): Reminder[] {
    const data = localStorage.getItem(REMINDERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveReminders(reminders: Reminder[]): void {
    const existingReminders = this.getReminders();
    const allReminders = [...existingReminders, ...reminders];
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(allReminders));
  },

  updateReminder(id: string, updates: Partial<Reminder>): void {
    const reminders = this.getReminders().map(reminder =>
      reminder.id === id ? { ...reminder, ...updates } : reminder
    );
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
  },

  deleteReminder(id: string): void {
    const reminders = this.getReminders().filter(r => r.id !== id);
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
  },

  getCalendarEvents(): CalendarEvent[] {
    const data = localStorage.getItem(EVENTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveCalendarEvents(events: CalendarEvent[]): void {
    const existingEvents = this.getCalendarEvents();
    const allEvents = [...existingEvents, ...events];
    localStorage.setItem(EVENTS_KEY, JSON.stringify(allEvents));
  },

  deleteCalendarEvent(id: string): void {
    const events = this.getCalendarEvents().filter(e => e.id !== id);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  },

  getPersonalGoals(): PersonalGoal[] {
    const data = localStorage.getItem(GOALS_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePersonalGoal(goal: PersonalGoal): void {
    const goals = this.getPersonalGoals();
    goals.unshift(goal);
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  },

  updatePersonalGoal(id: string, updates: Partial<PersonalGoal>): void {
    const goals = this.getPersonalGoals().map(goal =>
      goal.id === id ? { ...goal, ...updates } : goal
    );
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  },

  deletePersonalGoal(id: string): void {
    const goals = this.getPersonalGoals().filter(g => g.id !== id);
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  },

  getWellnessEntries(): WellnessEntry[] {
    const data = localStorage.getItem(WELLNESS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveWellnessEntry(entry: WellnessEntry): void {
    const entries = this.getWellnessEntries();
    entries.unshift(entry);
    localStorage.setItem(WELLNESS_KEY, JSON.stringify(entries));
  },

  searchConversations(query: string, participant?: string, dateFrom?: string, dateTo?: string): Conversation[] {
    const conversations = this.getConversations();
    const lowerQuery = query.toLowerCase();

    return conversations.filter(conv => {
      const matchesQuery = !query ||
        conv.transcript.toLowerCase().includes(lowerQuery) ||
        conv.summary.toLowerCase().includes(lowerQuery) ||
        conv.title.toLowerCase().includes(lowerQuery);

      const matchesParticipant = !participant ||
        conv.participants.some(p => p.toLowerCase().includes(participant.toLowerCase()));

      const matchesDateRange = (!dateFrom || new Date(conv.createdAt) >= new Date(dateFrom)) &&
                               (!dateTo || new Date(conv.createdAt) <= new Date(dateTo));

      return matchesQuery && matchesParticipant && matchesDateRange;
    });
  }
};
