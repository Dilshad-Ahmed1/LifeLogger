import { Conversation } from '../types';
import { X, Calendar, Clock, Users, Heart, Brain, Lightbulb, Activity, AlertCircle } from 'lucide-react';

interface ConversationDetailProps {
  conversation: Conversation;
  onClose: () => void;
}

export function ConversationDetail({ conversation, onClose }: ConversationDetailProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds} seconds`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return remainingSeconds > 0
      ? `${minutes} minute${minutes !== 1 ? 's' : ''} ${remainingSeconds} second${remainingSeconds !== 1 ? 's' : ''}`
      : `${minutes} minute${minutes !== 1 ? 's' : ''}`;
  };

  const getMoodColor = (mood?: string) => {
    switch (mood) {
      case 'positive': return 'text-green-600 bg-green-50 border-green-200';
      case 'neutral': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'negative': return 'text-red-600 bg-red-50 border-red-200';
      case 'mixed': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStressColor = (stress?: string) => {
    switch (stress) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getEnergyIcon = (energy?: string) => {
    switch (energy) {
      case 'high': return '⚡';
      case 'medium': return '🔋';
      case 'low': return '🪫';
      default: return '🔋';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-start justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{conversation.title}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(conversation.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatTime(conversation.createdAt)}</span>
              </div>
              <div>
                <span className="text-gray-400">Duration:</span> {formatDuration(conversation.durationSeconds)}
              </div>
              {conversation.participants.length > 0 && (
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{conversation.participants.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          {conversation.moodAnalysis && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`rounded-lg p-4 border ${getMoodColor(conversation.moodAnalysis.overall)}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-5 h-5" />
                  <h4 className="font-semibold">Mood</h4>
                </div>
                <p className="text-2xl font-bold capitalize">{conversation.moodAnalysis.overall}</p>
                <p className="text-sm mt-1">{conversation.moodAnalysis.emotionalTone}</p>
              </div>

              <div className="rounded-lg p-4 border bg-orange-50 border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className={`w-5 h-5 ${getStressColor(conversation.moodAnalysis.stress)}`} />
                  <h4 className="font-semibold text-gray-900">Stress Level</h4>
                </div>
                <p className={`text-2xl font-bold capitalize ${getStressColor(conversation.moodAnalysis.stress)}`}>
                  {conversation.moodAnalysis.stress}
                </p>
              </div>

              <div className="rounded-lg p-4 border bg-cyan-50 border-cyan-200">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-cyan-600" />
                  <h4 className="font-semibold text-gray-900">Energy</h4>
                </div>
                <p className="text-2xl font-bold text-cyan-600 capitalize">
                  {getEnergyIcon(conversation.moodAnalysis.energy)} {conversation.moodAnalysis.energy}
                </p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Summary</h3>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-gray-700 whitespace-pre-wrap">{conversation.summary}</p>
            </div>
          </div>

          {conversation.relationshipInsights && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-gray-900">Empathy Score</h4>
                </div>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-green-600">
                    {Math.round(conversation.relationshipInsights.empathyScore)}%
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${conversation.relationshipInsights.empathyScore}%` }}
                  />
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-900">Conversation Balance</h4>
                </div>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-purple-600">
                    {Math.round(conversation.relationshipInsights.conversationBalance)}%
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${conversation.relationshipInsights.conversationBalance}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {conversation.relationshipInsights && conversation.relationshipInsights.improvementSuggestions.length > 0 && (
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-gray-900 mb-3">Communication Insights</h4>
              <ul className="space-y-2">
                {conversation.relationshipInsights.improvementSuggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {conversation.coachingTips && conversation.coachingTips.length > 0 && (
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-amber-600" />
                <h4 className="font-semibold text-gray-900">Coaching Tips</h4>
              </div>
              <ul className="space-y-2">
                {conversation.coachingTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-amber-500 font-bold mt-0.5">{idx + 1}.</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Transcript</h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {conversation.transcript}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 p-6">
          <button
            onClick={onClose}
            className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
