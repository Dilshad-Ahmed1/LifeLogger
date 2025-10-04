import { useState } from 'react';
import { WellnessEntry } from '../types';
import { Heart, TrendingUp, Activity, Calendar } from 'lucide-react';
import { storage } from '../storage';

interface WellnessTrackerProps {
  entries: WellnessEntry[];
  onUpdate: () => void;
}

export function WellnessTracker({ entries, onUpdate }: WellnessTrackerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [mood, setMood] = useState<'great' | 'good' | 'okay' | 'bad' | 'terrible'>('good');
  const [stress, setStress] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    const entry: WellnessEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      mood,
      stress,
      energy,
      notes,
    };

    storage.saveWellnessEntry(entry);
    setShowAddForm(false);
    setNotes('');
    onUpdate();
  };

  const getMoodColor = (moodValue: string) => {
    switch (moodValue) {
      case 'great': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'okay': return 'text-yellow-600';
      case 'bad': return 'text-orange-600';
      case 'terrible': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getMoodEmoji = (moodValue: string) => {
    switch (moodValue) {
      case 'great': return '😄';
      case 'good': return '🙂';
      case 'okay': return '😐';
      case 'bad': return '😟';
      case 'terrible': return '😢';
      default: return '😐';
    }
  };

  const averageStress = entries.length > 0
    ? entries.slice(0, 7).reduce((acc, e) => acc + e.stress, 0) / Math.min(7, entries.length)
    : 0;

  const averageEnergy = entries.length > 0
    ? entries.slice(0, 7).reduce((acc, e) => acc + e.energy, 0) / Math.min(7, entries.length)
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-6 border border-pink-200">
          <div className="flex items-center gap-3 mb-3">
            <Heart className="w-6 h-6 text-pink-500" />
            <h3 className="font-semibold text-gray-900">Avg Stress</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{averageStress.toFixed(1)}/10</p>
          <p className="text-sm text-gray-600 mt-1">Last 7 days</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="w-6 h-6 text-blue-500" />
            <h3 className="font-semibold text-gray-900">Avg Energy</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{averageEnergy.toFixed(1)}/10</p>
          <p className="text-sm text-gray-600 mt-1">Last 7 days</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-6 h-6 text-green-500" />
            <h3 className="font-semibold text-gray-900">Total Entries</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{entries.length}</p>
          <p className="text-sm text-gray-600 mt-1">All time</p>
        </div>
      </div>

      {!showAddForm ? (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Log Today's Wellness
        </button>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">How are you feeling today?</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
              <div className="flex gap-3">
                {(['great', 'good', 'okay', 'bad', 'terrible'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`flex-1 py-3 rounded-lg border-2 transition-all ${
                      mood === m
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{getMoodEmoji(m)}</div>
                    <div className="text-xs font-medium text-gray-700 capitalize">{m}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stress Level: {stress}/10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Energy Level: {energy}/10
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any thoughts or observations about your day..."
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Save Entry
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">Recent Entries</h3>
        {entries.slice(0, 10).map((entry) => (
          <div
            key={entry.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                <div>
                  <p className={`font-medium ${getMoodColor(entry.mood)} capitalize`}>
                    {entry.mood}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(entry.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-600">
                <div>Stress: {entry.stress}/10</div>
                <div>Energy: {entry.energy}/10</div>
              </div>
            </div>
            {entry.notes && (
              <p className="text-sm text-gray-700 mt-2 pl-11">{entry.notes}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
