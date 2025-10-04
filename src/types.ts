export interface Conversation {
  id: string;
  transcript: string;
  summary: string;
  title: string;
  createdAt: string;
  durationSeconds: number;
  participants: string[];
  moodAnalysis?: MoodAnalysis;
  relationshipInsights?: RelationshipInsights;
  coachingTips?: string[];
}

export interface Task {
  id: string;
  conversationId: string;
  description: string;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
  category: 'personal' | 'work' | 'health' | 'social';
}

export interface Reminder {
  id: string;
  conversationId: string;
  description: string;
  reminderDate: string;
  completed: boolean;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  conversationId: string;
  title: string;
  description: string;
  eventDate: string;
  location?: string;
  participants: string[];
  createdAt: string;
}

export interface MoodAnalysis {
  overall: 'positive' | 'neutral' | 'negative' | 'mixed';
  energy: 'high' | 'medium' | 'low';
  stress: 'high' | 'medium' | 'low';
  keywords: string[];
  emotionalTone: string;
}

export interface RelationshipInsights {
  conversationBalance: number;
  empathyScore: number;
  conflictDetected: boolean;
  improvementSuggestions: string[];
}

export interface PersonalGoal {
  id: string;
  title: string;
  description: string;
  category: 'emotional' | 'social' | 'career' | 'health';
  targetDate?: string;
  progress: number;
  milestones: string[];
  createdAt: string;
}

export interface WellnessEntry {
  id: string;
  conversationId?: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible';
  stress: number;
  energy: number;
  notes: string;
}
