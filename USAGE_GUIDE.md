# AI Life Assistant - Usage Guide

## Getting Started

### Installation
```bash
npm install
```

### Running the App
```bash
npm run dev
```

The app will open in your browser at `http://localhost:5173`

### Building for Production
```bash
npm run build
```

## Using the Application

### 1. Insights Dashboard (Home)

When you first open the app, you'll see the Insights Dashboard showing:

- **Total Conversations**: Number of conversations recorded
- **Average Empathy Score**: How empathetic your communication is
- **Connections**: Number of unique people you've talked to
- **Conflicts Detected**: Number of conversations with potential conflicts

**Visual Analytics:**
- Mood distribution chart (positive, neutral, negative, mixed)
- Stress level breakdown (high, medium, low)
- Personalized coaching tips based on all your conversations

### 2. Recording Conversations

Click the "Record" tab to start:

1. **Click the blue microphone button** to start recording
2. **Speak naturally** - the app will transcribe in real-time
3. **Click the red square** to stop recording

**What gets analyzed automatically:**
- Full transcript and summary
- Participants mentioned in the conversation
- Mood and emotional tone
- Stress and energy levels
- Relationship quality metrics
- Tasks and action items
- Reminders
- Calendar events
- Personalized coaching tips

**Example conversation to try:**
> "I had a great meeting with Sarah today about the marketing campaign. We need to finalize the budget by Friday. The project deadline is next Tuesday. I'm feeling a bit stressed about the timeline, but Sarah was really supportive and understanding. We should schedule a follow-up call on Monday."

This will extract:
- Participant: Sarah
- Tasks: "Finalize the budget by Friday"
- Events: "Follow-up call on Monday"
- Mood: Mixed (great meeting but stressed)
- Stress: Medium
- Relationship insights

### 3. Conversation History

View all your recorded conversations with:

- **Date and time** of each conversation
- **Duration** of the recording
- **AI-generated summary**
- **Preview** of the transcript
- **Participants** mentioned

**Click any conversation** to see:
- Full transcript
- Mood analysis (positive, neutral, negative, mixed)
- Stress level (high, medium, low)
- Energy level (high, medium, low)
- Empathy score
- Conversation balance
- Communication improvement suggestions
- Personalized coaching tips

### 4. Task Management

Automatically extracted tasks appear here with:

- **Smart categorization**: Personal, Work, Health, Social
- **Priority levels**: High, Medium, Low
- **Due dates**: Extracted from conversation context
- **Filtering**: View all, active, or completed tasks

**Task extraction examples:**
- "I need to call the dentist tomorrow" → Task with due date
- "Must finish the urgent project report" → High priority task
- "Remember to buy groceries" → Personal task
- "Schedule a meeting with the team" → Work task

**Managing tasks:**
- Click the circle to mark as complete
- Filter by status using the buttons
- Delete completed tasks with the trash icon

### 5. Schedule & Reminders

View your automatically extracted:

**Reminders:**
- "Remind me to send the email by 5pm"
- "Don't forget to call mom this weekend"
- Mark as complete or delete

**Calendar Events:**
- Meetings with participants
- Appointments with locations
- Dates and times automatically parsed
- Past and upcoming events separated

### 6. Memory Search

Ask natural language questions about your conversations:

**Search features:**
- Natural language queries
- Filter by participant name
- Filter by date range
- Context-aware answers

**Example queries:**
1. "What did I discuss with Rahul last Thursday?"
2. "What are my work priorities this week?"
3. "When did I last talk about the project deadline?"
4. "What did we decide in yesterday's meeting?"

**How to use:**
1. Type your question in the search box
2. (Optional) Click "Filters" to narrow by person or date
3. Click "Search"
4. View the AI-generated answer with context

### 7. Wellness Tracking

Monitor your emotional wellbeing:

**View Metrics:**
- Average stress level (last 7 days)
- Average energy level (last 7 days)
- Total wellness entries

**Log Daily Wellness:**
1. Click "Log Today's Wellness"
2. Select your mood (great, good, okay, bad, terrible)
3. Rate stress level (0-10 slider)
4. Rate energy level (0-10 slider)
5. Add optional notes
6. Click "Save Entry"

**Automatic tracking:**
- Mood detected from conversations
- Stress levels analyzed from keywords
- Energy mentioned in discussions

## Tips for Best Results

### For Accurate Transcription:
- Speak clearly and at a moderate pace
- Use Chrome, Edge, or Safari browser
- Minimize background noise
- Check microphone permissions

### For Better Task Extraction:
Use phrases like:
- "I need to..."
- "Remember to..."
- "Must do..."
- "By [date]..."

### For Calendar Events:
Mention specific details:
- "Meeting with [name] on [date]"
- "Appointment at [location]"
- "Call scheduled for [time]"

### For Mood Analysis:
The AI detects:
- Positive words: happy, great, excellent, love, wonderful
- Negative words: sad, frustrated, angry, worried
- Stress words: overwhelmed, pressure, deadline, urgent
- Energy words: tired, energetic, motivated, exhausted

### For Relationship Insights:
Improve scores by:
- Asking questions (improves conversation balance)
- Using empathetic language ("I understand", "I appreciate")
- Avoiding conflict words when possible

## Privacy & Data

- **All data stored locally** in your browser
- **No external servers** - your privacy is protected
- **Clear data anytime** by clearing browser storage
- **Export capability** - copy localStorage data if needed

## Browser Compatibility

**Full Feature Support:**
- Google Chrome (Recommended)
- Microsoft Edge
- Safari

**Limited Support (No Speech Recognition):**
- Firefox
- Other browsers

All other features (viewing history, tasks, search, etc.) work on all modern browsers.

## Troubleshooting

### Speech recognition not working?
- Check browser permissions for microphone
- Use Chrome, Edge, or Safari
- Reload the page
- Check microphone is not used by another app

### No tasks extracted?
- Use clear action phrases ("need to", "must", "should")
- Mention specific deadlines
- Be explicit about action items

### Search not finding conversations?
- Check spelling of participant names
- Try broader keywords
- Use date filters to narrow results
- Remember names are case-insensitive

### App running slow?
- Clear old conversations you don't need
- Browser storage has limits (usually 5-10MB)
- Export important data before clearing

## Advanced Features

### Pattern Recognition

The AI uses advanced pattern matching to extract:
- Names from context (capitalized words after "with", "to", etc.)
- Dates (today, tomorrow, Monday, next week, etc.)
- Priority levels (urgent, important, ASAP)
- Categories (work, health, social based on keywords)

### Analytics Calculations

- **Empathy Score**: Based on empathetic language frequency
- **Conversation Balance**: Ratio of questions asked
- **Mood Distribution**: Percentage of each mood type
- **Stress Levels**: Frequency of stress-related keywords

## Keyboard Shortcuts

- **Enter** in search box → Execute search
- **ESC** (when modal open) → Close conversation detail
