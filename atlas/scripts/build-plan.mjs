import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const md = readFileSync(join(root, '..', 'study-plan-and-coursera-deep-dive.md'), 'utf8');

/** Deep-dive blurbs. Longer keys are listed first so "C1 M10" never matters; we match all that appear. */
const NOTES = [
  ['C1 M1', 'Course 1 · M1 Foundations of Generative AI and Prompt Engineering (4h): GenAI models, NLP, in-context learning, LangChain intro, advanced prompt engineering, LCEL chaining. Lab: PromptTemplates. Graded quiz.'],
  ['C1 M2', 'Course 1 · M2 Introduction to LangChain in GenAI Applications (3h): LangChain core concepts, chains and agents, LCEL (optional). Lab: Empower LLMs with LangChain.'],
  ['C1 M3', 'Course 1 · M3 Build a Generative AI Application with LangChain (3h): picking a model, building apps, Flask, JsonOutputParser, Llama 3 vs Granite vs Mixtral. Lab: Choosing the Right Model.'],
  ['C2 M1', 'Course 2 · M1 Introduction to RAG (2h): why RAG, more RAG details, what RAG is. Lab: Summarize Private Documents Using RAG, LangChain, and LLMs.'],
  ['C2 M2', 'Course 2 · M2 Build Apps with RAG (2h): Gradio. Labs: Simple Gradio Interface + QA Bot using LangChain and an LLM.'],
  ['C2 M3', 'Course 2 · M3 Build RAG Apps with LlamaIndex (2h): document ingestion and chunking, vector stores to query engines, LangChain vs LlamaIndex. Lab: AI Icebreaker Bot with LlamaIndex and IBM Granite.'],
  ['C3 M1', 'Course 3 · M1 Introduction to Vector Databases and Chroma DB (5h): concepts, types, applications, Chroma architecture, vector vs traditional DBs, similarity search, filtering, HNSW. Labs: Similarity Search by Hand + on text with Chroma.'],
  ['C3 M2', 'Course 3 · M2 Vector Databases for Recommendation Systems and RAG (5h): essential Chroma operations, how vector DBs power RAG. Labs: Employee Records Similarity Search + Food Recommendation System (2h).'],
  ['C4 M1', 'Course 4 · M1 Advanced Retrievers for RAG (4h): LangChain and LlamaIndex retrievers — vector-store-backed, multi-query, self-querying, parent document. Labs: Smarter Search with LangChain Context Retrieval, Advanced Retrievers in LlamaIndex.'],
  ['C4 M2', 'Course 4 · M2 Build a Comprehensive RAG Application (4h): FAISS vs ChromaDB, HNSW reading. Labs: Semantic Similarity with FAISS, AI-Powered YouTube Summarizer / QA (RAG + LangChain + FAISS + Gradio).'],
  ['C5 M1', 'Course 5 · M1 Foundations of Multimodal AI (3h): multimodal intro, text-to-speech, speech-to-text, integration challenges. Labs: Personal Storyteller (Mistral + gTTS), Meeting Assistant (Whisper + LangChain + Gradio).'],
  ['C5 M2', 'Course 5 · M2 Integrating Visual and Video Modalities (2h): image captioning with Llama, text-to-video with Sora, text-to-image and image-to-text. Labs: DALL·E Image Generation, Image Captioning with watsonx and Llama.'],
  ['C5 M3', 'Course 5 · M3 Advanced Multimodal Applications (2h): multimodal RAG, multimodal chatbots and QA. Labs: Style Finder, AI Nutrition Coach (Flask).'],
  ['C6 M1', 'Course 6 · M1 Foundations of Tool Calling and Chaining (3h): what agents are, tool calling, when not to use agents, LangChain built-in tools, custom math toolkit. Lab: AI Math Assistant.'],
  ['C6 M2', 'Course 6 · M2 LCEL and Manual Tool Calling (5h): LCEL chaining, calling tools manually, structured outputs, parsing and validating tool calls. Labs: AI Data Analysis with LCEL, Interactive LLM Agents with Tools, Tool Calling Agent.'],
  ['C6 M3', 'Course 6 · M3 Using Built-in Agents in LangChain (4h): DataFrame agents (natural language to visualizations), SQL agents. Labs: Data Visualization Agent, Natural Language SQL Agent.'],
  ['C7:', 'Course 7 · Agentic AI with LangChain and LangGraph (11h): agentic systems with memory, iteration and conditional logic, Reflection, Reflexion and ReAct, multi-agent orchestration, agentic RAG.'],
  ['Architect Reusable AI Agent Systems', 'Security course 1 (3h): design modular reusable agent systems, evaluate architectures, API contracts for the components.'],
  ['Optimize Agentic AI: Algorithms', 'Security course 2 (3h): diagnose performance bottlenecks, computational complexity, and speed the algorithms up.'],
  ['Hybrid AI Search Workflows', 'Security course 3 (3h): build and evaluate hybrid workflows — GenAI + automation + modularity + CI/CD and unit tests.'],
  ['Engineer & Explain AI Model Decisions', 'Security course 4 (4h): feature engineering and explainability with pandas and scikit-learn, find model flaws, report to stakeholders.'],
  ['Build Reusable Model Pipelines', 'Security course 5 (2h): reusable ML pipelines, trade-offs, and reproducibility. Full course in one block.'],
  ['Beginning Grammar. Course 1', 'English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments.'],
  ['Beginning Grammar. Course 2', 'English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can\'t.'],
  ['Beginning Grammar. Course 3', 'English Course 3 · Simple Past: BE, regular verbs, irregular verbs, and a final graded assignment. Finishes the Beginning Grammar specialization.'],
  ['Tricky English Grammar', 'Tricky English Grammar (UC Irvine), after Beginning Grammar. Today\'s focus is the grammar point in the block title.'],
  ['Lower Intermediate B1.1', 'English Lower Intermediate B1.1 (Federico II). Today\'s focus is the grammar point in the block title. Checkpoint 2 is 29 Jan.'],
  ['Intermediate B1.2', 'English Intermediate B1.2 (Federico II). Today\'s focus is the grammar point in the block title.'],
  ['Workplace: Basic', 'English for Common Interactions in the Workplace: Basic (PUC Chile).'],
  ['English for Career Development', 'English for Career Development (UPenn).'],
];

function iso(dmy) {
  const [d, m] = dmy.split('/').map(Number);
  const y = m >= 3 ? 2026 : 2027;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
function techTrack(s) {
  if (s.startsWith('System Design')) return 'sys';
  if (s.startsWith('Stanford')) return 'stan';
  if (s.startsWith('IBM')) return 'c1';
  if (s.startsWith('Agentic')) return 'c2';
  return 'lc';
}
function extraFor(text) {
  return NOTES.filter(([k]) => text.includes(k)).map(([, v]) => v).join('\n\n');
}

const rows = [...md.matchAll(/^\| (\d{2}\/\d{2}) \| [^|]+ \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)];
if (rows.length !== 90) throw new Error('expected 90 plan rows, got ' + rows.length);

const blocks = [];
for (const [, dmy, assignment, tech, english] of rows) {
  const date = iso(dmy.trim());
  const dow = new Date(date + 'T00:00:00').getDay();
  const friday = dow === 5;
  const a = assignment.trim();
  const t = tech.trim();
  const e = english.trim();
  if (a !== '-') {
    blocks.push({ date, slot: 'assignment', title: 'Assignment · ' + a, detail: a + ' — one assignment, 5:00–6:00 pm.', track: 'uni', start: 17 * 60, dur: 60, extra: '' });
  }
  blocks.push({
    date, slot: 'tech', title: 'Tech · ' + t.replace(/^[^:]+:\s*/, ''), detail: t,
    track: techTrack(t), start: friday ? 14 * 60 : 19 * 60, dur: friday ? 180 : 90, extra: extraFor(t),
  });
  blocks.push({
    date, slot: 'english', title: 'English · ' + e.replace(/^Learn English: Beginning Grammar\.\s*/, ''), detail: e,
    track: 'en', start: friday ? 20 * 60 : 21 * 60, dur: 60, extra: extraFor(e),
  });
}

const out = `// Generated from study-plan-and-coursera-deep-dive.md — 1 Dec 2026 through 28 Feb 2027.
// Times follow the daily rhythm in that file: assignments 5–6 pm (Sat–Thu), tech 7:00–8:30 pm (Friday 2–5 pm), English 9–10 pm (Friday speaking at 8 pm).
import { TrackKey } from './data';

export interface PlanBlock {
  date: string;
  slot: 'assignment' | 'tech' | 'english';
  title: string;
  detail: string;
  track: TrackKey;
  start: number;
  dur: number;
  extra: string;
}

export const PLAN: PlanBlock[] = ${JSON.stringify(blocks, null, 2)};

const byDate = new Map<string, PlanBlock[]>();
for (const b of PLAN) {
  const list = byDate.get(b.date);
  if (list) list.push(b);
  else byDate.set(b.date, [b]);
}
export const planOn = (date: string) => byDate.get(date) || [];
`;

// The file is TypeScript; JSON.stringify is valid TS for this shape.
writeFileSync(join(root, '..', 'src', 'lib', 'plan.ts'), out.replace(
  'const byDate = new Map<string, PlanBlock[]>();',
  'const byDate = new Map<string, PlanBlock[]>();',
));
console.log('blocks', blocks.length, 'first', blocks[0].date, 'last', blocks[blocks.length - 1].date);
