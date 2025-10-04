import { Task, MoodAnalysis, RelationshipInsights, Reminder, CalendarEvent, Conversation } from './types';

export const aiAnalyzer = {
  generateSummary(transcript: string): string {
    const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0);

    if (sentences.length === 0) return 'No content to summarize.';
    if (sentences.length <= 3) return sentences.join('. ') + '.';

    const keyPoints: string[] = [];

    if (sentences.length > 0) keyPoints.push(sentences[0].trim());
    if (sentences.length > Math.floor(sentences.length / 2)) {
      keyPoints.push(sentences[Math.floor(sentences.length / 2)].trim());
    }
    if (sentences.length > 1) keyPoints.push(sentences[sentences.length - 1].trim());

    return keyPoints.map((point, idx) => `${idx + 1}. ${point}`).join('\n');
  },

  generateTitle(transcript: string): string {
    const words = transcript.split(/\s+/).slice(0, 6).join(' ');
    return words.length > 50 ? words.substring(0, 47) + '...' : words || 'Untitled Conversation';
  },

  extractParticipants(transcript: string): string[] {
    const participants: Set<string> = new Set();
    const namePatterns = [
      /(?:with|met|talked to|spoke with|called|meeting with)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/g,
      /([A-Z][a-z]+)\s+(?:said|mentioned|told me|asked)/g,
    ];

    namePatterns.forEach(pattern => {
      let match;
      while ((match = pattern.exec(transcript)) !== null) {
        const name = match[1].trim();
        if (name.length > 2 && name.length < 30) {
          participants.add(name);
        }
      }
    });

    return Array.from(participants).slice(0, 5);
  },

  analyzeMood(transcript: string): MoodAnalysis {
    const lowerTranscript = transcript.toLowerCase();

    const positiveWords = ['happy', 'great', 'excellent', 'good', 'wonderful', 'excited', 'love', 'amazing', 'fantastic', 'awesome'];
    const negativeWords = ['sad', 'bad', 'terrible', 'awful', 'hate', 'angry', 'frustrated', 'upset', 'worried', 'anxious'];
    const stressWords = ['stressed', 'overwhelmed', 'pressure', 'deadline', 'urgent', 'rush', 'panic', 'busy', 'hectic'];

    let positiveCount = 0;
    let negativeCount = 0;
    let stressCount = 0;

    positiveWords.forEach(word => {
      if (lowerTranscript.includes(word)) positiveCount++;
    });

    negativeWords.forEach(word => {
      if (lowerTranscript.includes(word)) negativeCount++;
    });

    stressWords.forEach(word => {
      if (lowerTranscript.includes(word)) stressCount++;
    });

    const overall = positiveCount > negativeCount ? 'positive' :
                    negativeCount > positiveCount ? 'negative' :
                    (positiveCount > 0 && negativeCount > 0) ? 'mixed' : 'neutral';

    const stress = stressCount > 3 ? 'high' : stressCount > 1 ? 'medium' : 'low';

    const hasHighEnergy = /energetic|pumped|motivated|excited/i.test(transcript);
    const hasLowEnergy = /tired|exhausted|drained|sleepy/i.test(transcript);
    const energy = hasHighEnergy ? 'high' : hasLowEnergy ? 'low' : 'medium';

    const keywords: string[] = [];
    [...positiveWords, ...negativeWords].forEach(word => {
      if (lowerTranscript.includes(word)) keywords.push(word);
    });

    const emotionalTone = overall === 'positive' ? 'You seem upbeat and optimistic' :
                         overall === 'negative' ? 'You might be dealing with some challenges' :
                         overall === 'mixed' ? 'You\'re experiencing mixed emotions' :
                         'Your conversation seems neutral and balanced';

    return {
      overall,
      energy,
      stress,
      keywords: keywords.slice(0, 5),
      emotionalTone,
    };
  },

  analyzeRelationship(transcript: string): RelationshipInsights {
    const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const questionCount = (transcript.match(/\?/g) || []).length;
    const empathyWords = ['understand', 'feel', 'appreciate', 'sorry', 'thank', 'grateful', 'support'];
    const conflictWords = ['disagree', 'wrong', 'but', 'however', 'argument', 'fight', 'issue', 'problem'];

    let empathyScore = 0;
    empathyWords.forEach(word => {
      if (transcript.toLowerCase().includes(word)) empathyScore++;
    });

    let conflictDetected = false;
    conflictWords.forEach(word => {
      if (transcript.toLowerCase().includes(word)) conflictDetected = true;
    });

    const conversationBalance = Math.min(100, (questionCount / Math.max(1, sentences.length)) * 200);
    const normalizedEmpathy = Math.min(100, (empathyScore / Math.max(1, sentences.length)) * 100);

    const improvementSuggestions: string[] = [];

    if (conversationBalance < 30) {
      improvementSuggestions.push('Try asking more open-ended questions to show interest');
    }

    if (normalizedEmpathy < 30) {
      improvementSuggestions.push('Use more empathetic language to show understanding');
    }

    if (conflictDetected) {
      improvementSuggestions.push('Focus on active listening and finding common ground');
      improvementSuggestions.push('Use "I" statements instead of "you" statements');
    }

    if (improvementSuggestions.length === 0) {
      improvementSuggestions.push('Great conversation! Keep maintaining this positive communication style');
    }

    return {
      conversationBalance,
      empathyScore: normalizedEmpathy,
      conflictDetected,
      improvementSuggestions,
    };
  },

  generateCoachingTips(_transcript: string, moodAnalysis: MoodAnalysis, relationshipInsights: RelationshipInsights): string[] {
    const tips: string[] = [];

    if (moodAnalysis.stress === 'high') {
      tips.push('Consider taking breaks throughout your day to manage stress levels');
      tips.push('Try deep breathing or mindfulness exercises when feeling overwhelmed');
    }

    if (moodAnalysis.energy === 'low') {
      tips.push('Ensure you\'re getting adequate sleep and staying hydrated');
      tips.push('Regular physical activity can boost your energy levels');
    }

    if (moodAnalysis.overall === 'negative') {
      tips.push('Acknowledge your feelings - it\'s okay to have difficult days');
      tips.push('Reach out to friends or a professional if you need support');
    }

    if (relationshipInsights.conflictDetected) {
      tips.push('Take time to cool down before addressing conflicts');
      tips.push('Practice active listening - try to understand before being understood');
    }

    if (relationshipInsights.empathyScore < 40) {
      tips.push('Show more empathy by acknowledging others\' feelings');
      tips.push('Use phrases like "I understand" or "That must be difficult"');
    }

    if (tips.length === 0) {
      tips.push('You\'re doing great! Keep up the positive communication');
      tips.push('Continue reflecting on your conversations for personal growth');
    }

    return tips.slice(0, 4);
  },

  extractTasks(transcript: string, conversationId: string): Task[] {
    const tasks: Task[] = [];

    const taskPatterns = [
      /(?:need to|have to|must|should|will|gonna|going to)\s+([^.!?]+)/gi,
      /(?:remind me to|remember to|don't forget to)\s+([^.!?]+)/gi,
      /(?:task:|todo:|action item:)\s*([^.!?]+)/gi,
    ];

    const dueDatePattern = /(?:by|until|before|on)\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|next week|today)/gi;

    taskPatterns.forEach(pattern => {
      let match;
      while ((match = pattern.exec(transcript)) !== null) {
        const description = match[1].trim();

        if (description.length > 10 && description.length < 200) {
          let dueDate: string | undefined;
          const dueDateMatch = dueDatePattern.exec(description);
          if (dueDateMatch) {
            dueDate = this.parseDateString(dueDateMatch[1]);
          }

          const priority = this.determinePriority(description);
          const category = this.determineCategory(description);

          tasks.push({
            id: crypto.randomUUID(),
            conversationId,
            description: description.charAt(0).toUpperCase() + description.slice(1),
            completed: false,
            dueDate,
            priority,
            category,
            createdAt: new Date().toISOString(),
          });
        }
      }
    });

    const uniqueTasks = tasks.filter((task, index, self) =>
      index === self.findIndex(t =>
        t.description.toLowerCase() === task.description.toLowerCase()
      )
    );

    return uniqueTasks.slice(0, 10);
  },

  extractReminders(transcript: string, conversationId: string): Reminder[] {
    const reminders: Reminder[] = [];
    const reminderPattern = /(?:remind me|reminder|don't forget)\s+(?:to\s+)?([^.!?]+)/gi;

    let match;
    while ((match = reminderPattern.exec(transcript)) !== null) {
      const description = match[1].trim();
      if (description.length > 5 && description.length < 200) {
        const dateMatch = /(?:on|at|by)\s+([^.!?,]+)/i.exec(description);
        const reminderDate = dateMatch ? this.parseDateString(dateMatch[1]) : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

        reminders.push({
          id: crypto.randomUUID(),
          conversationId,
          description: description.charAt(0).toUpperCase() + description.slice(1),
          reminderDate,
          completed: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    return reminders.slice(0, 5);
  },

  extractCalendarEvents(transcript: string, conversationId: string): CalendarEvent[] {
    const events: CalendarEvent[] = [];
    const eventPatterns = [
      /(?:meeting|appointment|call|event)\s+(?:with\s+)?([^.!?]+?)(?:\s+on|\s+at|\s+this|\s+next)/gi,
      /(?:schedule|plan|arrange)\s+(?:a\s+)?(?:meeting|call|appointment)\s+([^.!?]+)/gi,
    ];

    eventPatterns.forEach(pattern => {
      let match;
      while ((match = pattern.exec(transcript)) !== null) {
        const details = match[1].trim();
        if (details.length > 5) {
          const participants = this.extractParticipants(details);
          const dateMatch = /(?:on|at|this|next)\s+([^.!?,]+)/i.exec(transcript.substring(match.index));
          const eventDate = dateMatch ? this.parseDateString(dateMatch[1]) : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

          const locationMatch = /(?:at|in)\s+([A-Z][a-zA-Z\s]+(?:Room|Office|Building|Street|Avenue))/i.exec(details);

          events.push({
            id: crypto.randomUUID(),
            conversationId,
            title: details.charAt(0).toUpperCase() + details.slice(1).substring(0, 50),
            description: details,
            eventDate,
            location: locationMatch ? locationMatch[1] : undefined,
            participants,
            createdAt: new Date().toISOString(),
          });
        }
      }
    });

    return events.slice(0, 5);
  },

  parseDateString(dateStr: string): string {
    const lowerDate = dateStr.toLowerCase().trim();
    const today = new Date();

    if (lowerDate.includes('today')) {
      return today.toISOString();
    } else if (lowerDate.includes('tomorrow')) {
      today.setDate(today.getDate() + 1);
      return today.toISOString();
    } else if (lowerDate.includes('next week')) {
      today.setDate(today.getDate() + 7);
      return today.toISOString();
    } else if (lowerDate.includes('monday')) {
      return this.getNextWeekday(1).toISOString();
    } else if (lowerDate.includes('tuesday')) {
      return this.getNextWeekday(2).toISOString();
    } else if (lowerDate.includes('wednesday')) {
      return this.getNextWeekday(3).toISOString();
    } else if (lowerDate.includes('thursday')) {
      return this.getNextWeekday(4).toISOString();
    } else if (lowerDate.includes('friday')) {
      return this.getNextWeekday(5).toISOString();
    }

    return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  },

  getNextWeekday(targetDay: number): Date {
    const today = new Date();
    const currentDay = today.getDay();
    let daysToAdd = targetDay - currentDay;

    if (daysToAdd <= 0) {
      daysToAdd += 7;
    }

    today.setDate(today.getDate() + daysToAdd);
    return today;
  },

  determinePriority(text: string): 'low' | 'medium' | 'high' {
    const highPriorityWords = ['urgent', 'asap', 'immediately', 'critical', 'important'];
    const lowPriorityWords = ['maybe', 'whenever', 'eventually', 'consider'];

    const lowerText = text.toLowerCase();

    if (highPriorityWords.some(word => lowerText.includes(word))) {
      return 'high';
    } else if (lowPriorityWords.some(word => lowerText.includes(word))) {
      return 'low';
    }

    return 'medium';
  },

  determineCategory(text: string): 'personal' | 'work' | 'health' | 'social' {
    const lowerText = text.toLowerCase();

    if (/work|office|meeting|project|deadline|client|boss/.test(lowerText)) {
      return 'work';
    } else if (/doctor|gym|exercise|health|medical|appointment/.test(lowerText)) {
      return 'health';
    } else if (/friend|family|party|dinner|call|visit/.test(lowerText)) {
      return 'social';
    }

    return 'personal';
  },

  answerQuestion(question: string, conversations: Conversation[]): string {
    const lowerQuestion = question.toLowerCase();

    const participantMatch = /(?:with|to)\s+([A-Z][a-z]+)/i.exec(question);
    const dateMatch = /(?:last|on)\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|month)/i.exec(question);

    let relevantConversations = conversations;

    if (participantMatch) {
      const participant = participantMatch[1];
      relevantConversations = relevantConversations.filter(conv =>
        conv.participants.some(p => p.toLowerCase().includes(participant.toLowerCase()))
      );
    }

    if (dateMatch) {
      const dateStr = dateMatch[1].toLowerCase();
      const targetDate = this.getDateFromString(dateStr);
      relevantConversations = relevantConversations.filter(conv => {
        const convDate = new Date(conv.createdAt);
        return Math.abs(convDate.getTime() - targetDate.getTime()) < 7 * 24 * 60 * 60 * 1000;
      });
    }

    const keywords = lowerQuestion.split(' ').filter(w => w.length > 4);
    relevantConversations = relevantConversations.filter(conv =>
      keywords.some(keyword => conv.transcript.toLowerCase().includes(keyword))
    ).slice(0, 3);

    if (relevantConversations.length === 0) {
      return "I couldn't find any conversations matching your question. Try asking about specific topics, people, or dates you've discussed.";
    }

    const mostRelevant = relevantConversations[0];
    const snippet = mostRelevant.transcript.substring(0, 300);
    const participantInfo = mostRelevant.participants.length > 0
      ? ` with ${mostRelevant.participants.join(', ')}`
      : '';

    return `Based on your conversation${participantInfo} from ${new Date(mostRelevant.createdAt).toLocaleDateString()}:\n\n"${snippet}..."\n\n${mostRelevant.summary}\n\nYou can review the full conversation for more details.`;
  },

  getDateFromString(dateStr: string): Date {
    const lowerDate = dateStr.toLowerCase();
    const today = new Date();

    if (lowerDate.includes('week')) {
      today.setDate(today.getDate() - 7);
    } else if (lowerDate.includes('month')) {
      today.setMonth(today.getMonth() - 1);
    }

    return today;
  }
};
