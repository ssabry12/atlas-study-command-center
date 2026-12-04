# خطة المذاكرة: 1 ديسمبر 2026 → 28 فبراير 2027

مبنية على الـ progress بتاعك النهارده (30/11/2026)، وكل مهمة فيها اتوزعت على يوم محدد في الجدول اللي في آخر الملف. نفس الجدول موجود كـ `.ics` تستورده في Google Calendar.

## 1. الإيقاع اليومي

| الوقت | إيه اللي بيتعمل |
|---|---|
| أوقات المحاضرات الفعلية (حسب جدولك) | محاضرة واحدة لكل مادة في الأسبوع (الأحد والاثنين والثلاثاء) |
| 5:00 إلى 6:00 م (السبت للخميس) | Assignment واحد (مادة مختلفة كل يوم) |
| 7:00 إلى 8:30 م (الجمعة 2:00 إلى 5:00 م) | Tech block واحد، المسار بيتغير حسب اليوم |
| 9:00 إلى 10:00 م | English: درس Coursera + Shadowing 15 دقيقة + 5 جمل تبعتهم لـ Claude |
| الجمعة 8:00 م | جلسة Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |

**توزيع الـ Tech blocks في الأسبوع:** السبت والثلاثاء LangChain/LangGraph، الأحد والخميس Stanford CS329Z (لحد 24 يناير) وبعدها Agentic AI Security، الاثنين والجمعة IBM RAG & Agentic AI، الأربعاء System Design.

**الـ assignments:** السبت Fund. of Economics، الأحد Computational Intelligence، الاثنين Distributed Systems، الثلاثاء Machine Learning، الأربعاء Knowledge Based System، الخميس Operating System II.

## 2. ملاحظات مهمة (اقراها)

- **الحمل حوالي 30 ساعة في الأسبوع** (جامعة 12، Tech حوالي 12، English حوالي 7). لو حسيت إنه تقيل، أول حاجة تتشال هي واحدة من محاضرتين Stanford الأسبوعيتين، والأفضل نعدّل من الأسبوع التاني مش نستنى.
- **الجامعة:** الترم عندك بينتهي 31 يناير 2027، فالمحاضرات والـ assignments موجودة لحد التاريخ ده بس. فبراير مفيش فيه جامعة، وده وقت كويس تعوّض فيه أي تأخير. **أسابيع الامتحانات** مش موجودة عندي، فلما تعرف مواعيدها قولي أخفف الـ Tech في الأسابيع دي.
- **Stanford CS329Z:** المواعيد الأصلية للمحاضرات كانت من 23 سبتمبر لـ 2 ديسمبر، وإنت متأخر عنها، فاعتبرتها self-paced على 16 محاضرة ماشيين لـ 24 يناير. لو لازم تسلّم Final Demo (9 ديسمبر) أو Final Report (11 ديسمبر) رسمياً، قولي ونعيد الترتيب لأن ده تضارب.
- **IBM Agentic AI Security:** الـ Specialization ده في الحقيقة من Coursera نفسها (مقدمه LearningMate)، مش IBM. المهم إن الـ 10 كورسات مجموعهم حوالي 26 ساعة بس.
- **الـ English:** الـ Beginning Grammar يخلص حوالي 26 ديسمبر، وبعده Tricky English Grammar ثم B1.1 ثم B1.2 ثم Workplace Basic، وده متوافق مع الـ Roadmap اللي عملناه. الـ Checkpoints أيام 1 يناير و29 يناير و26 فبراير.
- **كورس English الموجود في الجامعة (الاثنين 9:00)** مش محطوط لأنك قلت المواد الأساسية بس.

## 3. وضعك الحالي وإيه اللي هيخلص في النافذة دي

| المسار | خلصت | هيتغطى لحد 28 فبراير |
|---|---|---|
| System Design | Single Server, Web/Data Tier, Scaling, Load Balancer, Stateful/Stateless, Sync/Async + Queues, Replication, Capacity Estimation | Sharding, Cache, CDN, Multi DC, Logging/Metrics, Framework + كل الـ 12 Design Problem |
| LangChain/LangGraph | M0, M1-T2 | باقي M1 وكل Phase 1 وكل Phase 2 (26 جلسة) |
| Stanford CS329Z | لسه (Intro وLLMs بيتراجعوا) | كل الـ 16 محاضرة |
| IBM RAG & Agentic AI | لسه (Course 1 جاري) | الكورسات 1 لـ 6 كاملة + بداية الكورس 7 |
| Agentic AI Security | لسه | الكورسات 1 لـ 5 (15 ساعة) |
| Learn English | Meet Your Teachers, Word Forms, BE Verb, Nouns & Articles + Quizzes 1-3 | الـ Specialization كله، بعده Tricky Grammar وB1.1 وB1.2 وWorkplace Basic |

**اللي بره النافذة (للربع الجاي):** IBM RAG الكورسات 7 لـ 10 (حوالي 48 ساعة)، وSecurity الكورسات 6 لـ 10 (حوالي 11 ساعة)، وتمارين Resharding وRedis/Supabase موجودة في System Design أول أسبوعين.

## 4. Deep dive: مديولات كورسيرا

### 4.1 IBM RAG and Agentic AI Professional Certificate (10 كورسات، حوالي 101 ساعة)

الترتيب المقترح من Coursera نفسها هو الترتيب اللي تمشي عليه. المستوى Advanced.

**Course 1: Develop Generative AI Applications: Get Started (10 ساعات، 3 modules)**
- **M1 Foundations of Generative AI and Prompt Engineering (4h):** مقدمة GenAI، What are GenAI Models، NLP، In-Context Learning، LangChain intro، Advanced Prompt Engineering، LCEL chaining. Lab: PromptTemplates. Graded Quiz.
- **M2 Introduction to LangChain in GenAI Applications (3h):** LangChain core concepts، Chains and Agents، LCEL (optional). Lab: Empower LLMs with LangChain.
- **M3 Build a Generative AI Application with LangChain (3h):** اختيار الموديل المناسب، بناء التطبيقات، Flask، JsonOutputParser، مقارنة Llama 3 وGranite وMixtral. Lab: Choosing the Right Model.

**Course 2: Build RAG Applications: Get Started (7 ساعات، 3 modules)**
- **M1 Introduction to RAG (2h):** Why RAG، More RAG Details، What is RAG. Lab: Summarize Private Documents Using RAG, LangChain, and LLMs.
- **M2 Build Apps with RAG (2h):** Gradio. Labs: Simple Gradio Interface + QA Bot using LangChain and LLM.
- **M3 Build RAG Apps with LlamaIndex (2h):** Document Ingestion and Chunking، From Vector Stores to Query Engines، LangChain vs LlamaIndex. Lab: AI Icebreaker Bot with LlamaIndex and IBM Granite.

**Course 3: Vector Databases for RAG: An Introduction (9 ساعات، 2 modules)**
- **M1 Introduction to Vector Databases and Chroma DB (5h):** Vector Database Concepts، Types، Applications، Chroma DB Key Concepts and Architecture، Vector DBs vs Traditional DBs، Similarity Search، Chroma Filtering، Similarity Search and HNSW. Labs: Similarity Search by Hand، Similarity Search on Text Using Chroma DB.
- **M2 Vector Databases for Recommendation Systems and RAG (5h):** Essential Database Operations in Chroma DB، How Vector Databases Power RAG. Labs: Employee Records Similarity Search + Practice Project: Food Recommendation System (ساعتين).

**Course 4: Advanced RAG with Vector Databases and Retrievers (8 ساعات، 2 modules)**
- **M1 Advanced Retrievers for RAG (4h):** Advanced Retrievers في LangChain (Part 1 وPart 2) وفي LlamaIndex: vector-store-backed، multi-query، self-querying، parent document. Labs: Smarter Search with LangChain Context Retrieval، Advanced Retrievers in LlamaIndex.
- **M2 Build a Comprehensive RAG Application (4h):** Intro to FAISS وإزاي بيقارن بـ ChromaDB، HNSW reading. Labs: Semantic Similarity with FAISS، AI-Powered YouTube Summarizer / QA Tool (RAG + LangChain + FAISS + Gradio).

**Course 5: Build Multimodal Generative AI Applications (8 ساعات، 3 modules)**
- **M1 Foundations of Multimodal AI (3h):** Intro to Multimodal AI، Text-to-Speech، Speech-to-Text، تحديات الـ integration. Labs: Personal Storyteller (Mistral + gTTS)، Meeting Assistant (Whisper + LangChain + Gradio).
- **M2 Integrating Visual and Video Modalities (2h):** Image Captioning بـ Llama، Text-to-Video بـ Sora، text-to-image وimage-to-text. Labs: DALL·E Image Generation، Image Captioning System with IBM watsonx and Llama.
- **M3 Advanced Multimodal Applications (2h):** Multimodal RAG (MM-RAG)، Multimodal Chatbots وQA. Labs: Style Finder (Multimodal Retrieval)، AI Nutrition Coach (Flask).

**Course 6: Fundamentals of Building AI Agents (11 ساعة، 3 modules)**
- **M1 Foundations of Tool Calling and Chaining (3h):** What are AI Agents، Tool Calling، When to (and not to) use agents، Built-in Tools في LangChain، Custom Math Toolkit Agent. Lab: AI Math Assistant.
- **M2 LCEL and Manual Tool Calling in LangChain (5h):** LCEL Chaining، When to Call Tools Manually، Structured Outputs for Tool Calling، Parsing and Validating Tool Calls. Labs: AI Data Analysis with LCEL، Interactive LLM Agents with Tools، Tool Calling Agent.
- **M3 Using Built-in Agents in LangChain (4h):** DataFrame Agents (natural language إلى visualizations)، SQL Agents. Labs: Data Visualization Agent، Natural Language SQL Agent.

**الكورسات 7 لـ 10 (بره النافذة، المديولات هتتسحب لما نوصل لهم):**
- **Course 7: Agentic AI with LangChain and LangGraph (11h):** agentic systems بـ memory وiteration وconditional logic، Reflection وReflexion وReAct، multi-agent orchestration، agentic RAG.
- **Course 8: Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI (13h):** اختيار الـ framework والـ architectural patterns، AI workflow patterns بـ LangGraph، CrewAI (agents وtasks وcustom tools)، BeeAI وAG2 (AutoGen).
- **Course 9: Build AI Agents using MCP (10h):** معمارية MCP وإزاي بيختلف عن الـ APIs وtool calling، FastMCP servers (tools وresources وprompts)، MCP clients بـ STDIO وStreamable HTTP، sampling وroots وpermission-based user approval.
- **Course 10: RAG and Agentic AI Capstone Project (14h):** تحويل بيانات unstructured وmultimodal لـ JSON، multimodal vector databases وmulti-agent systems، تكامل MCP servers وclients.

### 4.2 Agentic AI Development & Security (10 كورسات، حوالي 26 ساعة)

**ملاحظة:** صفحات الكورسات دي بتعرض الأهداف والمهارات بس، مش تفاصيل كل مديول، فده اللي أقدر أقوله.

| # | الكورس | المدة | اللي هتتعلمه |
|---|---|---|---|
| 1 | Architect Reusable AI Agent Systems | 3h | تصميم agent systems modular وreusable، تقييم الـ architectures، API contracts للمكونات |
| 2 | Optimize Agentic AI: Algorithms for Peak Performance | 3h | تشخيص الـ performance bottlenecks، computational complexity وتحسين الأداء |
| 3 | Hybrid AI Search Workflows | 3h | بناء وتقييم hybrid workflows: GenAI + automation + modularity + CI/CD |
| 4 | Engineer & Explain AI Model Decisions | 4h | Feature engineering وexplainability (pandas وscikit-learn)، اكتشاف العيوب وبناء أنظمة موثوقة |
| 5 | Optimize AI: Build Reusable Model Pipelines | 2h | ML pipelines reusable، trade-offs، reproducibility |
| 6 | Optimize Python for Agentic AI | 2h | Refactoring وcoding standards وprofiling لتحسين الأداء |
| 7 | Test and Secure Your AI Code | 2h | Dependency security، pytest (unit وintegration)، mocks لردود الـ LLM، code coverage، SemVer، TDD |
| 8 | Secure AI: API and Dependency Risks | 2h | Security controls على الـ APIs، OWASP، تحليل تقارير الـ dependency vulnerabilities |
| 9 | Secure Your AI: Threat Modeling | 2h | Threat modeling بـ STRIDE، DFDs، اختيار secret management |
| 10 | Design Ethical AI Rewards and Policies | 3h | Reinforcement learning لتصميم reward functions، الجوانب الأخلاقية والـ compliance |

### 4.3 Learn English: Beginning Grammar (UC Irvine، 3 كورسات)
- **Course 1: Word Forms and Simple Present Tense:** Word Forms، BE Verb، Nouns & Articles (خلصتهم)، بعدين Go/Do/Have، Simple Present Verbs، Possessives، Negative BE، There Is/Are، Simple Present Negative، Yes/No Questions BE، Is There/Are There، Yes/No Questions Simple Present. فيه 12 Quiz و4 Graded Assignments.
- **Course 2: Questions, Present Progressive and Future (33 عنصر، 4 modules):** Information Questions (BE وSimple Present)، Count/Non-Count Nouns وHow Many/How Much، Present Progressive (وnegative وquestions)، Present Progressive vs Simple Present، BE Going To، Present Progressive as Future، Can/Can't.
- **Course 3: Simple Past Tense:** Simple Past BE، Regular Verbs، Irregular Verbs، وGraded Assignment نهائي.

## 5. الجدول اليومي (90 يوم)

المحاضرات الأسبوعية في أوقاتها الفعلية: الأحد (Economics 9:00، Distributed Systems 11:00)، الاثنين (Machine Learning 11:00، Knowledge Based System 1:40)، الثلاثاء (Computational Intelligence 9:00، Operating System II 1:40). وبتوقف في 31 يناير.

| التاريخ | اليوم | Assignment | Tech | English |
|---|---|---|---|---|
| 01/12 | الثلاثاء | Machine Learning | LangChain/LangGraph: M1-T1: خلّص Models & init_chat_model + الـ evidence (type(e) و __mro__ و git log) | Learn English: Beginning Grammar. Course 1: Go, Do & Have + Quiz 4 |
| 02/12 | الأربعاء | Knowledge Based System | System Design: Sharding: Key + Celebrity + Resharding + Joins + تمرين (20 tenants من %4 إلى %5: كم تنقل؟) | Learn English: Beginning Grammar. Course 1: Simple Present Verbs + Quiz 5 |
| 03/12 | الخميس | Operating System II | Stanford CS329Z: Intro: Agentic Systems (كمّل المراجعة) | Learn English: Beginning Grammar. Course 1: Possessives + Quiz 6 |
| 04/12 | الجمعة | - | IBM RAG & Agentic AI: C1 M1: Foundations of GenAI & Prompt Engineering (3h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 05/12 | السبت | Fund. of Economics | LangChain/LangGraph: M1-T3: Model Parameters + Assignment Tasks 1 و2 (Predict then run / max_tokens) | Learn English: Beginning Grammar. Course 1: Simple Present Graded Assignment + Negative BE + Quiz 7 |
| 06/12 | الأحد | Computational Intelligence | Stanford CS329Z: LLMs for Builders (كمّل المراجعة) | Learn English: Beginning Grammar. Course 1: There Is & There Are + Quiz 8 |
| 07/12 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C1 M1: Foundations of GenAI & Prompt Engineering (1h) + C1 M2: Intro to LangChain in GenAI Apps (0.5h) | Learn English: Beginning Grammar. Course 1: Simple Present Negative + Quiz 9 |
| 08/12 | الثلاثاء | Machine Learning | LangChain/LangGraph: Assignment Tasks 3 و4 (timeout/retries و get_model(task)) + class Conversation | Learn English: Beginning Grammar. Course 1: Simple Present Negative Graded Assignment + Yes/No Questions BE + Quiz 10 |
| 09/12 | الأربعاء | Knowledge Based System | System Design: Cache + تمرين: Redis ولا Supabase لتخزين conversation history؟ | Learn English: Beginning Grammar. Course 1: Is There? & Are There? + Quiz 11 |
| 10/12 | الخميس | Operating System II | Stanford CS329Z: RAG | Learn English: Beginning Grammar. Course 1: Yes/No Questions Simple Present + Quiz 12 + Graded Assignment (يخلّص Course 1) |
| 11/12 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C1 M2: Intro to LangChain in GenAI Apps (2.5h) + C1 M3: Build a GenAI App with LangChain (0.5h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 12/12 | السبت | Fund. of Economics | LangChain/LangGraph: مراجعات: Q10 context growth و Q12 و global state + M1 Final Assessment | Learn English: Beginning Grammar. Course 2: Meet Your Teachers + Question Words + Practice |
| 13/12 | الأحد | Computational Intelligence | Stanford CS329Z: Tool Use & Function Calling | Learn English: Beginning Grammar. Course 2: Information Questions BE + Practice |
| 14/12 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C1 M3: Build a GenAI App with LangChain (1.5h) | Learn English: Beginning Grammar. Course 2: Information Questions Simple Present + Practice + Graded Assignment |
| 15/12 | الثلاثاء | Machine Learning | LangChain/LangGraph: Prompt Templates + Output Parsers & Structured Output | Learn English: Beginning Grammar. Course 2 M2: Count/Non-Count Nouns + How Many & How Much |
| 16/12 | الأربعاء | Knowledge Based System | System Design: CDN + Multi Data Centers | Learn English: Beginning Grammar. Course 2 M2: Present Progressive + Negative + Graded Assignment |
| 17/12 | الخميس | Operating System II | Stanford CS329Z: Frameworks & Orchestration | Learn English: Beginning Grammar. Course 2 M3: Present Progressive Yes/No + Information Questions |
| 18/12 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C1 M3: Build a GenAI App with LangChain (1h) + C2 M1: Introduction to RAG (2h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 19/12 | السبت | Fund. of Economics | LangChain/LangGraph: LCEL + Runnables | Learn English: Beginning Grammar. Course 2 M3: Present Progressive vs Simple Present + Graded Assignment |
| 20/12 | الأحد | Computational Intelligence | Stanford CS329Z: Agent Design Patterns | Learn English: Beginning Grammar. Course 2 M4: BE Going To + Present Progressive as Future |
| 21/12 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C2 M1: Introduction to RAG (0.5h) + C2 M2: Build Apps with RAG (1h) | Learn English: Beginning Grammar. Course 2 M4: Can & Can't + Graded Assignment (يخلّص Course 2) |
| 22/12 | الثلاثاء | Machine Learning | LangChain/LangGraph: Streaming + Async + Batch | Learn English: Beginning Grammar. Course 3: Simple Past BE + Practice |
| 23/12 | الأربعاء | Knowledge Based System | System Design: Logging, Metrics & Automation + Latency numbers وPower of 2 + Interview Framework (4 steps) | Learn English: Beginning Grammar. Course 3: Simple Past Regular Verbs + Practice |
| 24/12 | الخميس | Operating System II | Stanford CS329Z: Agent Memory | Learn English: Beginning Grammar. Course 3: Simple Past Irregular Verbs + Practice |
| 25/12 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C2 M2: Build Apps with RAG (1h) + C2 M3: Build RAG Apps with LlamaIndex (2h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 26/12 | السبت | Fund. of Economics | LangChain/LangGraph: Tools & Tool Calling | Learn English: Beginning Grammar. Course 3: Graded Assignment: Regular & Irregular (يخلّص الـ Specialization) |
| 27/12 | الأحد | Computational Intelligence | Stanford CS329Z: Multi-Agent Systems | Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple |
| 28/12 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C2 M3: Build RAG Apps with LlamaIndex (0.5h) + C3 M1: Intro to Vector Databases & Chroma DB (1h) | Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 29/12 | الثلاثاء | Machine Learning | LangChain/LangGraph: Agents + Agent Middleware | Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice |
| 30/12 | الأربعاء | Knowledge Based System | System Design: Design: Rate Limiter | Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech |
| 31/12 | الخميس | Operating System II | Stanford CS329Z: Optimization | Tricky English Grammar (UC Irvine). تركيز النهارده: Gerund vs Infinitive |
| 01/01 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C3 M1: Intro to Vector Databases & Chroma DB (3h) | Checkpoint 1 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع |
| 02/01 | السبت | Fund. of Economics | LangChain/LangGraph: Document Loaders + Text Splitters & Chunking | Tricky English Grammar (UC Irvine). تركيز النهارده: Connectors (although / however / because) |
| 03/01 | الأحد | Computational Intelligence | Stanford CS329Z: Data for Agentic Systems | Tricky English Grammar (UC Irvine). تركيز النهارده: Indirect Questions |
| 04/01 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C3 M1: Intro to Vector Databases & Chroma DB (0.5h) + C3 M2: Vector DBs for Recommendation Systems & RAG (1h) | Tricky English Grammar (UC Irvine). تركيز النهارده: Articles & Prepositions |
| 05/01 | الثلاثاء | Machine Learning | LangChain/LangGraph: Embeddings & Vector Stores + Semantic Search | Tricky English Grammar (UC Irvine). تركيز النهارده: Present Perfect vs Past Simple |
| 06/01 | الأربعاء | Knowledge Based System | System Design: Design: Consistent Hashing | Tricky English Grammar (UC Irvine). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 07/01 | الخميس | Operating System II | Stanford CS329Z: Data Selection & Quality | Tricky English Grammar (UC Irvine). تركيز النهارده: Passive Voice |
| 08/01 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (3h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 09/01 | السبت | Fund. of Economics | LangChain/LangGraph: RAG & Advanced RAG (mini RAG على داتا بتاعتك) | Tricky English Grammar (UC Irvine). تركيز النهارده: Reported Speech |
| 10/01 | الأحد | Computational Intelligence | Stanford CS329Z: Evaluation Fundamentals | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive |
| 11/01 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C3 M2: Vector DBs for Recommendation Systems & RAG (0.5h) + C4 M1: Advanced Retrievers for RAG (1h) | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because) |
| 12/01 | الثلاثاء | Machine Learning | LangChain/LangGraph: Conversational Apps & Memory + SQL & API integrations | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions |
| 13/01 | الأربعاء | Knowledge Based System | System Design: Design: Key-Value Store | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions |
| 14/01 | الخميس | Operating System II | Stanford CS329Z: LLM-as-Judge | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple |
| 15/01 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C4 M1: Advanced Retrievers for RAG (3h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 16/01 | السبت | Fund. of Economics | LangChain/LangGraph: Multi-step workflows + Error handling & Retries + Evaluation & Observability | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 17/01 | الأحد | Computational Intelligence | Stanford CS329Z: Agent Safety & Guardrails | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice |
| 18/01 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: C4 M2: Build a Comprehensive RAG Application (1.5h) | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech |
| 19/01 | الثلاثاء | Machine Learning | LangChain/LangGraph: Security & Guardrails + Deployment & Projects (مشروع صغير يلم Phase 1) | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive |
| 20/01 | الأربعاء | Knowledge Based System | System Design: Design: Unique ID Generator + URL Shortener | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Connectors (although / however / because) |
| 21/01 | الخميس | Operating System II | Stanford CS329Z: Coding Agents | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Indirect Questions |
| 22/01 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C4 M2: Build a Comprehensive RAG Application (2.5h) + C5 M1: Foundations of Multimodal AI (0.5h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 23/01 | السبت | Fund. of Economics | LangChain/LangGraph: LangGraph: Why LangGraph + Graph Architecture + State و Nodes و Edges | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Articles & Prepositions |
| 24/01 | الأحد | Computational Intelligence | Stanford CS329Z: Personal Agents | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Present Perfect vs Past Simple |
| 25/01 | الاثنين | Distributed Systems | IBM RAG & Agentic AI: تكملة: C5 M1: Foundations of Multimodal AI (1.5h) | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 26/01 | الثلاثاء | Machine Learning | LangChain/LangGraph: StateGraph & Compilation + Conditional Edges & Routing | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Passive Voice |
| 27/01 | الأربعاء | Knowledge Based System | System Design: Design: Web Crawler | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Reported Speech |
| 28/01 | الخميس | Operating System II | Agentic AI Security: Architect Reusable AI Agent Systems (1/2): تقييم الـ architectures | English Lower Intermediate B1.1 (Federico II). تركيز النهارده: Gerund vs Infinitive |
| 29/01 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C5 M1: Foundations of Multimodal AI (1h) + C5 M2: Integrating Visual & Video Modalities (2h) | Checkpoint 2 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع |
| 30/01 | السبت | Fund. of Economics | LangChain/LangGraph: Cycles & Loops + Reducers | English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because) |
| 31/01 | الأحد | Computational Intelligence | Agentic AI Security: Architect Reusable AI Agent Systems (2/2): API contracts للمكونات الأساسية | English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions |
| 01/02 | الاثنين | - | IBM RAG & Agentic AI: تكملة: C5 M2: Integrating Visual & Video Modalities (0.5h) + C5 M3: Advanced Multimodal Applications (1h) | English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions |
| 02/02 | الثلاثاء | - | LangChain/LangGraph: Persistence & Checkpointing + Thread Management | English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple |
| 03/02 | الأربعاء | - | System Design: Design: Notification System | English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 04/02 | الخميس | - | Agentic AI Security: Optimize Agentic AI: Algorithms (1/2): تشخيص الـ performance bottlenecks | English Intermediate B1.2 (Federico II). تركيز النهارده: Passive Voice |
| 05/02 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C5 M3: Advanced Multimodal Applications (1.5h) + C6 M1: Foundations of Tool Calling & Chaining (1.5h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 06/02 | السبت | - | LangChain/LangGraph: Human-in-the-Loop | English Intermediate B1.2 (Federico II). تركيز النهارده: Reported Speech |
| 07/02 | الأحد | - | Agentic AI Security: Optimize Agentic AI: Algorithms (2/2): computational complexity وتحسين الخوارزميات | English Intermediate B1.2 (Federico II). تركيز النهارده: Gerund vs Infinitive |
| 08/02 | الاثنين | - | IBM RAG & Agentic AI: تكملة: C6 M1: Foundations of Tool Calling & Chaining (1.5h) | English Intermediate B1.2 (Federico II). تركيز النهارده: Connectors (although / however / because) |
| 09/02 | الثلاثاء | - | LangChain/LangGraph: Streaming & Async + Tools & Agent Workflows | English Intermediate B1.2 (Federico II). تركيز النهارده: Indirect Questions |
| 10/02 | الأربعاء | - | System Design: Design: News Feed | English Intermediate B1.2 (Federico II). تركيز النهارده: Articles & Prepositions |
| 11/02 | الخميس | - | Agentic AI Security: Hybrid AI Search Workflows (1/2): دمج GenAI مع automation وmodularity | English Intermediate B1.2 (Federico II). تركيز النهارده: Present Perfect vs Past Simple |
| 12/02 | الجمعة | - | IBM RAG & Agentic AI: C6 M2: LCEL & Manual Tool Calling (3h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 13/02 | السبت | - | LangChain/LangGraph: Multi-Agent Architectures + Supervisor & Sub-Agents | English Intermediate B1.2 (Federico II). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 14/02 | الأحد | - | Agentic AI Security: Hybrid AI Search Workflows (2/2): CI/CD وunit tests وتقييم الـ workflow | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice |
| 15/02 | الاثنين | - | IBM RAG & Agentic AI: تكملة: C6 M2: LCEL & Manual Tool Calling (1.5h) | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech |
| 16/02 | الثلاثاء | - | LangChain/LangGraph: Planning & Reflection | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive |
| 17/02 | الأربعاء | - | System Design: Design: Chat System + Search Autocomplete | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Connectors (although / however / because) |
| 18/02 | الخميس | - | Agentic AI Security: Engineer & Explain AI Model Decisions (1/3): feature engineering (pandas وscikit-learn) | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Indirect Questions |
| 19/02 | الجمعة | - | IBM RAG & Agentic AI: C6 M3: Built-in Agents in LangChain (3h) | Speaking مع Claude + مراجعة Mistake Notebook + Quiz أسبوعي |
| 20/02 | السبت | - | LangChain/LangGraph: Error Handling & Recovery + Long-Term Memory | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Articles & Prepositions |
| 21/02 | الأحد | - | Agentic AI Security: Engineer & Explain AI Model Decisions (2/3): explainability لقرارات الموديل | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Present Perfect vs Past Simple |
| 22/02 | الاثنين | - | IBM RAG & Agentic AI: تكملة: C6 M3: Built-in Agents in LangChain (0.5h) + C7: Agentic AI with LangChain & LangGraph (بداية) (1h) | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Second Conditional (If I had…, I would…) |
| 23/02 | الثلاثاء | - | LangChain/LangGraph: Testing & Observability | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Passive Voice |
| 24/02 | الأربعاء | - | System Design: Design: YouTube + Google Drive | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Reported Speech |
| 25/02 | الخميس | - | Agentic AI Security: Engineer & Explain AI Model Decisions (3/3): اكتشاف العيوب وتقرير للـ stakeholders | English for Common Interactions in the Workplace: Basic (PUC Chile). تركيز النهارده: Gerund vs Infinitive |
| 26/02 | الجمعة | - | IBM RAG & Agentic AI: تكملة: C7: Agentic AI with LangChain & LangGraph (بداية) (3h) | Checkpoint 3 مع Claude: اختبار قواعد + بناء جمل + قراءة + dictation للسمع |
| 27/02 | السبت | - | LangChain/LangGraph: Deployment & Production + Advanced Project | English for Career Development (UPenn). تركيز النهارده: Connectors (although / however / because) |
| 28/02 | الأحد | - | Agentic AI Security: Optimize AI: Build Reusable Model Pipelines (كورس كامل 2h) | English for Career Development (UPenn). تركيز النهارده: Indirect Questions |