# سكربت الـWorker الحيّ — ٢٢ ديسمبر ٢٠٢٦

`index.js` هو نفس السكربت المنشور على Cloudflare Worker `thanaweya` (نسخة ١٥١٦) بتاريخ ٢٢ ديسمبر ٢٠٢٦، مسحوب من الـAPI كما هو.

- مش مضغوط: أسماء الدوال والتعليقات موجودة، فالكود مقروء وقابل للتعديل.
- بيخدم كل مسارات `/api/*`، وصفحات `/admin` و`/privacy`، وملفات `/r/<code>` و`/join.js` (لينك دعوة غرف المذاكرة)، وبيسلّم باقي الملفات من `env.ASSETS`.
- الـbindings المطلوبة: `ASSETS` (static assets)، `DB` (D1)، `STUDY_ROOM_HUB` (Durable Object، كلاس `StudyRoomHub`، migration tag `study-room-hub-v1`)، `WA_BOT` (service binding لـ`thanaweya-wa`)، متغيّر `GOOGLE_CLIENT_ID`، وباقي الأسرار (Gemini / Resend / VAPID / Telegram / TURN / WhatsApp).

نسخة الملفات الثابتة اللي بيسلّمها الـWorker موجودة في `../dist-live/`.
