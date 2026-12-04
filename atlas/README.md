# Atlas — Study Command Center

مركز تحكم واحد لكل اللي بتذاكره: الجامعة، Stanford CS329Z، System Design، كورسات IBM، LangChain/LangGraph، وتخصص قواعد اللغة الإنجليزية للمبتدئين.
فيه **Voice Agent Realtime** (OpenAI) بيجهّزلك يومك الصبح وبيضيف ويشيل ويعدّل في الـ Calendar بصوتك، و**Calendar ديناميك** بيفتح على الشهر الحالي لوحده.

## تشغيل المشروع (5 دقايق)

1. نزّل Node.js (نسخة 18.18 أو أحدث): https://nodejs.org
2. فك الضغط وافتح الـ Terminal جوه فولدر `atlas`:
   ```bash
   npm install
   cp .env.example .env.local      # على Windows: copy .env.example .env.local
   ```
3. افتح `.env.local` وحط الـ API key بتاعك:
   ```
   OPENAI_API_KEY=sk-...
   ```
   (من https://platform.openai.com/api-keys — لازم يكون عندك رصيد في الحساب)
4. شغّل:
   ```bash
   npm run dev
   ```
5. افتح http://localhost:3000 ← دوس **Ask Atlas** أو كارت **Morning briefing** ← اسمح للميكروفون ← اتكلم.

> الميكروفون بيشتغل على `localhost` أو `https` بس.

## تقول إيه للـ Voice Agent؟

- "Give me my morning briefing" / "جهزلي خطة النهارده"
- "Add a 90 minute System Design block tomorrow at 8 pm"
- "Move my Sharding session to Friday at 9"
- "Remove the study block on Thursday"
- "What do I have on the calendar this week?"
- "Mark Load Balancer as done"

الـ Agent بيشوف تقدمك ومحاضراتك والـ Deadlines قبل ما يرد، ومش بيألف أرقام. ولما تضيف حاجة بصوتك بتظهر في الـ Calendar فورًا.

## الداتابيز

- **افتراضي:** ملف محلي `.data/db.json` (بيشتغل من غير أي إعداد).
- **Supabase (اختياري):** شغّل `supabase/schema.sql` في SQL Editor، وحط `SUPABASE_URL` و `SUPABASE_SERVICE_KEY` في `.env.local` وأعد التشغيل. الـ App بيتحول لـ Supabase تلقائيًا.

## الملفات المهمة

| ملف | بيعمل إيه |
|---|---|
| `src/lib/data.ts` | المنهج والـ Tasks وجدول المحاضرات وتاريخ الترم (`TERM`) — عدّل هنا لما الترم يتغير |
| `src/lib/agent.ts` | تعليمات الـ Agent وتعريف الـ Tools (add / remove / update event…) |
| `src/app/api/realtime/session/route.ts` | بيطلّع Ephemeral key من OpenAI (الـ API key الحقيقي مابيروحش للمتصفح) |
| `src/components/useRealtime.ts` | اتصال WebRTC مع OpenAI وتنفيذ الـ Tools |
| `src/components/App.tsx` | الشاشة الرئيسية وتنفيذ الـ Tools على الـ Calendar |
| `src/lib/db.ts` | الداتابيز (ملف أو Supabase) |

لإضافة Tool جديدة: عرّفها في `agent.ts` ← نفّذها في `runTool` جوه `App.tsx`.

## ملاحظات مهمة

- **مفيش Login.** شغّله على جهازك. لو هترفعه على الإنترنت، ضيف Authentication الأول، لأن أي حد يفتح الرابط هيقدر يستخدم الـ API key بتاعك (فلوس).
- نسخة **GitHub Pages** ثابتة: التقدم والأحداث بيتخزنوا في المتصفح الحالي فقط، ومفيش مزامنة بين الأجهزة؛ الـ Voice Agent غير متاح لأن Pages لا يشغّل API routes. التفاصيل في README الرئيسي.
- على **Vercel** الملف المحلي مابيتحفظش، فاستخدم Supabase.
- الموديل الافتراضي `gpt-realtime`. لو OpenAI غيّرت الاسم، غيّره في `OPENAI_REALTIME_MODEL`. الـ Docs: https://platform.openai.com/docs/guides/realtime
- الـ Realtime بيتحاسب بالدقيقة. اضغط **End session** لما تخلص.
- الـ Voice لو رجع error، هيظهر نصه على الشاشة، ابعتهولي وأصلحه.
