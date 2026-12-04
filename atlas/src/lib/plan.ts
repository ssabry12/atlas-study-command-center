// Generated from study-plan-and-coursera-deep-dive.md — 1 Dec 2026 through 28 Feb 2027.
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

export const PLAN: PlanBlock[] = [
  {
    "date": "2026-12-01",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-01",
    "slot": "tech",
    "title": "Tech · M1-T1: خلّص Models & init_chat_model + الـ evidence (type(e) و __mro__ و git log)",
    "detail": "LangChain/LangGraph: M1-T1: خلّص Models & init_chat_model + الـ evidence (type(e) و __mro__ و git log)",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-01",
    "slot": "english",
    "title": "English · Course 1: Go, Do & Have + Quiz 4",
    "detail": "Learn English: Beginning Grammar. Course 1: Go, Do & Have + Quiz 4",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-02",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-02",
    "slot": "tech",
    "title": "Tech · Sharding: Key + Celebrity + Resharding + Joins + تمرين (20 tenants من %4 إلى %5: كم تنقل؟)",
    "detail": "System Design: Sharding: Key + Celebrity + Resharding + Joins + تمرين (20 tenants من %4 إلى %5: كم تنقل؟)",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-02",
    "slot": "english",
    "title": "English · Course 1: Simple Present Verbs + Quiz 5",
    "detail": "Learn English: Beginning Grammar. Course 1: Simple Present Verbs + Quiz 5",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-03",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-03",
    "slot": "tech",
    "title": "Tech · Intro: Agentic Systems (كمّل المراجعة)",
    "detail": "Stanford CS329Z: Intro: Agentic Systems (كمّل المراجعة)",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-03",
    "slot": "english",
    "title": "English · Course 1: Possessives + Quiz 6",
    "detail": "Learn English: Beginning Grammar. Course 1: Possessives + Quiz 6",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-04",
    "slot": "tech",
    "title": "Tech · C1 M1: Foundations of GenAI & Prompt Engineering (3h)",
    "detail": "IBM RAG & Agentic AI: C1 M1: Foundations of GenAI & Prompt Engineering (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 1 · M1 Foundations of Generative AI and Prompt Engineering (4h): GenAI models, NLP, in-context learning, LangChain intro, advanced prompt engineering, LCEL chaining. Lab: PromptTemplates. Graded quiz."
  },
  {
    "date": "2026-12-04",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-05",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-05",
    "slot": "tech",
    "title": "Tech · M1-T3: Model Parameters + Assignment Tasks 1 و2 (Predict then run / max_tokens)",
    "detail": "LangChain/LangGraph: M1-T3: Model Parameters + Assignment Tasks 1 و2 (Predict then run / max_tokens)",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-05",
    "slot": "english",
    "title": "English · Course 1: Simple Present Graded Assignment + Negative BE + Quiz 7",
    "detail": "Learn English: Beginning Grammar. Course 1: Simple Present Graded Assignment + Negative BE + Quiz 7",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-06",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-06",
    "slot": "tech",
    "title": "Tech · LLMs for Builders (كمّل المراجعة)",
    "detail": "Stanford CS329Z: LLMs for Builders (كمّل المراجعة)",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-06",
    "slot": "english",
    "title": "English · Course 1: There Is & There Are + Quiz 8",
    "detail": "Learn English: Beginning Grammar. Course 1: There Is & There Are + Quiz 8",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-07",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-07",
    "slot": "tech",
    "title": "Tech · تكملة: C1 M1: Foundations of GenAI & Prompt Engineering (1h) + C1 M2: Intro to LangChain in GenAI Apps (0.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C1 M1: Foundations of GenAI & Prompt Engineering (1h) + C1 M2: Intro to LangChain in GenAI Apps (0.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 1 · M1 Foundations of Generative AI and Prompt Engineering (4h): GenAI models, NLP, in-context learning, LangChain intro, advanced prompt engineering, LCEL chaining. Lab: PromptTemplates. Graded quiz.\n\nCourse 1 · M2 Introduction to LangChain in GenAI Applications (3h): LangChain core concepts, chains and agents, LCEL (optional). Lab: Empower LLMs with LangChain."
  },
  {
    "date": "2026-12-07",
    "slot": "english",
    "title": "English · Course 1: Simple Present Negative + Quiz 9",
    "detail": "Learn English: Beginning Grammar. Course 1: Simple Present Negative + Quiz 9",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-08",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-08",
    "slot": "tech",
    "title": "Tech · Assignment Tasks 3 و4 (timeout/retries و get_model(task)) + class Conversation",
    "detail": "LangChain/LangGraph: Assignment Tasks 3 و4 (timeout/retries و get_model(task)) + class Conversation",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-08",
    "slot": "english",
    "title": "English · Course 1: Simple Present Negative Graded Assignment + Yes/No Questions BE + Quiz 10",
    "detail": "Learn English: Beginning Grammar. Course 1: Simple Present Negative Graded Assignment + Yes/No Questions BE + Quiz 10",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-09",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-09",
    "slot": "tech",
    "title": "Tech · Cache + تمرين: Redis ولا Supabase لتخزين conversation history؟",
    "detail": "System Design: Cache + تمرين: Redis ولا Supabase لتخزين conversation history؟",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-09",
    "slot": "english",
    "title": "English · Course 1: Is There? & Are There? + Quiz 11",
    "detail": "Learn English: Beginning Grammar. Course 1: Is There? & Are There? + Quiz 11",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-10",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-10",
    "slot": "tech",
    "title": "Tech · RAG",
    "detail": "Stanford CS329Z: RAG",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-10",
    "slot": "english",
    "title": "English · Course 1: Yes/No Questions Simple Present + Quiz 12 + Graded Assignment (يخلّص Course 1)",
    "detail": "Learn English: Beginning Grammar. Course 1: Yes/No Questions Simple Present + Quiz 12 + Graded Assignment (يخلّص Course 1)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 1 · Word Forms and Simple Present: Go/Do/Have, Simple Present, Possessives, Negative BE, There Is/Are, negatives, Yes/No questions. 12 quizzes and 4 graded assignments."
  },
  {
    "date": "2026-12-11",
    "slot": "tech",
    "title": "Tech · تكملة: C1 M2: Intro to LangChain in GenAI Apps (2.5h) + C1 M3: Build a GenAI App with LangChain (0.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C1 M2: Intro to LangChain in GenAI Apps (2.5h) + C1 M3: Build a GenAI App with LangChain (0.5h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 1 · M2 Introduction to LangChain in GenAI Applications (3h): LangChain core concepts, chains and agents, LCEL (optional). Lab: Empower LLMs with LangChain.\n\nCourse 1 · M3 Build a Generative AI Application with LangChain (3h): picking a model, building apps, Flask, JsonOutputParser, Llama 3 vs Granite vs Mixtral. Lab: Choosing the Right Model."
  },
  {
    "date": "2026-12-11",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-12",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-12",
    "slot": "tech",
    "title": "Tech · مراجعات: Q10 context growth و Q12 و global state + M1 Final Assessment",
    "detail": "LangChain/LangGraph: مراجعات: Q10 context growth و Q12 و global state + M1 Final Assessment",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-12",
    "slot": "english",
    "title": "English · Course 2: Meet Your Teachers + Question Words + Practice",
    "detail": "Learn English: Beginning Grammar. Course 2: Meet Your Teachers + Question Words + Practice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-13",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-13",
    "slot": "tech",
    "title": "Tech · Tool Use & Function Calling",
    "detail": "Stanford CS329Z: Tool Use & Function Calling",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-13",
    "slot": "english",
    "title": "English · Course 2: Information Questions BE + Practice",
    "detail": "Learn English: Beginning Grammar. Course 2: Information Questions BE + Practice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-14",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-14",
    "slot": "tech",
    "title": "Tech · تكملة: C1 M3: Build a GenAI App with LangChain (1.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C1 M3: Build a GenAI App with LangChain (1.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 1 · M3 Build a Generative AI Application with LangChain (3h): picking a model, building apps, Flask, JsonOutputParser, Llama 3 vs Granite vs Mixtral. Lab: Choosing the Right Model."
  },
  {
    "date": "2026-12-14",
    "slot": "english",
    "title": "English · Course 2: Information Questions Simple Present + Practice + Graded Assignment",
    "detail": "Learn English: Beginning Grammar. Course 2: Information Questions Simple Present + Practice + Graded Assignment",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-15",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-15",
    "slot": "tech",
    "title": "Tech · Prompt Templates + Output Parsers & Structured Output",
    "detail": "LangChain/LangGraph: Prompt Templates + Output Parsers & Structured Output",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-15",
    "slot": "english",
    "title": "English · Course 2 M2: Count/Non-Count Nouns + How Many & How Much",
    "detail": "Learn English: Beginning Grammar. Course 2 M2: Count/Non-Count Nouns + How Many & How Much",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-16",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-16",
    "slot": "tech",
    "title": "Tech · CDN + Multi Data Centers",
    "detail": "System Design: CDN + Multi Data Centers",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-16",
    "slot": "english",
    "title": "English · Course 2 M2: Present Progressive + Negative + Graded Assignment",
    "detail": "Learn English: Beginning Grammar. Course 2 M2: Present Progressive + Negative + Graded Assignment",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-17",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-17",
    "slot": "tech",
    "title": "Tech · Frameworks & Orchestration",
    "detail": "Stanford CS329Z: Frameworks & Orchestration",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-17",
    "slot": "english",
    "title": "English · Course 2 M3: Present Progressive Yes/No + Information Questions",
    "detail": "Learn English: Beginning Grammar. Course 2 M3: Present Progressive Yes/No + Information Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-18",
    "slot": "tech",
    "title": "Tech · تكملة: C1 M3: Build a GenAI App with LangChain (1h) + C2 M1: Introduction to RAG (2h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C1 M3: Build a GenAI App with LangChain (1h) + C2 M1: Introduction to RAG (2h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 1 · M3 Build a Generative AI Application with LangChain (3h): picking a model, building apps, Flask, JsonOutputParser, Llama 3 vs Granite vs Mixtral. Lab: Choosing the Right Model.\n\nCourse 2 · M1 Introduction to RAG (2h): why RAG, more RAG details, what RAG is. Lab: Summarize Private Documents Using RAG, LangChain, and LLMs."
  },
  {
    "date": "2026-12-18",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-19",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-19",
    "slot": "tech",
    "title": "Tech · LCEL + Runnables",
    "detail": "LangChain/LangGraph: LCEL + Runnables",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-19",
    "slot": "english",
    "title": "English · Course 2 M3: Present Progressive vs Simple Present + Graded Assignment",
    "detail": "Learn English: Beginning Grammar. Course 2 M3: Present Progressive vs Simple Present + Graded Assignment",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-20",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-20",
    "slot": "tech",
    "title": "Tech · Agent Design Patterns",
    "detail": "Stanford CS329Z: Agent Design Patterns",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-20",
    "slot": "english",
    "title": "English · Course 2 M4: BE Going To + Present Progressive as Future",
    "detail": "Learn English: Beginning Grammar. Course 2 M4: BE Going To + Present Progressive as Future",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-21",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-21",
    "slot": "tech",
    "title": "Tech · تكملة: C2 M1: Introduction to RAG (0.5h) + C2 M2: Build Apps with RAG (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C2 M1: Introduction to RAG (0.5h) + C2 M2: Build Apps with RAG (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 2 · M1 Introduction to RAG (2h): why RAG, more RAG details, what RAG is. Lab: Summarize Private Documents Using RAG, LangChain, and LLMs.\n\nCourse 2 · M2 Build Apps with RAG (2h): Gradio. Labs: Simple Gradio Interface + QA Bot using LangChain and an LLM."
  },
  {
    "date": "2026-12-21",
    "slot": "english",
    "title": "English · Course 2 M4: Can & Can't + Graded Assignment (يخلّص Course 2)",
    "detail": "Learn English: Beginning Grammar. Course 2 M4: Can & Can't + Graded Assignment (يخلّص Course 2)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 2 · Questions, Present Progressive and Future (33 items, 4 modules): information questions, count/non-count nouns, present progressive vs simple present, BE going to, can/can't."
  },
  {
    "date": "2026-12-22",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-22",
    "slot": "tech",
    "title": "Tech · Streaming + Async + Batch",
    "detail": "LangChain/LangGraph: Streaming + Async + Batch",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-22",
    "slot": "english",
    "title": "English · Course 3: Simple Past BE + Practice",
    "detail": "Learn English: Beginning Grammar. Course 3: Simple Past BE + Practice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 3 · Simple Past: BE, regular verbs, irregular verbs, and a final graded assignment. Finishes the Beginning Grammar specialization."
  },
  {
    "date": "2026-12-23",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-23",
    "slot": "tech",
    "title": "Tech · Logging, Metrics & Automation + Latency numbers وPower of 2 + Interview Framework (4 steps)",
    "detail": "System Design: Logging, Metrics & Automation + Latency numbers وPower of 2 + Interview Framework (4 steps)",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-23",
    "slot": "english",
    "title": "English · Course 3: Simple Past Regular Verbs + Practice",
    "detail": "Learn English: Beginning Grammar. Course 3: Simple Past Regular Verbs + Practice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 3 · Simple Past: BE, regular verbs, irregular verbs, and a final graded assignment. Finishes the Beginning Grammar specialization."
  },
  {
    "date": "2026-12-24",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-24",
    "slot": "tech",
    "title": "Tech · Agent Memory",
    "detail": "Stanford CS329Z: Agent Memory",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-24",
    "slot": "english",
    "title": "English · Course 3: Simple Past Irregular Verbs + Practice",
    "detail": "Learn English: Beginning Grammar. Course 3: Simple Past Irregular Verbs + Practice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 3 · Simple Past: BE, regular verbs, irregular verbs, and a final graded assignment. Finishes the Beginning Grammar specialization."
  },
  {
    "date": "2026-12-25",
    "slot": "tech",
    "title": "Tech · تكملة: C2 M2: Build Apps with RAG (1h) + C2 M3: Build RAG Apps with LlamaIndex (2h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C2 M2: Build Apps with RAG (1h) + C2 M3: Build RAG Apps with LlamaIndex (2h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 2 · M2 Build Apps with RAG (2h): Gradio. Labs: Simple Gradio Interface + QA Bot using LangChain and an LLM.\n\nCourse 2 · M3 Build RAG Apps with LlamaIndex (2h): document ingestion and chunking, vector stores to query engines, LangChain vs LlamaIndex. Lab: AI Icebreaker Bot with LlamaIndex and IBM Granite."
  },
  {
    "date": "2026-12-25",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-26",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-26",
    "slot": "tech",
    "title": "Tech · Tools & Tool Calling",
    "detail": "LangChain/LangGraph: Tools & Tool Calling",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-26",
    "slot": "english",
    "title": "English · Course 3: Graded Assignment: Regular & Irregular (يخلّص الـ Specialization)",
    "detail": "Learn English: Beginning Grammar. Course 3: Graded Assignment: Regular & Irregular (يخلّص الـ Specialization)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Course 3 · Simple Past: BE, regular verbs, irregular verbs, and a final graded assignment. Finishes the Beginning Grammar specialization."
  },
  {
    "date": "2026-12-27",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-27",
    "slot": "tech",
    "title": "Tech · Multi-Agent Systems",
    "detail": "Stanford CS329Z: Multi-Agent Systems",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-27",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2026-12-28",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-28",
    "slot": "tech",
    "title": "Tech · تكملة: C2 M3: Build RAG Apps with LlamaIndex (0.5h) + C3 M1: Intro to Vector Databases & Chroma DB (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C2 M3: Build RAG Apps with LlamaIndex (0.5h) + C3 M1: Intro to Vector Databases & Chroma DB (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 2 · M3 Build RAG Apps with LlamaIndex (2h): document ingestion and chunking, vector stores to query engines, LangChain vs LlamaIndex. Lab: AI Icebreaker Bot with LlamaIndex and IBM Granite.\n\nCourse 3 · M1 Introduction to Vector Databases and Chroma DB (5h): concepts, types, applications, Chroma architecture, vector vs traditional DBs, similarity search, filtering, HNSW. Labs: Similarity Search by Hand + on text with Chroma."
  },
  {
    "date": "2026-12-28",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2026-12-29",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-29",
    "slot": "tech",
    "title": "Tech · Agents + Agent Middleware",
    "detail": "LangChain/LangGraph: Agents + Agent Middleware",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-29",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2026-12-30",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-30",
    "slot": "tech",
    "title": "Tech · Design: Rate Limiter",
    "detail": "System Design: Design: Rate Limiter",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-30",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2026-12-31",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2026-12-31",
    "slot": "tech",
    "title": "Tech · Optimization",
    "detail": "Stanford CS329Z: Optimization",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2026-12-31",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Gerund vs Infinitive",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-01",
    "slot": "tech",
    "title": "Tech · تكملة: C3 M1: Intro to Vector Databases & Chroma DB (3h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C3 M1: Intro to Vector Databases & Chroma DB (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 3 · M1 Introduction to Vector Databases and Chroma DB (5h): concepts, types, applications, Chroma architecture, vector vs traditional DBs, similarity search, filtering, HNSW. Labs: Similarity Search by Hand + on text with Chroma."
  },
  {
    "date": "2027-01-01",
    "slot": "english",
    "title": "English · Checkpoint 1 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "detail": "Checkpoint 1 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-02",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-02",
    "slot": "tech",
    "title": "Tech · Document Loaders + Text Splitters & Chunking",
    "detail": "LangChain/LangGraph: Document Loaders + Text Splitters & Chunking",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-02",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Connectors (although / however / because)",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-03",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-03",
    "slot": "tech",
    "title": "Tech · Data for Agentic Systems",
    "detail": "Stanford CS329Z: Data for Agentic Systems",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-03",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Indirect Questions",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-04",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-04",
    "slot": "tech",
    "title": "Tech · تكملة: C3 M1: Intro to Vector Databases & Chroma DB (0.5h) + C3 M2: Vector DBs for Recommendation Systems & RAG (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C3 M1: Intro to Vector Databases & Chroma DB (0.5h) + C3 M2: Vector DBs for Recommendation Systems & RAG (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 3 · M1 Introduction to Vector Databases and Chroma DB (5h): concepts, types, applications, Chroma architecture, vector vs traditional DBs, similarity search, filtering, HNSW. Labs: Similarity Search by Hand + on text with Chroma.\n\nCourse 3 · M2 Vector Databases for Recommendation Systems and RAG (5h): essential Chroma operations, how vector DBs power RAG. Labs: Employee Records Similarity Search + Food Recommendation System (2h)."
  },
  {
    "date": "2027-01-04",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Articles & Prepositions",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-05",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-05",
    "slot": "tech",
    "title": "Tech · Embeddings & Vector Stores + Semantic Search",
    "detail": "LangChain/LangGraph: Embeddings & Vector Stores + Semantic Search",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-05",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-06",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-06",
    "slot": "tech",
    "title": "Tech · Design: Consistent Hashing",
    "detail": "System Design: Design: Consistent Hashing",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-06",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-07",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-07",
    "slot": "tech",
    "title": "Tech · Data Selection & Quality",
    "detail": "Stanford CS329Z: Data Selection & Quality",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-07",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-08",
    "slot": "tech",
    "title": "Tech · تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (3h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 3 · M2 Vector Databases for Recommendation Systems and RAG (5h): essential Chroma operations, how vector DBs power RAG. Labs: Employee Records Similarity Search + Food Recommendation System (2h)."
  },
  {
    "date": "2027-01-08",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-09",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-09",
    "slot": "tech",
    "title": "Tech · RAG & Advanced RAG (mini RAG على داتا بتاعتك)",
    "detail": "LangChain/LangGraph: RAG & Advanced RAG (mini RAG على داتا بتاعتك)",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-09",
    "slot": "english",
    "title": "English · Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech",
    "detail": "Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "Tricky English Grammar (UC Irvine), after Beginning Grammar. Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-10",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-10",
    "slot": "tech",
    "title": "Tech · Evaluation Fundamentals",
    "detail": "Stanford CS329Z: Evaluation Fundamentals",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-10",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-11",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-11",
    "slot": "tech",
    "title": "Tech · تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (0.5h) + C4 M1: Advanced Retrievers for RAG (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (0.5h) + C4 M1: Advanced Retrievers for RAG (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 3 · M2 Vector Databases for Recommendation Systems and RAG (5h): essential Chroma operations, how vector DBs power RAG. Labs: Employee Records Similarity Search + Food Recommendation System (2h).\n\nCourse 4 · M1 Advanced Retrievers for RAG (4h): LangChain and LlamaIndex retrievers — vector-store-backed, multi-query, self-querying, parent document. Labs: Smarter Search with LangChain Context Retrieval, Advanced Retrievers in LlamaIndex."
  },
  {
    "date": "2027-01-11",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-12",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-12",
    "slot": "tech",
    "title": "Tech · Conversational Apps & Memory + SQL & API integrations",
    "detail": "LangChain/LangGraph: Conversational Apps & Memory + SQL & API integrations",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-12",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-13",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-13",
    "slot": "tech",
    "title": "Tech · Design: Key-Value Store",
    "detail": "System Design: Design: Key-Value Store",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-13",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-14",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-14",
    "slot": "tech",
    "title": "Tech · LLM-as-Judge",
    "detail": "Stanford CS329Z: LLM-as-Judge",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-14",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-15",
    "slot": "tech",
    "title": "Tech · تكملة: C4 M1: Advanced Retrievers for RAG (3h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C4 M1: Advanced Retrievers for RAG (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 4 · M1 Advanced Retrievers for RAG (4h): LangChain and LlamaIndex retrievers — vector-store-backed, multi-query, self-querying, parent document. Labs: Smarter Search with LangChain Context Retrieval, Advanced Retrievers in LlamaIndex."
  },
  {
    "date": "2027-01-15",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-16",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-16",
    "slot": "tech",
    "title": "Tech · Multi-step workflows + Error handling & Retries + Evaluation & Observability",
    "detail": "LangChain/LangGraph: Multi-step workflows + Error handling & Retries + Evaluation & Observability",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-16",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-17",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-17",
    "slot": "tech",
    "title": "Tech · Agent Safety & Guardrails",
    "detail": "Stanford CS329Z: Agent Safety & Guardrails",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-17",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-18",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-18",
    "slot": "tech",
    "title": "Tech · C4 M2: Build a Comprehensive RAG Application (1.5h)",
    "detail": "IBM RAG & Agentic AI: C4 M2: Build a Comprehensive RAG Application (1.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 4 · M2 Build a Comprehensive RAG Application (4h): FAISS vs ChromaDB, HNSW reading. Labs: Semantic Similarity with FAISS, AI-Powered YouTube Summarizer / QA (RAG + LangChain + FAISS + Gradio)."
  },
  {
    "date": "2027-01-18",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-19",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-19",
    "slot": "tech",
    "title": "Tech · Security & Guardrails + Deployment & Projects (مشروع صغير يلم Phase 1)",
    "detail": "LangChain/LangGraph: Security & Guardrails + Deployment & Projects (مشروع صغير يلم Phase 1)",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-19",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-20",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-20",
    "slot": "tech",
    "title": "Tech · Design: Unique ID Generator + URL Shortener",
    "detail": "System Design: Design: Unique ID Generator + URL Shortener",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-20",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-21",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-21",
    "slot": "tech",
    "title": "Tech · Coding Agents",
    "detail": "Stanford CS329Z: Coding Agents",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-21",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-22",
    "slot": "tech",
    "title": "Tech · تكملة: C4 M2: Build a Comprehensive RAG Application (2.5h) + C5 M1: Foundations of Multimodal AI (0.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C4 M2: Build a Comprehensive RAG Application (2.5h) + C5 M1: Foundations of Multimodal AI (0.5h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 4 · M2 Build a Comprehensive RAG Application (4h): FAISS vs ChromaDB, HNSW reading. Labs: Semantic Similarity with FAISS, AI-Powered YouTube Summarizer / QA (RAG + LangChain + FAISS + Gradio).\n\nCourse 5 · M1 Foundations of Multimodal AI (3h): multimodal intro, text-to-speech, speech-to-text, integration challenges. Labs: Personal Storyteller (Mistral + gTTS), Meeting Assistant (Whisper + LangChain + Gradio)."
  },
  {
    "date": "2027-01-22",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-23",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-23",
    "slot": "tech",
    "title": "Tech · LangGraph: Why LangGraph + Graph Architecture + State و Nodes و Edges",
    "detail": "LangChain/LangGraph: LangGraph: Why LangGraph + Graph Architecture + State و Nodes و Edges",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-23",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-24",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-24",
    "slot": "tech",
    "title": "Tech · Personal Agents",
    "detail": "Stanford CS329Z: Personal Agents",
    "track": "stan",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-24",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-25",
    "slot": "assignment",
    "title": "Assignment · Distributed Systems",
    "detail": "Distributed Systems — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-25",
    "slot": "tech",
    "title": "Tech · تكملة: C5 M1: Foundations of Multimodal AI (1.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C5 M1: Foundations of Multimodal AI (1.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 5 · M1 Foundations of Multimodal AI (3h): multimodal intro, text-to-speech, speech-to-text, integration challenges. Labs: Personal Storyteller (Mistral + gTTS), Meeting Assistant (Whisper + LangChain + Gradio)."
  },
  {
    "date": "2027-01-25",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-26",
    "slot": "assignment",
    "title": "Assignment · Machine Learning",
    "detail": "Machine Learning — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-26",
    "slot": "tech",
    "title": "Tech · StateGraph & Compilation + Conditional Edges & Routing",
    "detail": "LangChain/LangGraph: StateGraph & Compilation + Conditional Edges & Routing",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-26",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-27",
    "slot": "assignment",
    "title": "Assignment · Knowledge Based System",
    "detail": "Knowledge Based System — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-27",
    "slot": "tech",
    "title": "Tech · Design: Web Crawler",
    "detail": "System Design: Design: Web Crawler",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-27",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-28",
    "slot": "assignment",
    "title": "Assignment · Operating System II",
    "detail": "Operating System II — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-28",
    "slot": "tech",
    "title": "Tech · Architect Reusable AI Agent Systems (1/2): تقييم الـ architectures",
    "detail": "Agentic AI Security: Architect Reusable AI Agent Systems (1/2): تقييم الـ architectures",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 1 (3h): design modular reusable agent systems, evaluate architectures, API contracts for the components."
  },
  {
    "date": "2027-01-28",
    "slot": "english",
    "title": "English · English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Lower Intermediate B1.1 (Federico II). Today's focus is the grammar point in the block title. Checkpoint 2 is 29 Jan."
  },
  {
    "date": "2027-01-29",
    "slot": "tech",
    "title": "Tech · تكملة: C5 M1: Foundations of Multimodal AI (1h) + C5 M2: Integrating Visual & Video Modalities (2h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C5 M1: Foundations of Multimodal AI (1h) + C5 M2: Integrating Visual & Video Modalities (2h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 5 · M1 Foundations of Multimodal AI (3h): multimodal intro, text-to-speech, speech-to-text, integration challenges. Labs: Personal Storyteller (Mistral + gTTS), Meeting Assistant (Whisper + LangChain + Gradio).\n\nCourse 5 · M2 Integrating Visual and Video Modalities (2h): image captioning with Llama, text-to-video with Sora, text-to-image and image-to-text. Labs: DALL·E Image Generation, Image Captioning with watsonx and Llama."
  },
  {
    "date": "2027-01-29",
    "slot": "english",
    "title": "English · Checkpoint 2 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "detail": "Checkpoint 2 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-30",
    "slot": "assignment",
    "title": "Assignment · Fund. of Economics",
    "detail": "Fund. of Economics — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-30",
    "slot": "tech",
    "title": "Tech · Cycles & Loops + Reducers",
    "detail": "LangChain/LangGraph: Cycles & Loops + Reducers",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-01-30",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-01-31",
    "slot": "assignment",
    "title": "Assignment · Computational Intelligence",
    "detail": "Computational Intelligence — one assignment, 5:00–6:00 pm.",
    "track": "uni",
    "start": 1020,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-01-31",
    "slot": "tech",
    "title": "Tech · Architect Reusable AI Agent Systems (2/2): API contracts للمكونات الأساسية",
    "detail": "Agentic AI Security: Architect Reusable AI Agent Systems (2/2): API contracts للمكونات الأساسية",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 1 (3h): design modular reusable agent systems, evaluate architectures, API contracts for the components."
  },
  {
    "date": "2027-01-31",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-01",
    "slot": "tech",
    "title": "Tech · تكملة: C5 M2: Integrating Visual & Video Modalities (0.5h) + C5 M3: Advanced Multimodal Applications (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C5 M2: Integrating Visual & Video Modalities (0.5h) + C5 M3: Advanced Multimodal Applications (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 5 · M2 Integrating Visual and Video Modalities (2h): image captioning with Llama, text-to-video with Sora, text-to-image and image-to-text. Labs: DALL·E Image Generation, Image Captioning with watsonx and Llama.\n\nCourse 5 · M3 Advanced Multimodal Applications (2h): multimodal RAG, multimodal chatbots and QA. Labs: Style Finder, AI Nutrition Coach (Flask)."
  },
  {
    "date": "2027-02-01",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-02",
    "slot": "tech",
    "title": "Tech · Persistence & Checkpointing + Thread Management",
    "detail": "LangChain/LangGraph: Persistence & Checkpointing + Thread Management",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-02",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-03",
    "slot": "tech",
    "title": "Tech · Design: Notification System",
    "detail": "System Design: Design: Notification System",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-03",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-04",
    "slot": "tech",
    "title": "Tech · Optimize Agentic AI: Algorithms (1/2): تشخيص الـ performance bottlenecks",
    "detail": "Agentic AI Security: Optimize Agentic AI: Algorithms (1/2): تشخيص الـ performance bottlenecks",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 2 (3h): diagnose performance bottlenecks, computational complexity, and speed the algorithms up."
  },
  {
    "date": "2027-02-04",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Passive Voice",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-05",
    "slot": "tech",
    "title": "Tech · تكملة: C5 M3: Advanced Multimodal Applications (1.5h) + C6 M1: Foundations of Tool Calling & Chaining (1.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C5 M3: Advanced Multimodal Applications (1.5h) + C6 M1: Foundations of Tool Calling & Chaining (1.5h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 5 · M3 Advanced Multimodal Applications (2h): multimodal RAG, multimodal chatbots and QA. Labs: Style Finder, AI Nutrition Coach (Flask).\n\nCourse 6 · M1 Foundations of Tool Calling and Chaining (3h): what agents are, tool calling, when not to use agents, LangChain built-in tools, custom math toolkit. Lab: AI Math Assistant."
  },
  {
    "date": "2027-02-05",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-02-06",
    "slot": "tech",
    "title": "Tech · Human-in-the-Loop",
    "detail": "LangChain/LangGraph: Human-in-the-Loop",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-06",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Reported Speech",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-07",
    "slot": "tech",
    "title": "Tech · Optimize Agentic AI: Algorithms (2/2): computational complexity وتحسين الخوارزميات",
    "detail": "Agentic AI Security: Optimize Agentic AI: Algorithms (2/2): computational complexity وتحسين الخوارزميات",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 2 (3h): diagnose performance bottlenecks, computational complexity, and speed the algorithms up."
  },
  {
    "date": "2027-02-07",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-08",
    "slot": "tech",
    "title": "Tech · تكملة: C6 M1: Foundations of Tool Calling & Chaining (1.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C6 M1: Foundations of Tool Calling & Chaining (1.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 6 · M1 Foundations of Tool Calling and Chaining (3h): what agents are, tool calling, when not to use agents, LangChain built-in tools, custom math toolkit. Lab: AI Math Assistant."
  },
  {
    "date": "2027-02-08",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-09",
    "slot": "tech",
    "title": "Tech · Streaming & Async + Tools & Agent Workflows",
    "detail": "LangChain/LangGraph: Streaming & Async + Tools & Agent Workflows",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-09",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-10",
    "slot": "tech",
    "title": "Tech · Design: News Feed",
    "detail": "System Design: Design: News Feed",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-10",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-11",
    "slot": "tech",
    "title": "Tech · Hybrid AI Search Workflows (1/2): دمج GenAI مع automation وmodularity",
    "detail": "Agentic AI Security: Hybrid AI Search Workflows (1/2): دمج GenAI مع automation وmodularity",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 3 (3h): build and evaluate hybrid workflows — GenAI + automation + modularity + CI/CD and unit tests."
  },
  {
    "date": "2027-02-11",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-12",
    "slot": "tech",
    "title": "Tech · C6 M2: LCEL & Manual Tool Calling (3h)",
    "detail": "IBM RAG & Agentic AI: C6 M2: LCEL & Manual Tool Calling (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 6 · M2 LCEL and Manual Tool Calling (5h): LCEL chaining, calling tools manually, structured outputs, parsing and validating tool calls. Labs: AI Data Analysis with LCEL, Interactive LLM Agents with Tools, Tool Calling Agent."
  },
  {
    "date": "2027-02-12",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-02-13",
    "slot": "tech",
    "title": "Tech · Multi-Agent Architectures + Supervisor & Sub-Agents",
    "detail": "LangChain/LangGraph: Multi-Agent Architectures + Supervisor & Sub-Agents",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-13",
    "slot": "english",
    "title": "English · English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English Intermediate B1.2 (Federico II). Today's focus is the grammar point in the block title."
  },
  {
    "date": "2027-02-14",
    "slot": "tech",
    "title": "Tech · Hybrid AI Search Workflows (2/2): CI/CD وunit tests وتقييم الـ workflow",
    "detail": "Agentic AI Security: Hybrid AI Search Workflows (2/2): CI/CD وunit tests وتقييم الـ workflow",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 3 (3h): build and evaluate hybrid workflows — GenAI + automation + modularity + CI/CD and unit tests."
  },
  {
    "date": "2027-02-14",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-15",
    "slot": "tech",
    "title": "Tech · تكملة: C6 M2: LCEL & Manual Tool Calling (1.5h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C6 M2: LCEL & Manual Tool Calling (1.5h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 6 · M2 LCEL and Manual Tool Calling (5h): LCEL chaining, calling tools manually, structured outputs, parsing and validating tool calls. Labs: AI Data Analysis with LCEL, Interactive LLM Agents with Tools, Tool Calling Agent."
  },
  {
    "date": "2027-02-15",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-16",
    "slot": "tech",
    "title": "Tech · Planning & Reflection",
    "detail": "LangChain/LangGraph: Planning & Reflection",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-16",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-17",
    "slot": "tech",
    "title": "Tech · Design: Chat System + Search Autocomplete",
    "detail": "System Design: Design: Chat System + Search Autocomplete",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-17",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-18",
    "slot": "tech",
    "title": "Tech · Engineer & Explain AI Model Decisions (1/3): feature engineering (pandas وscikit-learn)",
    "detail": "Agentic AI Security: Engineer & Explain AI Model Decisions (1/3): feature engineering (pandas وscikit-learn)",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 4 (4h): feature engineering and explainability with pandas and scikit-learn, find model flaws, report to stakeholders."
  },
  {
    "date": "2027-02-18",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Indirect Questions",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-19",
    "slot": "tech",
    "title": "Tech · C6 M3: Built-in Agents in LangChain (3h)",
    "detail": "IBM RAG & Agentic AI: C6 M3: Built-in Agents in LangChain (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 6 · M3 Using Built-in Agents in LangChain (4h): DataFrame agents (natural language to visualizations), SQL agents. Labs: Data Visualization Agent, Natural Language SQL Agent."
  },
  {
    "date": "2027-02-19",
    "slot": "english",
    "title": "English · Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "detail": "Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-02-20",
    "slot": "tech",
    "title": "Tech · Error Handling & Recovery + Long-Term Memory",
    "detail": "LangChain/LangGraph: Error Handling & Recovery + Long-Term Memory",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-20",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Articles & Prepositions",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Articles & Prepositions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-21",
    "slot": "tech",
    "title": "Tech · Engineer & Explain AI Model Decisions (2/3): explainability لقرارات الموديل",
    "detail": "Agentic AI Security: Engineer & Explain AI Model Decisions (2/3): explainability لقرارات الموديل",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 4 (4h): feature engineering and explainability with pandas and scikit-learn, find model flaws, report to stakeholders."
  },
  {
    "date": "2027-02-21",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Present Perfect vs Past Simple",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Present Perfect vs Past Simple",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-22",
    "slot": "tech",
    "title": "Tech · تكملة: C6 M3: Built-in Agents in LangChain (0.5h) + C7: Agentic AI with LangChain & LangGraph (بداية) (1h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C6 M3: Built-in Agents in LangChain (0.5h) + C7: Agentic AI with LangChain & LangGraph (بداية) (1h)",
    "track": "c1",
    "start": 1140,
    "dur": 90,
    "extra": "Course 6 · M3 Using Built-in Agents in LangChain (4h): DataFrame agents (natural language to visualizations), SQL agents. Labs: Data Visualization Agent, Natural Language SQL Agent.\n\nCourse 7 · Agentic AI with LangChain and LangGraph (11h): agentic systems with memory, iteration and conditional logic, Reflection, Reflexion and ReAct, multi-agent orchestration, agentic RAG."
  },
  {
    "date": "2027-02-22",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Second Conditional (If I had…, I would…)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-23",
    "slot": "tech",
    "title": "Tech · Testing & Observability",
    "detail": "LangChain/LangGraph: Testing & Observability",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-23",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-24",
    "slot": "tech",
    "title": "Tech · Design: YouTube + Google Drive",
    "detail": "System Design: Design: YouTube + Google Drive",
    "track": "sys",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-24",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-25",
    "slot": "tech",
    "title": "Tech · Engineer & Explain AI Model Decisions (3/3): اكتشاف العيوب وتقرير للـ stakeholders",
    "detail": "Agentic AI Security: Engineer & Explain AI Model Decisions (3/3): اكتشاف العيوب وتقرير للـ stakeholders",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 4 (4h): feature engineering and explainability with pandas and scikit-learn, find model flaws, report to stakeholders."
  },
  {
    "date": "2027-02-25",
    "slot": "english",
    "title": "English · English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive",
    "detail": "English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Common Interactions in the Workplace: Basic (PUC Chile)."
  },
  {
    "date": "2027-02-26",
    "slot": "tech",
    "title": "Tech · تكملة: C7: Agentic AI with LangChain & LangGraph (بداية) (3h)",
    "detail": "IBM RAG & Agentic AI: تكملة: C7: Agentic AI with LangChain & LangGraph (بداية) (3h)",
    "track": "c1",
    "start": 840,
    "dur": 180,
    "extra": "Course 7 · Agentic AI with LangChain and LangGraph (11h): agentic systems with memory, iteration and conditional logic, Reflection, Reflexion and ReAct, multi-agent orchestration, agentic RAG."
  },
  {
    "date": "2027-02-26",
    "slot": "english",
    "title": "English · Checkpoint 3 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "detail": "Checkpoint 3 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع",
    "track": "en",
    "start": 1200,
    "dur": 60,
    "extra": ""
  },
  {
    "date": "2027-02-27",
    "slot": "tech",
    "title": "Tech · Deployment & Production + Advanced Project",
    "detail": "LangChain/LangGraph: Deployment & Production + Advanced Project",
    "track": "lc",
    "start": 1140,
    "dur": 90,
    "extra": ""
  },
  {
    "date": "2027-02-27",
    "slot": "english",
    "title": "English · English for Career Development (UPenn). تركيز النهارده: Connectors (although / however / because)",
    "detail": "English for Career Development (UPenn). تركيز النهارده: Connectors (although / however / because)",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Career Development (UPenn)."
  },
  {
    "date": "2027-02-28",
    "slot": "tech",
    "title": "Tech · Optimize AI: Build Reusable Model Pipelines (كورس كامل 2h)",
    "detail": "Agentic AI Security: Optimize AI: Build Reusable Model Pipelines (كورس كامل 2h)",
    "track": "c2",
    "start": 1140,
    "dur": 90,
    "extra": "Security course 5 (2h): reusable ML pipelines, trade-offs, and reproducibility. Full course in one block."
  },
  {
    "date": "2027-02-28",
    "slot": "english",
    "title": "English · English for Career Development (UPenn). تركيز النهارده: Indirect Questions",
    "detail": "English for Career Development (UPenn). تركيز النهارده: Indirect Questions",
    "track": "en",
    "start": 1260,
    "dur": 60,
    "extra": "English for Career Development (UPenn)."
  }
];

const byDate = new Map<string, PlanBlock[]>();
for (const b of PLAN) {
  const list = byDate.get(b.date);
  if (list) list.push(b);
  else byDate.set(b.date, [b]);
}
export const planOn = (date: string) => byDate.get(date) || [];
