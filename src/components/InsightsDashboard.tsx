import { Conversation } from '../types';
import { Brain, Heart, Users, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';

interface InsightsDashboardProps {
  conversations: Conversation[];
}

export function InsightsDashboard({ conversations }: InsightsDashboardProps) {
  if (conversations.length === 0) {
    return (
      <div className="text-center py-12">
        <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">
          Record conversations to see insights and analytics
        </p>
      </div>
    );
  }

  const recentConversations = conversations.slice(0, 10);

  const moodDistribution = {
    positive: 0,
    neutral: 0,
    negative: 0,
    mixed: 0,
  };

  const stressLevels = {
    high: 0,
    medium: 0,
    low: 0,
  };

  const totalParticipants = new Set<string>();
  let totalConflicts = 0;
  let totalEmpathyScore = 0;

  recentConversations.forEach((conv) => {
    if (conv.moodAnalysis) {
      moodDistribution[conv.moodAnalysis.overall]++;
      stressLevels[conv.moodAnalysis.stress]++;
    }
    if (conv.relationshipInsights) {
      totalEmpathyScore += conv.relationshipInsights.empathyScore;
      if (conv.relationshipInsights.conflictDetected) totalConflicts++;
    }
    conv.participants.forEach((p) => totalParticipants.add(p));
  });

  const avgEmpathyScore = recentConversations.length > 0
    ? totalEmpathyScore / recentConversations.length
    : 0;

  const getMoodPercentage = (mood: keyof typeof moodDistribution) =>
    recentConversations.length > 0
      ? ((moodDistribution[mood] / recentConversations.length) * 100).toFixed(0)
      : '0';

  const allCoachingTips = recentConversations
    .flatMap((conv) => conv.coachingTips || [])
    .filter((tip, index, self) => self.indexOf(tip) === index)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <Brain className="w-6 h-6 text-blue-500" />
            <h3 className="font-semibold text-gray-900">Conversations</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{conversations.length}</p>
          <p className="text-sm text-gray-600 mt-1">Total recorded</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
          <div className="flex items-center gap-3 mb-3">
            <Heart className="w-6 h-6 text-green-500" />
            <h3 className="font-semibold text-gray-900">Empathy</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{avgEmpathyScore.toFixed(0)}%</p>
          <p className="text-sm text-gray-600 mt-1">Average score</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-6 h-6 text-purple-500" />
            <h3 className="font-semibold text-gray-900">Connections</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalParticipants.size}</p>
          <p className="text-sm text-gray-600 mt-1">People you've talked to</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 border border-orange-200">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle className="w-6 h-6 text-orange-500" />
            <h3 className="font-semibold text-gray-900">Conflicts</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalConflicts}</p>
          <p className="text-sm text-gray-600 mt-1">Detected recently</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Mood Distribution
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Positive</span>
                <span className="font-medium text-green-600">{getMoodPercentage('positive')}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${getMoodPercentage('positive')}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Neutral</span>
                <span className="font-medium text-blue-600">{getMoodPercentage('neutral')}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${getMoodPercentage('neutral')}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Mixed</span>
                <span className="font-medium text-yellow-600">{getMoodPercentage('mixed')}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500"
                  style={{ width: `${getMoodPercentage('mixed')}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Negative</span>
                <span className="font-medium text-red-600">{getMoodPercentage('negative')}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${getMoodPercentage('negative')}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            Stress Levels
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">High Stress</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500"
                    style={{
                      width: `${
                        ((stressLevels.high / Math.max(1, recentConversations.length)) * 100)
                      }%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 w-12 text-right">
                  {stressLevels.high}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Medium Stress</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-500"
                    style={{
                      width: `${
                        ((stressLevels.medium / Math.max(1, recentConversations.length)) * 100)
                      }%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 w-12 text-right">
                  {stressLevels.medium}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Low Stress</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500"
                    style={{
                      width: `${
                        ((stressLevels.low / Math.max(1, recentConversations.length)) * 100)
                      }%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 w-12 text-right">
                  {stressLevels.low}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {allCoachingTips.length > 0 && (
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg shadow-sm border border-amber-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Personalized Coaching Tips
          </h3>
          <div className="space-y-2">
            {allCoachingTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center flex-shrink-0 text-sm font-medium mt-0.5">
                  {index + 1}
                </div>
                <p className="text-gray-700 flex-1">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
