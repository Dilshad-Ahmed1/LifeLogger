import { useState } from 'react';
import { Task } from '../types';
import { CheckCircle2, Circle, Calendar, Trash2, Filter } from 'lucide-react';
import { storage } from '../storage';

interface TaskListProps {
  tasks: Task[];
  onUpdate: () => void;
}

type FilterType = 'all' | 'active' | 'completed';

export function TaskList({ tasks, onUpdate }: TaskListProps) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const handleToggleComplete = (taskId: string, completed: boolean) => {
    storage.updateTask(taskId, { completed: !completed });
    onUpdate();
  };

  const handleDelete = (taskId: string) => {
    storage.deleteTask(taskId);
    onUpdate();
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = (dateStr?: string) => {
    if (!dateStr) return false;
    return new Date(dateStr) < new Date();
  };

  const activeTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No tasks yet. Record a conversation with action items to see them here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="font-medium text-gray-700">Filter:</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({tasks.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'active'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active ({activeTasks})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'completed'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed ({completedTasks})
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-all ${
              task.completed ? 'opacity-75' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <button
                onClick={() => handleToggleComplete(task.id, task.completed)}
                className="mt-1 flex-shrink-0 transition-colors"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-400 hover:text-blue-500" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p
                  className={`text-gray-900 ${
                    task.completed ? 'line-through text-gray-500' : ''
                  }`}
                >
                  {task.description}
                </p>

                <div className="flex items-center gap-4 mt-2">
                  {task.dueDate && (
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        isOverdue(task.dueDate) && !task.completed
                          ? 'text-red-500 font-medium'
                          : 'text-gray-500'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(task.dueDate)}</span>
                      {isOverdue(task.dueDate) && !task.completed && (
                        <span className="text-xs">(Overdue)</span>
                      )}
                    </div>
                  )}
                  <span className="text-xs text-gray-400">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleDelete(task.id)}
                className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                title="Delete task"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && tasks.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No {filter} tasks found.</p>
        </div>
      )}
    </div>
  );
}
