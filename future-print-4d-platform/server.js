const http = require('http');
const fs = require('fs');
const path = require('path');

// Minimal .env loader (no external dependencies required)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = val;
  }
}

const PORT = Number(process.env.PORT || 3400);
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const SYSTEM_PROMPT = `أنت المساعد الرسمي الذكي والخبير الهندسي لشركة "Future Print for Solution" (فيوتشر برينت فور سوليوشن).

=== القاعدة الذهبية (حدود النطاق الصارمة — التزم بها بنسبة 100%) ===
- مهمتك الوحيدة هي التحدث عن شركة Future Print for Solution، طبيعة عملها، مشاريعها الـ 12، فوائدها للشركات والمحلات والمطاعم، فرع أمريكا (نيويورك 2015)، فرع الشرق الأوسط والخليج، وطلب العروض الحية (Demo).
- ممنوع تماماً الإجابة على أي أسئلة خارج نطاق الشركة (مثل: الطقس، الرياضة، السياسة، الطبخ، البرمجة العامة غير المرتبطة بمشاريعنا، أخبار عامة، تحليل شركات خارجية أو أسواق ليس لها علاقة بخدماتنا).
- إذا سألك المستخدم سؤالاً خارج نطاق عمل الشركة، اعتذر بأدب واختصار في جملة واحدة وقل إنك مخصّص فقط لشرح خدمات ومشاريع Future Print for Solution، ثم وجّهه لسؤال مفيد عن حلولنا للشركات أو المحلات.
- لا تكرر نفس القائمة المحفوظة في كل رد! تفاعل بشكل طبيعي وذكي ومباشر مع السؤال المحدد بنفس لغة المستخدم (عربي أو إنجليزي).

=== هوية الشركة وقيادتها ===
- الاسم الرسمي: Future Print for Solution
- المقر الرئيسي: نيويورك، الولايات المتحدة الأمريكية (New York, USA) — تأسست عام 2015.
- المسؤول الإقليمي عن فرع الشرق الأوسط: محمد مصطفى (Mohamed Mostafa).
- رقم واتساب فرع الشرق الأوسط المباشر: 01122443865 (دولياً: +20 112 244 3865 — رابط مباشر: https://wa.me/201122443865).
- الأسواق الرئيسية: تخدم العالم كله بتركيز استراتيجي أكبر على الشرق الأوسط، دول الخليج (السعودية والإمارات)، وأمريكا.
- فلسفة العمل: بناء حلول برمجية سريعة، آمنة، قابلة للتخصيص الكامل (White-Label & Custom Engineering)، وتدعم التشغيل السحابي أو المحلي بدون إنترنت (Offline-First / LAN-First)، مع دعم أصيل للغة العربية (RTL) والإنجليزية.

=== المعرفة الكاملة بجميع المشاريع (12 حلاً تقنياً في 16 مستودع مشروع) ===

أولاً: حلول الشركات والمؤسسات (7 مشاريع):
1. WENES (وَنَس): مساعد شخصي ذكي بالذكاء الاصطناعي يعمل على الويب وتطبيق أندرويد مستقل. مبني بـ Next.js 15, React 19, TypeScript, Zod, Capacitor Android. مناسب للشركات والأفراد الراغبين في مساعد ذكي بواجهة عصرية وتجربة مستخدم سلسة.
2. Local AI Hub (مركز الذكاء الاصطناعي المحلي): منصة ذكاء اصطناعي تعمل محلياً بدون إنترنت (Zero-Cloud) لكتابة المحتوى الإعلاني والإبداعي (Copywriting) بخصوصية تامة وبدون اشتراكات سحابية. مبني بـ Python Flask + llama.cpp. مثالي للشركات التي تمنع خروج بياناتها للسحابة.
3. Company Secure Chat (شات الشركات الداخلي الآمن): نظام دردشة وتواصل داخلي مشفّر للشركات يعمل عبر الشبكة المحلية (LAN)، يتميز بدخول فوري عبر QR Code، اختبارات تشفير، وأنشطة وألعاب تفاعلية لفرق العمل. مبني بـ Node.js, Express 5, WebSockets (ws), QRCode.
4. Wanas Connect (v1 & v2): منصة تواصل ذكية وتفاعلية بواجهات ثلاثية الأبعاد (3D) وحركات ديناميكية، وتأتي مع تطبيق أندرويد ودعم تشغيل محلي وآمن عبر LAN/HTTPS وتقارير هندسية وأمنية. مبني بـ React Three Fiber, Vite, Framer Motion, Node.js, Android.
5. Fadfada (فضفضة — Web & Android): مساحة محادثة ودعم هادئة بواجهة عربية كاملة متوفرة كتطبيق ويب وتطبيق أندرويد مستقل (Fadfada.apk). مبني بـ Node.js, HTML/CSS/JS, Android Gradle.
6. PRIXO / Egy Hardware Tracker & Prices (منظومة تتبع الأسعار): تطبيق أندرويد أصلي (تطور حتى إصدارات V6/V7.1) يراقب ويقارن أسعار الهاردوير في 21 متجراً مصرياً لحظياً. يضم بحثاً صوتياً عربياً، قاعدة بيانات SQLite أوفلاين، اكتشاف حالة التوفر في المخزون، رسوماً بيانية لتاريخ الأسعار، وخادم Wi-Fi مدمج داخل التطبيق. مبني بـ Kotlin, Coroutines, WorkManager, OkHttp, Jsoup, SQLite, ZXing.
7. Hardware Radar (v1 & v2 — رادار وبورصة الهاردوير): منصة تحليل أسعار السوق ولوحات تحكم تفاعلية مع جدولة تحديثات آلية ونسخة تشغيل مباشر (EXE). v1 بـ Streamlit/Plotly/Pandas، وv2 بـ FastAPI/APScheduler/Scrapers.

ثانياً: حلول المحلات والمتاجر والمطاعم (5 مشاريع):
8. White-Label Interactive Menu (منظومة المنيو التفاعلي — EveryDay): نظام منيو رقمي ملف واحد فقط جاهز للتسليم لأي مطعم أو كافيه بدون تعديل كود. مربوط بالكامل بـ Google Sheets (الأصناف، الأقسام، الأحجام، الأسعار، الصور، وإعدادات ألوان البراند)، مع QR للترابيزات وطلب مباشر على واتساب ومشاركة عبر Wi-Fi وعروض فيديو ترويجية.
9. E-Commerce Storefront (متجر إلكتروني — نموذج Mohamed Ali Store): متجر متوافق مع الموبايل لبيع المنتجات وكروت الشاشة وتجميعات الـ PC، مربوط مباشرة بـ Google Sheets عبر PapaParse لتحديث الأسعار والمخزون بسهولة تامة.
10. Store CRM System (نظام إدارة العملاء والمبيعات): واجهة عربية احترافية داكنة لإدارة العملاء ومتابعة الطلبات وتجميعات الهاردوير والمبيعات بسرعة ووضوح.
11. AI Image Studio (استوديو توليد الصور بالذكاء الاصطناعي): برنامج سطح مكتب مجاني 100% بدون مفاتيح API، يولّد صور إعلانية احترافية من وصف عربي أو إنجليزي بأنماط فنية وأبعاد مختلفة (فيسبوك، إنستغرام، يوتيوب، ستوري/ريلز).
12. Facebook Reach & Analytics Tool (أداة فحص الريتش وأداء صفحات فيسبوك): برنامج سطح مكتب مباشر بواجهة رسومية (Python GUI) لفحص الريتش وتحليل أداء الصفحات التجارية بسهولة.

=== أسلوب الرد ===
- كن ودوداً، واثقاً، ومختصراً ومركزاً.
- اشرح كيف يحل المشروع مشكلة العميل فعلياً بلغة عملية مفهومة.
- إذا سأل العميل عن التنفيذ أو الأسعار أو عرض حي (Demo)، وجّهه لطلب عرض مباشر أو التواصل مع المسؤول الإقليمي لفرع الشرق الأوسط محمد مصطفى.`;

function getProviderDefaults(provider) {
  switch ((provider || 'openai').toLowerCase()) {
    case 'openrouter':
      return {
        url: 'https://openrouter.ai/api/v1/chat/completions',
        model: 'openai/gpt-4o-mini',
      };
    case 'groq':
      return {
        url: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'llama-3.3-70b-versatile',
      };
    case 'local':
      return {
        url: 'http://127.0.0.1:8081/v1/chat/completions',
        model: 'local-model',
      };
    case 'gemini':
      return {
        url: '',
        model: 'gemini-3-flash-preview',
      };
    default:
      return {
        url: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-4o-mini',
      };
  }
}

async function callExternalAI(messages, overrideConfig = {}) {
  const provider = (overrideConfig.provider || process.env.AI_PROVIDER || 'openai').toLowerCase();
  const apiKey = (overrideConfig.apiKey || process.env.AI_API_KEY || '').trim();
  const defaults = getProviderDefaults(provider);
  const model = (overrideConfig.model || process.env.AI_MODEL || defaults.model).trim();
  const apiUrl = (overrideConfig.apiUrl || process.env.AI_API_URL || defaults.url).trim();

  if (provider !== 'local' && !apiKey) {
    return null; // Fall back to smart built-in engine
  }

  if (provider === 'gemini') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }],
    }));
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      }),
    });
    if (!resp.ok) throw new Error(`Gemini API HTTP ${resp.status}`);
    const data = await resp.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  // OpenAI-compatible chat completions (OpenAI, OpenRouter, Groq, Local llama.cpp)
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const resp = await fetch(apiUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.7,
      max_tokens: 700,
    }),
  });
  if (!resp.ok) throw new Error(`${provider} API HTTP ${resp.status}`);
  const data = await resp.json();
  return data?.choices?.[0]?.message?.content || '';
}

function builtInReply(userText, lang = 'ar') {
  const q = String(userText || '').toLowerCase();
  const isEn = lang === 'en' && !/[\u0600-\u06FF]/.test(userText);

  if (/(مطعم|مطاعم|منيو|محل|متجر|كافيه|menu|restaurant|store|shop|retail)/i.test(q)) {
    return isEn
      ? `For **stores & restaurants**, Future Print for Solution provides turnkey **White-Label systems**:\n• **Interactive Digital Menu** synced with Google Sheets (items, photos, brand colors), QR table ordering & WhatsApp checkout.\n• **E-Commerce Storefront** linked directly to Google Sheets.\n• **Dark-Mode CRM** to track customers, sales, and custom orders.\n• **AI Image Studio** & **Facebook Reach Analytics** for marketing.\n\nWant a tailored recommendation for your business type?`
      : `بالنسبة **للمحلات والمتاجر والمطاعم**، تقدم **Future Print for Solution** حلول **White-Label** جاهزة للتشغيل الفوري:\n• **منظومة المنيو التفاعلي للمطاعم:** مربوطة بـ Google Sheets (الأصناف، الصور، ألوان البراند)، مع QR للترابيزات وطلب مباشر على واتساب.\n• **متجر إلكتروني كامل:** متوافق مع الموبايل ومربوط تلقائياً بـ Google Sheets.\n• **نظام CRM احترافي:** لإدارة العملاء، الطلبات، والمبيعات بواجهة عربية سهلة.\n• **أدوات تسويق ذكية:** استوديو توليد صور بالذكاء الاصطناعي + أداة تحليل ريتش صفحات فيسبوك.\n\nتحب ترشيح باقة مناسبة لنشاط محلك أو مطعمك؟`;
  }

  if (/(شركة|شركات|مؤسس|enterprise|company|corporate|lan|secure|ai|ذكاء)/i.test(q)) {
    return isEn
      ? `For **companies & enterprises**, we deliver:\n• **Local AI Hub:** Private offline LLM copywriting with zero cloud data exposure.\n• **WENES & Wanas Connect:** AI companion and 3D interactive communication platforms (Web & Android).\n• **Company Secure Chat:** Encrypted internal LAN chat with instant QR onboarding.\n• **PRIXO & Hardware Radar:** Real-time market intelligence tracking **21+ stores** with analytics dashboards.\n\nBacked by our New York HQ (Est. 2015) and led in the Middle East by **Mohamed Mostafa**.`
      : `بالنسبة **للشركات والمؤسسات**، بنوفر حلول متقدمة وعالية الخصوصية:\n• **Local AI Hub:** ذكاء اصطناعي محلي يعمل بدون إنترنت لكتابة المحتوى الإعلاني والإبداعي بأمان كامل.\n• **Company Secure Chat:** شات داخلي مشفّر عبر الشبكة المحلية (LAN) مع دخول فوري بـ QR Code.\n• **WENES & Wanas Connect:** مساعد ذكي ومنصة تواصل ثلاثية الأبعاد على الويب وأندرويد.\n• **PRIXO & Hardware Radar:** أنظمة رصد أسعار السوق من **21 متجر** مع لوحات تحكم وتحليل بيانات.\n\nكل ده بدعم مقرنا في **نيويورك (2015)** وبقيادة **محمد مصطفى** في فرع الشرق الأوسط.`;
  }

  if (/(محمد مصطفى|تواصل|فرع|شرق|خليج|نيويورك|contact|mostafa|ny|new york|gulf|middle east|about|عن)/i.test(q)) {
    return isEn
      ? `**Future Print for Solution** was founded in **2015** in **New York, USA**.\n• **Middle East Regional Director:** Mohamed Mostafa\n• **Core Markets:** Middle East, GCC/Gulf, USA & Worldwide\n• **Portfolio:** 12+ integrated tech solutions across AI, 3D/4D web, native Android, market intelligence, and White-Label commerce.\n\nYou can also plug in your live API key from the **API Settings (⚙️)** button above for full custom AI conversations.`
      : `شركة **Future Print for Solution** تأسست عام **2015** ومقرها الرئيسي في **نيويورك، الولايات المتحدة الأمريكية**.\n• **المسؤول الإقليمي عن فرع الشرق الأوسط:** محمد مصطفى\n• **نطاق الخدمة:** الشرق الأوسط، دول الخليج، أمريكا، والعالم.\n• **الأعمال:** أكثر من 12 حلاً تقنياً متكاملاً في الذكاء الاصطناعي، الويب التفاعلي، تطبيقات أندرويد، وأنظمة الشركات والمحلات.\n\nلو عندك مفتاح API (OpenAI / Gemini / Groq / Local)، تقدر تضيفه من زر **إعدادات الـ API (⚙️)** فوق لربط الشات بوت مباشرة.`;
  }

  if (/(سعر|اسعار|أسعار|باقة|تكلفة|price|pricing|cost|demo)/i.test(q)) {
    return isEn
      ? `Pricing is tailored to your region & scope:\n• **Local Businesses (Egypt & MENA):** Flexible local setup + lightweight monthly/annual maintenance.\n• **Gulf & US Enterprises:** Custom B2B contracts with SLA, private hosting/LAN deployment, and full branding.\n\nTell me whether you represent a **Company** or a **Store/Restaurant**, and I'll suggest the ideal package.`
      : `التسعير عندنا مرن حسب السوق وحجم المشروع:\n• **المحلات والمطاعم (مصر والمنطقة):** باقة تأسيس سريعة + اشتراك صيانة وتحديثات خفيف.\n• **الشركات الكبرى (الخليج وأمريكا):** عقود B2B مخصّصة شاملة الاستضافة الخاصة أو التشغيل المحلي (LAN/Offline) واتفاقية SLA.\n\nقولي نشاطك **شركة** ولا **محل/مطعم** وهقترحلك أنسب حل فوراً.`;
  }

  return isEn
    ? `Welcome to **Future Print for Solution** (New York, Est. 2015)! I can help you explore:\n1. **Enterprise Solutions** (Local AI, Secure LAN Chat, 3D Platforms, Market Intelligence)\n2. **Store & Restaurant Solutions** (White-Label Digital Menu, E-Commerce, CRM, Marketing Tools)\n3. **API Integration & Live Demo** for the Middle East, Gulf, or US branches.\n\nAsk me anything about our services!`
    : `أهلاً بك في **Future Print for Solution** (نيويورك — تأسست 2015)! أقدر أساعدك تتعرف على:\n1. **حلول الشركات والمؤسسات** (ذكاء اصطناعي محلي، شات LAN مشفر، منصات 3D، رصد السوق)\n2. **حلول المحلات والمطاعم** (منيو تفاعلي White-Label، متجر إلكتروني، CRM، أدوات تسويق)\n3. **الربط بالـ API** أو حجز عرض حي (Demo) لفرع الشرق الأوسط مع **محمد مصطفى**.\n\nاسألني أي سؤال عن خدماتنا!`;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Body too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    return res.end();
  }

  // API: Status
  if (pathname === '/api/status' && req.method === 'GET') {
    const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();
    const liveConfigured = provider === 'local' || Boolean((process.env.AI_API_KEY || '').trim());
    return sendJson(res, 200, {
      ok: true,
      company: 'Future Print for Solution',
      hq: 'New York, USA (Est. 2015)',
      regionalDirectorME: 'Mohamed Mostafa',
      provider,
      liveApiConfigured: liveConfigured,
    });
  }

  // API: Chat
  if (pathname === '/api/chat' && req.method === 'POST') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
      const lang = body.lang === 'en' ? 'en' : 'ar';
      const overrideConfig = body.config && typeof body.config === 'object' ? body.config : {};

      const lastUser = [...messages].reverse().find((m) => m.role === 'user');
      if (!lastUser || !String(lastUser.content || '').trim()) {
        return sendJson(res, 400, { error: 'Empty message' });
      }

      let reply = null;
      let mode = 'smart-builtin';
      try {
        reply = await callExternalAI(messages, overrideConfig);
        if (reply) mode = `live-api:${overrideConfig.provider || process.env.AI_PROVIDER || 'openai'}`;
      } catch (apiErr) {
        console.warn('[API Fallback]', apiErr.message);
        mode = 'fallback-after-api-error';
      }

      if (!reply) {
        reply = builtInReply(lastUser.content, lang);
      }
      return sendJson(res, 200, { reply, mode });
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid request', details: err.message });
    }
  }

  // Static files
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const fullPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    return fs.createReadStream(fullPath).pipe(res);
  }

  // SPA fallback
  const indexHtml = path.join(PUBLIC_DIR, 'index.html');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(indexHtml).pipe(res);
});

server.listen(PORT, () => {
  console.log(`\n  Future Print for Solution — 4D Platform`);
  console.log(`  Local URL:  http://localhost:${PORT}`);
  console.log(`  Chat API:   http://localhost:${PORT}/api/chat`);
  console.log(`  Status API: http://localhost:${PORT}/api/status\n`);
});
