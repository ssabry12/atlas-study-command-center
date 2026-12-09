// ──────────────────────────────────────────────────────────────
// Static curriculum data. Edit freely: add tasks, tracks, classes.
// Task ids are "<track>|<title>", so renaming a task resets its progress.
// ──────────────────────────────────────────────────────────────
export type TrackKey = 'uni' | 'stan' | 'sys' | 'c1' | 'c2' | 'lc' | 'en' | 'events';
export interface Task { id: string; tr: TrackKey; title: string; g?: string; d?: string; due?: boolean; now?: boolean; note?: string; details?: string; time?: string; minutes?: number }

export const TR: Record<TrackKey, { n: string; c: string; d: string }> = {
  uni: { n: 'University', c: '#e2e8f0', d: 'Fall 2026 term · 6 courses' },
  stan: { n: 'Stanford CS329Z', c: '#f43f5e', d: 'Engineering AI Agents' },
  sys: { n: 'System Design', c: '#22d3ee', d: 'Alex Xu · 16 chapters' },
  c1: { n: 'IBM · RAG & Agentic AI', c: '#3b82f6', d: 'Coursera · 10 courses · ~101 hours' },
  c2: { n: 'Agentic AI Security', c: '#a78bfa', d: 'Coursera · LearningMate · 10 courses · ~26 hours' },
  lc: { n: 'LangChain → LangGraph', c: '#34d399', d: 'AI Engineering Mastery' },
  en: { n: 'Learn English: Beginning Grammar Specialization', c: '#d4a373', d: 'Coursera · UC Irvine · Beginner · 4 weeks · 10 hrs/week' },
  events: { n: 'Hackathons & Events', c: '#818cf8', d: 'Competitions · Hackathons · Event dates and project briefs' },
};

/** University term window: classes in SCH repeat weekly inside this range. */
export const TERM = { start: '2026-09-01', end: '2027-01-31' };

export const G_PENDING = 'Pending exercises';
export const G_OPEN = 'Open loops';

export const TASKS: Task[] = [];
export const G_CAL = 'Added from calendar';
const add = (tr: TrackKey, title: string, o: Partial<Task> = {}) => TASKS.push({ id: tr + '|' + title, tr, title, ...o });

['Distributed Systems', 'Machine Learning', 'Computational Intelligence', 'Operating System II', 'Knowledge Based System', 'Fund. of Economics']
  .forEach(c => ['Review lectures', 'Labs & assignments', 'Exam prep'].forEach(x => add('uni', c + ' — ' + x, { g: c })));

([['Intro — Agentic Systems', '09-23'], ['LLMs for Builders', '09-28'], ['RAG', '09-30'], ['Tool Use & Function Calling', '10-05'], ['Frameworks & Orchestration', '10-07'], ['Agent Design Patterns', '10-12'], ['Agent Memory', '10-14'], ['Multi-Agent Systems', '10-19'], ['Optimization', '10-21'], ['Data for Agentic Systems', '10-28'], ['Data Selection & Quality', '11-02'], ['Evaluation Fundamentals', '11-04'], ['LLM-as-Judge', '11-11'], ['Agent Safety & Guardrails', '11-18'], ['Coding Agents', '11-30'], ['Personal Agents', '12-02']] as const)
  .forEach(([t, d]) => add('stan', 'Lecture: ' + t, { d: '2026-' + d }));
([['Project Proposal', '10-09'], ['HW1', '10-30'], ['Midpoint Demo Video + Midway Report', '11-06'], ['Paper Video (10–15 min)', '11-13'], ['HW2 Task Submission', '11-23'], ['Paper Video Peer Reviews (2)', '11-30'], ['HW2 Peer Reviews (3)', '12-02'], ['Final Demo Day', '12-09'], ['Final Report', '12-11']] as const)
  .forEach(([t, d]) => add('stan', 'Deadline: ' + t, { d: '2026-' + d, due: true }));

const SG = (g: string, l: string[], o: Partial<Task> = {}) => l.forEach(t => add('sys', t, { g, ...o }));
SG('Chapter 1 — Scale from Zero (studied)', ['Single Server Setup', 'Web Tier vs Data Tier', 'Vertical vs Horizontal Scaling', 'Load Balancer', 'Stateful vs Stateless (Sticky Sessions)', 'Sync vs Async + Message Queue & Workers', 'Database Replication', 'Sharding (Key, Celebrity, Resharding, Joins)']);
SG('Chapter 1 — Remaining', ['Cache', 'CDN', 'Multi Data Centers', 'Logging, Metrics & Automation']);
SG('Chapters 2–3 — Estimation & Framework', ['Capacity Estimation (QPS, Little’s Law, Storage)', 'Back-of-the-envelope: Latency numbers & Power of 2', 'Interview Framework (4 steps)']);
SG(G_PENDING, ['Resharding: 20 tenants from %4 to %5 — how many move?', 'Redis or Supabase for conversation history?'], { now: true });
SG('Design Problems (Ch. 4–15)', ['Rate Limiter', 'Consistent Hashing', 'Key-Value Store', 'Unique ID Generator', 'URL Shortener', 'Web Crawler', 'Notification System', 'News Feed', 'Chat System', 'Search Autocomplete', 'YouTube', 'Google Drive']);

const mods = (tr: TrackKey, g: string, items: [string, string][]) => items.forEach(([title, note]) => add(tr, title, { g, note }));
mods('c1', 'Course 1 · Develop Generative AI Applications (10h)', [
  ['M1 · Foundations of Generative AI and Prompt Engineering', '4h. GenAI models, NLP, in-context learning, LangChain intro, advanced prompt engineering, LCEL chaining. Lab: PromptTemplates. Graded quiz.'],
  ['M2 · Introduction to LangChain in GenAI Applications', '3h. LangChain core concepts, chains and agents, LCEL (optional). Lab: Empower LLMs with LangChain.'],
  ['M3 · Build a Generative AI Application with LangChain', '3h. Choosing a model, Flask, JsonOutputParser, Llama 3 vs Granite vs Mixtral. Lab: Choosing the Right Model.'],
]);
mods('c1', 'Course 2 · Build RAG Applications (7h)', [
  ['M1 · Introduction to RAG', '2h. Why RAG, what RAG is. Lab: Summarize Private Documents Using RAG, LangChain, and LLMs.'],
  ['M2 · Build Apps with RAG', '2h. Gradio. Labs: Simple Gradio Interface + QA Bot using LangChain and an LLM.'],
  ['M3 · Build RAG Apps with LlamaIndex', '2h. Ingestion and chunking, vector stores to query engines, LangChain vs LlamaIndex. Lab: AI Icebreaker Bot with LlamaIndex and IBM Granite.'],
]);
mods('c1', 'Course 3 · Vector Databases for RAG (9h)', [
  ['M1 · Introduction to Vector Databases and Chroma DB', '5h. Concepts, Chroma architecture, similarity search, filtering, HNSW. Labs: Similarity Search by Hand + on text with Chroma.'],
  ['M2 · Vector Databases for Recommendation Systems and RAG', '5h. Chroma operations and how vector DBs power RAG. Labs: Employee Records Similarity Search + Food Recommendation System.'],
]);
mods('c1', 'Course 4 · Advanced RAG with Vector Databases and Retrievers (8h)', [
  ['M1 · Advanced Retrievers for RAG', '4h. Vector-store, multi-query, self-querying, and parent-document retrievers in LangChain and LlamaIndex.'],
  ['M2 · Build a Comprehensive RAG Application', '4h. FAISS vs ChromaDB. Labs: Semantic Similarity with FAISS, YouTube Summarizer / QA with RAG + LangChain + FAISS + Gradio.'],
]);
mods('c1', 'Course 5 · Build Multimodal Generative AI Applications (8h)', [
  ['M1 · Foundations of Multimodal AI', '3h. Text-to-speech and speech-to-text. Labs: Personal Storyteller (Mistral + gTTS), Meeting Assistant (Whisper + LangChain + Gradio).'],
  ['M2 · Integrating Visual and Video Modalities', '2h. Image captioning, text-to-video, text-to-image. Labs: DALL·E, captioning with watsonx and Llama.'],
  ['M3 · Advanced Multimodal Applications', '2h. Multimodal RAG, chatbots and QA. Labs: Style Finder, AI Nutrition Coach (Flask).'],
]);
mods('c1', 'Course 6 · Fundamentals of Building AI Agents (11h)', [
  ['M1 · Foundations of Tool Calling and Chaining', '3h. What agents are, when not to use them, built-in tools, custom math toolkit. Lab: AI Math Assistant.'],
  ['M2 · LCEL and Manual Tool Calling', '5h. LCEL, manual tool calls, structured outputs, parsing and validation. Labs: AI Data Analysis, Interactive LLM Agents, Tool Calling Agent.'],
  ['M3 · Using Built-in Agents in LangChain', '4h. DataFrame agents and SQL agents. Labs: Data Visualization Agent, Natural Language SQL Agent.'],
]);
mods('c1', 'Courses 7–10 · after 28 Feb', [
  ['Course 7 · Agentic AI with LangChain and LangGraph', '11h. Memory, iteration, conditional logic, Reflection, Reflexion, ReAct, multi-agent orchestration, agentic RAG. Started in the last week of this window.'],
  ['Course 8 · LangGraph, CrewAI, AutoGen and BeeAI', '13h. Picking a framework, LangGraph workflow patterns, CrewAI agents and tools, BeeAI and AG2.'],
  ['Course 9 · Build AI Agents using MCP', '10h. MCP vs APIs and tool calling, FastMCP servers, STDIO and Streamable HTTP clients, sampling, roots, user approval.'],
  ['Course 10 · RAG and Agentic AI Capstone', '14h. Unstructured and multimodal data to JSON, multimodal vector DBs, multi-agent systems, MCP servers and clients.'],
]);
mods('c2', 'Agentic AI Development & Security · 10 courses', [
  ['Architect Reusable AI Agent Systems', '3h. Modular reusable agent systems, architecture evaluation, API contracts. Scheduled 28–31 Jan.'],
  ['Optimize Agentic AI: Algorithms for Peak Performance', '3h. Performance bottlenecks, computational complexity, and speeding the algorithms up. Scheduled 4 and 7 Feb.'],
  ['Hybrid AI Search Workflows', '3h. GenAI + automation + modularity, then CI/CD, unit tests, and workflow evaluation. Scheduled 11 and 14 Feb.'],
  ['Engineer & Explain AI Model Decisions', '4h. Feature engineering and explainability with pandas and scikit-learn, then finding flaws and reporting to stakeholders. Scheduled 18, 21 and 25 Feb.'],
  ['Optimize AI: Build Reusable Model Pipelines', '2h. Reusable ML pipelines, trade-offs, reproducibility. Full course on 28 Feb.'],
  ['Optimize Python for Agentic AI', '2h. Refactoring, coding standards, and profiling. After this window.'],
  ['Test and Secure Your AI Code', '2h. pytest, LLM mocks, coverage, SemVer, TDD, dependency security. After this window.'],
  ['Secure AI: API and Dependency Risks', '2h. API security controls, OWASP, dependency vulnerability reports. After this window.'],
  ['Secure Your AI: Threat Modeling', '2h. STRIDE, data-flow diagrams, secret management. After this window.'],
  ['Design Ethical AI Rewards and Policies', '3h. Reward functions with reinforcement learning, ethics and compliance. After this window.'],
]);

const G1 = 'M0–M1 · You are here', G2 = 'M1-T3 · Assignments', G4 = 'Phase 1 · LangChain (remaining)', G5 = 'Phase 2 · LangGraph';
['M0: Python & Setup', 'M1-T1: Models & init_chat_model', 'M1-T2: Messages', 'M1-T3: Model Parameters', 'M1 Final Assessment'].forEach(t => add('lc', t, { g: G1 }));
['Task 1: Predict, then run (results table)', 'Task 2: Does max_tokens count reasoning?', 'Task 3: Reliability (timeout / retries)', 'Task 4: get_model(task)'].forEach(t => add('lc', t, { g: G2, now: true }));
['class Conversation', 'M1-T1 evidence (type(e) / __mro__ / git log)', 'Revision: Q10 context growth', 'Revision: Q12', 'Revision: global state'].forEach(t => add('lc', t, { g: G_OPEN }));
['Prompt Templates', 'Output Parsers & Structured Output', 'LCEL', 'Runnables', 'Streaming, Async, Batch', 'Tools & Tool Calling', 'Agents', 'Agent Middleware', 'Document Loaders', 'Text Splitters & Chunking', 'Embeddings & Vector Stores', 'Semantic Search', 'RAG & Advanced RAG', 'Conversational Apps & Memory', 'SQL & API integrations', 'Multi-step workflows', 'Error handling & Retries', 'Evaluation & Observability', 'Security & Guardrails', 'Deployment & Projects'].forEach(t => add('lc', t, { g: G4 }));
['Why LangGraph', 'Graph Architecture', 'State, Nodes, Edges', 'StateGraph & Compilation', 'Conditional Edges & Routing', 'Cycles & Loops', 'Reducers', 'Persistence & Checkpointing', 'Thread Management', 'Human-in-the-Loop', 'Streaming & Async', 'Tools & Agent Workflows', 'Multi-Agent Architectures', 'Supervisor & Sub-Agents', 'Planning & Reflection', 'Error Handling & Recovery', 'Long-Term Memory', 'Testing & Observability', 'Deployment & Production', 'Advanced Projects'].forEach(t => add('lc', t, { g: G5 }));

const EN1 = 'Course 1 · Word Forms and Simple Present Tense';
[
  'Meet Your Teachers',
  'Word Forms',
  'Quiz 1: Word Forms',
  'BE Verb',
  'Quiz 2: BE Verb',
  'Nouns & Articles',
  'Quiz 3: Nouns & Articles',
  'Word Forms & BE Verb — Graded Assignment',
  'Go, Do & Have',
  'Quiz 4: Go, Do & Have',
  'Simple Present Verbs',
  'Quiz 5: Simple Present Verbs',
  'Possessives',
  'Quiz 6: Possessives',
  'Simple Present — Graded Assignment',
  'Negative BE',
  'Quiz 7: Negative BE',
  'There Is & There Are',
  'Quiz 8: There Is & There Are',
  'Simple Present Negative',
  'Quiz 9: Simple Present Negative',
  'Simple Present Negative — Graded Assignment',
  'Yes/No Questions BE',
  'Quiz 10: Yes/No Questions BE',
  'Is There? & Are There?',
  'Quiz 11: Is There? & Are There?',
  'Yes/No Questions Simple Present',
  'Quiz 12: Yes/No Questions Simple Present',
  'Yes/No Questions — Graded Assignment',
].forEach(t => add('en', t, { g: EN1 }));

const EN2 = 'Course 2 · Questions, Present Progressive and Future Tenses';
[
  'Meet Your Teachers',
  'Module 1 — Information Questions Simple Present',
  'Question Words',
  'Question Words — Practice Exercise',
  'Information Questions BE',
  'Information Questions BE — Practice Exercise',
  'Information Questions Simple Present',
  'Information Questions Simple Present — Practice Exercise',
  'Information Questions Simple Present — Graded Assignment',
  'Module 2 — Count/Noncount Nouns & Present Progressive',
  'Count/Non-Count Nouns, How Many & How Much',
  'Count/Non-Count Nouns, How Many & How Much — Practice Exercise',
  'Present Progressive',
  'Present Progressive — Practice Exercise',
  'Present Progressive Negative',
  'Present Progressive Negative — Practice Exercise',
  'Count/Noncount Nouns & Present Progressive — Graded Assignment',
  'Module 3 — Present Progressive Questions & Signal Words',
  'Present Progressive Yes/No Questions',
  'Present Progressive Yes/No Questions — Practice Exercise',
  'Present Progressive Information Questions',
  'Present Progressive Information Questions — Practice Exercise',
  'Present Progressive & Simple Present',
  'Present Progressive & Simple Present — Practice Exercise',
  'Present Progressive Questions & Signal Words — Graded Assignment',
  'Module 4 — Future Forms & Can',
  'Future - BE Going To',
  'Future - BE Going To — Practice Exercise',
  'Present Progressive as Future',
  'Present Progressive as Future — Practice Exercise',
  'Can',
  'Using Can & Can’t — Practice Exercise',
  'Future Forms & Can — Graded Assignment',
].forEach(t => add('en', t, { g: EN2 }));

const EN3 = 'Course 3 · Simple Past Tense';
[
  'Meet Your Teachers',
  'Simple Past BE',
  'Simple Past BE — Practice Assignment',
  'Simple Past Regular Verbs',
  'Simple Past Regular Verbs — Practice Assignment',
  'Simple Past Irregular Verbs',
  'Simple Past Irregular Verbs — Practice Assignment',
  'Simple Past with Regular & Irregular Verbs — Graded Assignment',
].forEach(t => add('en', t, { g: EN3 }));

const ORYNTIQ_BRIEF = [
  '1. The problem',
  'Egyptian students and graduates spend hours every day searching for jobs on LinkedIn, Wuzzuf, and Mostaql, while still not knowing which skills they actually need to become job-ready.',
  '',
  '2. The solution — ORYNTIQ',
  'An AI Career Agent platform with a team of Profile, Matching, Gap, and Application agents working for each user 24/7. It reads a CV, discovers opportunities from permitted sources, ranks them with an explainable Match Score, identifies skill gaps and suggests mini-projects to close them, then generates a tailored CV and cover letter. The user approves every application before anything is sent.',
  '',
  '3. The wedge — Skill Gap → Proof → Apply',
  'ORYNTIQ is not another job board. It analyzes the market, identifies what a candidate is missing, suggests a mini-project as portfolio proof, and then helps the candidate apply with a CV grounded in that proof. Its Local Opportunity Graph also covers hackathons, ITIDA gigs, and student clubs—opportunities that global tools often miss.',
  '',
  '4. Stack and architecture',
  'Next.js + FastAPI + n8n for orchestration + Google ADK for agents + Supabase (Postgres + pgvector). Matching is hybrid: hard filters → embeddings → an LLM for explanations only, keeping costs low and avoiding hallucinated matches.',
  '',
  '5. Moat and business model',
  'The compounding moat is outcome data: tracking every application and its result over time to learn which CVs succeed in Egypt. The model is Free → Pro (EGP 99/month for students) → B2B for universities (a dashboard showing what students are missing) → B2B for companies (pre-screened candidates with verified Skill Passports).',
  '',
  '“We don’t help you find jobs. We make you hireable, then we get you hired.”',
].join('\n\n');

add('events', 'Entrepreneurship Hackathon — Creativa Zagazig', {
  g: 'Creativa Zagazig · Event details',
  note: 'Accepted · December 2026 · Zagazig. Venue details were not provided.',
});
add('events', 'Confirm attendance — December 9, 12 & 13', {
  g: 'Creativa Zagazig · Event details',
  note: 'Attendance confirmation requested for these dates, 10:00 AM–6:00 PM. Confirmation has not been recorded.',
});
[
  { title: 'Session — December 9', date: '2026-12-09', note: '10:00 AM–6:00 PM', time: '10:00', minutes: 480 },
  { title: 'Session — December 12', date: '2026-12-12', note: '10:00 AM–6:00 PM', time: '10:00', minutes: 480 },
  { title: 'Session — December 13', date: '2026-12-13', note: '10:00 AM–6:00 PM', time: '10:00', minutes: 480 },
  { title: 'Session — December 19', date: '2026-12-19', note: 'Time not provided; confirm with the organizer.', time: '', minutes: 0 },
  { title: 'Session — December 20', date: '2026-12-20', note: 'Time not provided; confirm with the organizer.', time: '', minutes: 0 },
  { title: 'Session — December 23', date: '2026-12-23', note: 'Time not provided; confirm with the organizer.', time: '', minutes: 0 },
].forEach(({ title, date, note, time, minutes }) => add('events', title, {
  g: 'Creativa Zagazig · Schedule',
  d: date,
  note,
  time,
  minutes,
}));
add('events', 'ORYNTIQ — AI Career Agent', {
  g: 'Project concept · ORYNTIQ',
  note: 'Hackathon project brief · Expand to read.',
  details: ORYNTIQ_BRIEF,
});

const BASE_COUNT = TASKS.length;
/** Calendar events with a track become tasks of that track (id "ev|<eventId>"). Rebuilt in place whenever the events change. */
export function setCalendarTasks(events: { id: string; title: string; date: string; track: string }[]) {
  TASKS.length = BASE_COUNT;
  events.forEach(e => { if (e.track in TR) TASKS.push({ id: 'ev|' + e.id, tr: e.track as TrackKey, title: e.title, g: G_CAL, d: e.date }); });
}

/** Initial progress for a brand-new database. 0 = not started, 1 = in progress, 2 = done. */
export const SEED: Record<string, number> = {};
const seed = (tr: TrackKey, t: string, v: number) => { const x = TASKS.find(k => k.tr === tr && k.title === t); if (x) SEED[x.id] = v; };
seed('c1', 'M1 · Foundations of Generative AI and Prompt Engineering', 1);
['Single Server Setup', 'Web Tier vs Data Tier', 'Vertical vs Horizontal Scaling', 'Load Balancer', 'Stateful vs Stateless (Sticky Sessions)', 'Sync vs Async + Message Queue & Workers', 'Database Replication', 'Capacity Estimation (QPS, Little’s Law, Storage)'].forEach(t => seed('sys', t, 2));
seed('sys', 'Sharding (Key, Celebrity, Resharding, Joins)', 1);
seed('lc', 'M0: Python & Setup', 2); seed('lc', 'M1-T1: Models & init_chat_model', 1); seed('lc', 'M1-T2: Messages', 2); seed('lc', 'M1-T3: Model Parameters', 1);
seed('en', 'Quiz 1: Word Forms', 2);
seed('en', 'Quiz 2: BE Verb', 2);
seed('en', 'Quiz 3: Nouns & Articles', 2);
seed('en', 'Word Forms & BE Verb — Graded Assignment', 2);

/** Weekly class schedule: index 0 = Sunday … 3 = Wednesday. [time, course, type, courseKey] */
export const SCH: string[][][] = [
  [['9:00', 'Fund. of Economics', 'Lecture · HM104', 'Fund. of Economics'], ['11:00', 'Distributed Systems', 'Lecture · CS308', 'Distributed Systems'], ['1:40', 'Computational Intelligence', 'Lab · CS310', 'Computational Intelligence']],
  [['9:00', 'English course', 'Lecture'], ['11:00', 'Machine Learning', 'Lecture · CS309', 'Machine Learning'], ['1:40', 'Knowledge Based System', 'Lecture · CS307', 'Knowledge Based System']],
  [['9:00', 'Computational Intelligence', 'Lecture', 'Computational Intelligence'], ['11:00', 'Operating System II', 'Lab · CS306', 'Operating System II'], ['1:40', 'Operating System II', 'Lecture · CS306', 'Operating System II']],
  [['9:00', 'Distributed Systems', 'Lab · CS308', 'Distributed Systems'], ['11:00', 'Knowledge Based System', 'Lab · CS307', 'Knowledge Based System'], ['1:40', 'Machine Learning', 'Lab · CS309', 'Machine Learning']],
];
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday'];
