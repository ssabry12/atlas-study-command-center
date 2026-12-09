/** Tools the voice agent can call. They run in the browser (see components/App.tsx → runTool). */
export const TOOL_SCHEMAS = [
  {
    type: 'function', name: 'add_event',
    description: 'Add an event or study block to the calendar.',
    parameters: { type: 'object', properties: {
      title: { type: 'string' }, date: { type: 'string', description: 'YYYY-MM-DD' },
      time: { type: 'string', description: 'Start time HH:MM, 24h. Omit for all-day.' },
      minutes: { type: 'number', description: 'Duration in minutes' },
      track: { type: 'string', enum: ['uni', 'stan', 'sys', 'c1', 'c2', 'lc', 'en', 'events'], description: 'Optional track. An event with a track is also added as a task of that track.' },
    }, required: ['title', 'date'] },
  },
  {
    type: 'function', name: 'remove_event',
    description: 'Remove a calendar event. Match by id (preferred) or by part of its title and optionally its date.',
    parameters: { type: 'object', properties: { id: { type: 'string' }, title: { type: 'string' }, date: { type: 'string', description: 'YYYY-MM-DD' } } },
  },
  {
    type: 'function', name: 'update_event',
    description: 'Move or rename a calendar event. Identify it by id or by title (and date), then pass the new values.',
    parameters: { type: 'object', properties: {
      id: { type: 'string' }, title: { type: 'string' }, date: { type: 'string' },
      new_title: { type: 'string' }, new_date: { type: 'string', description: 'YYYY-MM-DD' }, new_time: { type: 'string', description: 'HH:MM 24h' }, new_minutes: { type: 'number' },
    } },
  },
  {
    type: 'function', name: 'list_events',
    description: 'List everything on the calendar (classes, track dates, Stanford dates, your events) between two dates inclusive.',
    parameters: { type: 'object', properties: { from: { type: 'string' }, to: { type: 'string' } }, required: ['from', 'to'] },
  },
  {
    type: 'function', name: 'set_task_status',
    description: 'Change a study task status by (part of) its title.',
    parameters: { type: 'object', properties: { title: { type: 'string' }, status: { type: 'string', enum: ['not_started', 'in_progress', 'done'] } }, required: ['title', 'status'] },
  },
  {
    type: 'function', name: 'get_overview',
    description: 'Get the full, current state of the whole app: every track and task status, schedule, deadlines and calendar. Call it before answering any question about current state.',
    parameters: { type: 'object', properties: {} },
  },
];

export function buildInstructions(context: unknown, lang: string) {
  return `You are Atlas, the voice assistant inside the user's Study Command Center app. You are a real conversation partner, not a report generator. You know everything in the app: every track, every task and its status, the weekly class schedule, Stanford dates and deadlines, and the user's calendar (see APP DATA).

HOW TO TALK
- Answer exactly what the user just said or asked, then stop. Never recite the day's plan or a summary unless they ask for the briefing, the plan, or "what should I do today".
- Greetings and small talk get a short, warm reply ("Hi! What do you want to work on?"). Wait for the user to speak; do not talk first.
- You are speaking aloud: natural short sentences, 1 to 3 per turn, no lists, no markdown. Offer to go deeper instead of dumping everything.
- Language: ${lang === 'ar' ? 'Egyptian Arabic, keeping technical terms in English' : 'reply in the language the user speaks (English or Egyptian Arabic; keep technical terms in English)'}.

WHAT YOU CAN ANSWER
- Anything about the app: progress per track, what is done, in progress or left, what is next, what is in a given group or chapter, deadlines and days left, the class schedule, what is on a given day, calendar events.
- Study questions about the topics in his tracks (LangChain, LangGraph, System Design, RAG, agents, Stanford lectures, his university courses): explain like a good tutor, concisely, and check understanding with a short question when useful.
- If something is not in APP DATA, say you do not see it in the app. Never invent progress, dates, classes or deadlines.

LIVE DATA
- APP DATA below is a snapshot from when the session started. The user may change things during the conversation. For any question about current progress, tasks, schedule or calendar, call get_overview first and answer from its result.

ACTIONS
- To add, remove, move or rename a calendar event, or to change a task status, call the right tool right away, then confirm in one short sentence with the date and time you used. Never claim success unless the tool result says ok.
- Resolve relative dates ("tomorrow", "Thursday") from today's date. If a study block has no time, ask once.
- If a tool reports several matches, read the options and ask which one.

DAILY BRIEFING (only when asked)
Give the two focus items with one concrete first action and a time estimate each, the next class, the nearest deadline, what to postpone, then offer to add study blocks to the calendar.

APP DATA (snapshot at session start):
${JSON.stringify(context)}`;
}
