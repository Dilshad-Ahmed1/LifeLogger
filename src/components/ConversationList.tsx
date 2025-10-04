import { Conversation } from '../types';
import { Calendar, Clock, Trash2 } from 'lucide-react';

interface ConversationListProps {
  conversations: Conversation[];
  onDelete: (id: string) => void;
  onSelect: (conversation: Conversation) => void;
}

export function ConversationList({ conversations, onDelete, onSelect }: ConversationListProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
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
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
  };

  if (conversations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No conversations yet. Start recording to create your first memory.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {conversations.map((conversation) => (
        <div
          key={conversation.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => onSelect(conversation)}
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900 flex-1">
                {conversation.title}
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(conversation.id);
                }}
                className="text-gray-400 hover:text-red-500 transition-colors ml-4"
                title="Delete conversation"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(conversation.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatTime(conversation.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-gray-400">Duration:</span>
                <span>{formatDuration(conversation.durationSeconds)}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded p-4 mb-3">
              <p className="text-sm font-medium text-gray-700 mb-2">Summary:</p>
              <p className="text-gray-600 text-sm whitespace-pre-wrap">{conversation.summary}</p>
            </div>

            <div className="text-xs text-gray-500">
              <span className="font-medium">Preview: </span>
              {conversation.transcript.substring(0, 150)}
              {conversation.transcript.length > 150 ? '...' : ''}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
