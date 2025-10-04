import { useState, useEffect } from 'react';
import { Mic, History, CheckSquare, Search, Plus, BarChart3, Heart, Bell } from 'lucide-react';
import { VoiceRecorder } from './components/VoiceRecorder';
import { ConversationList } from './components/ConversationList';
import { ConversationDetail } from './components/ConversationDetail';
import { TaskList } from './components/TaskList';
import { MemorySearch } from './components/MemorySearch';
import { WellnessTracker } from './components/WellnessTracker';
import { InsightsDashboard } from './components/InsightsDashboard';
import { RemindersCalendar } from './components/RemindersCalendar';
import { storage } from './storage';
import { aiAnalyzer } from './aiAnalyzer';
import { Conversation } from './types';

type View = 'record' | 'history' | 'tasks' | 'search' | 'wellness' | 'insights' | 'reminders';

function App() {
  const [currentView, setCurrentView] = useState<View>('insights');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [reminders, setReminders] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [wellnessEntries, setWellnessEntries] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setConversations(storage.getConversations());
    setTasks(storage.getTasks());
    setReminders(storage.getReminders());
    setEvents(storage.getCalendarEvents());
    setWellnessEntries(storage.getWellnessEntries());
  };

  const handleTranscriptComplete = (transcript: string, duration: number) => {
    const conversationId = crypto.randomUUID();

    const participants = aiAnalyzer.extractParticipants(transcript);
    const moodAnalysis = aiAnalyzer.analyzeMood(transcript);
    const relationshipInsights = aiAnalyzer.analyzeRelationship(transcript);
    const coachingTips = aiAnalyzer.generateCoachingTips(transcript, moodAnalysis, relationshipInsights);

    const conversation: Conversation = {
      id: conversationId,
      transcript,
      summary: aiAnalyzer.generateSummary(transcript),
      title: aiAnalyzer.generateTitle(transcript),
      createdAt: new Date().toISOString(),
      durationSeconds: duration,
      participants,
      moodAnalysis,
      relationshipInsights,
      coachingTips,
    };

    storage.saveConversation(conversation);

    const extractedTasks = aiAnalyzer.extractTasks(transcript, conversationId);
    if (extractedTasks.length > 0) {
      storage.saveTasks(extractedTasks);
    }

    const extractedReminders = aiAnalyzer.extractReminders(transcript, conversationId);
    if (extractedReminders.length > 0) {
      storage.saveReminders(extractedReminders);
    }

    const extractedEvents = aiAnalyzer.extractCalendarEvents(transcript, conversationId);
    if (extractedEvents.length > 0) {
      storage.saveCalendarEvents(extractedEvents);
    }

    loadData();
    setCurrentView('history');
  };

  const handleDeleteConversation = (id: string) => {
    storage.deleteConversation(id);
    loadData();
  };

  const NavButton = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all text-sm ${
        currentView === view
          ? 'bg-blue-500 text-white shadow-md'
          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <header className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">AI Life Assistant</h1>
            <p className="text-gray-600 text-base sm:text-lg">
              Your intelligent companion for memory, productivity, and personal growth
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-2">
            <NavButton view="insights" icon={BarChart3} label="Insights" />
            <NavButton view="record" icon={Plus} label="Record" />
            <NavButton view="history" icon={History} label="History" />
            <NavButton view="tasks" icon={CheckSquare} label="Tasks" />
            <NavButton view="reminders" icon={Bell} label="Schedule" />
            <NavButton view="search" icon={Search} label="Search" />
            <NavButton view="wellness" icon={Heart} label="Wellness" />
          </nav>
        </header>

        <main className="max-w-5xl mx-auto">
          {currentView === 'insights' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Insights</h2>
                <p className="text-gray-600">
                  Track your communication patterns, mood trends, and personal growth
                </p>
              </div>
              <InsightsDashboard conversations={conversations} />
            </div>
          )}

          {currentView === 'record' && (
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 sm:p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Mic className="w-8 h-8 text-blue-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Start Recording</h2>
                <p className="text-gray-600">
                  Record your conversation and get instant analysis including mood tracking,
                  task extraction, and personalized coaching
                </p>
              </div>
              <VoiceRecorder onTranscriptComplete={handleTranscriptComplete} />
            </div>
          )}

          {currentView === 'history' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Conversation History</h2>
                <p className="text-gray-600">
                  Browse past conversations with full context and AI-powered insights
                </p>
              </div>
              <ConversationList
                conversations={conversations}
                onDelete={handleDeleteConversation}
                onSelect={setSelectedConversation}
              />
            </div>
          )}

          {currentView === 'tasks' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Proactive Task Management</h2>
                <p className="text-gray-600">
                  Tasks automatically extracted from your conversations with smart categorization
                </p>
              </div>
              <TaskList tasks={tasks} onUpdate={loadData} />
            </div>
          )}

          {currentView === 'reminders' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Schedule & Reminders</h2>
                <p className="text-gray-600">
                  Your calendar events and reminders extracted automatically from conversations
                </p>
              </div>
              <RemindersCalendar
                reminders={reminders}
                events={events}
                onUpdate={loadData}
              />
            </div>
          )}

          {currentView === 'search' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Memory Search</h2>
                <p className="text-gray-600">
                  Ask questions about your past conversations with contextual AI-powered answers
                </p>
              </div>
              <MemorySearch />
            </div>
          )}

          {currentView === 'wellness' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Wellness Tracking</h2>
                <p className="text-gray-600">
                  Monitor your mood, stress levels, and emotional wellbeing over time
                </p>
              </div>
              <WellnessTracker entries={wellnessEntries} onUpdate={loadData} />
            </div>
          )}
        </main>
      </div>

      {selectedConversation && (
        <ConversationDetail
          conversation={selectedConversation}
          onClose={() => setSelectedConversation(null)}
        />
      )}
    </div>
  );
}

export default App;
