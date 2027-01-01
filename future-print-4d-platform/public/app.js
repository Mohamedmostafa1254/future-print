// ==================================================================
// Future Print for Solution — Borderless Editorial Platform
// Interactive Real-Photo Case Studies + Lightbox + Live API Assistant
// ==================================================================

const ENTERPRISE = [
  { id: 'wenes', img: '/assets/editorial_ny_office.jpg', tech: ['Next.js 15', 'React 19', 'TypeScript', 'Zod', 'Capacitor Android'],
    ar: { title: 'وَنَس (WENES)', sub: 'منصة مساعد ذكي متعدد القنوات', badge: 'Enterprise Platform', desc: 'نظام مساعد شخصي متكامل مبني بمعمارية حديثة تدمج بين تطبيق ويب فائق السرعة وتطبيق أندرويد مستقل، مع التحقق الصارم من البيانات (Zod) وتجربة استخدام متناسقة عبر كل الشاشات.', impact: 'يختصر وقت إنجاز المهام اليومية للفرق ويوفر قناة ذكية جاهزة للتخصيص تحت هوية أي شركة.' },
    en: { title: 'WENES', sub: 'Cross-Platform Smart Assistant', badge: 'Enterprise Platform', desc: 'Full-stack personal assistant combining a high-speed Next.js 15 web application with a packaged Android client, strict Zod schema validation, and seamless multi-device UX.', impact: 'Accelerates daily team workflows and deploys as a branded enterprise assistant.' } },
  { id: 'local-ai', img: '/assets/editorial_analytics.jpg', tech: ['Python Flask', 'llama.cpp', 'Zero-Cloud LLM'],
    ar: { title: 'Local AI Hub', sub: 'محرك ذكاء اصطناعي محلي بدون سحابة', badge: 'Sovereign / Offline', desc: 'بنية تشغيل نماذج لغوية محلياً داخل خوادم الشركة بدون أي اتصال بسيرفرات خارجية، مخصّصة لصياغة المحتوى الإعلاني والتقارير والخطابات التجارية بسرية مطلقة.', impact: 'يزيل مخاطر تسريب البيانات الحساسة تماماً ويوفر 100% من تكاليف اشتراكات الـ API السحابية المتكررة.' },
    en: { title: 'Local AI Hub', sub: 'Air-Gapped Private LLM Engine', badge: 'Sovereign / Offline', desc: 'On-premise LLM platform running entirely inside company infrastructure with zero external cloud calls, tuned for copywriting, marketing campaigns, and internal drafting.', impact: 'Eliminates sensitive data leakage and removes recurring cloud AI subscription costs.' } },
  { id: 'secure-chat', img: '/assets/editorial_ny_office.jpg', tech: ['Node.js', 'Express 5', 'WebSockets', 'QRCode'],
    ar: { title: 'Company Secure Chat', sub: 'شبكة تواصل داخلية مشفرة عبر LAN', badge: 'Internal Security', desc: 'خادم محادثات فورية (Real-Time) يعمل داخل الشبكة المحلية للمؤسسة، يدعم انضمام الموظفين فوراً بمسح QR Code، اختبارات تشفير، ووحدات تفاعل وأنشطة لفرق العمل.', impact: 'يضمن استمرارية التواصل الآمن داخل المقر والمصانع والمكاتب حتى عند انقطاع الإنترنت الخارجي.' },
    en: { title: 'Company Secure Chat', sub: 'Encrypted Corporate LAN Messaging', badge: 'Internal Security', desc: 'Real-time internal messaging server operating over local area networks with instant QR onboarding, encryption verification tests, and team engagement modules.', impact: 'Guarantees sovereign, uninterrupted office communication independent of external internet.' } },
  { id: 'wanas', img: '/assets/wanas_real.png', tech: ['React Three Fiber', 'Vite', 'Framer Motion', 'Node.js', 'Android'],
    ar: { title: 'Wanas Connect (v1 & v2)', sub: 'منصة تواصل تفاعلية ثلاثية الأبعاد', badge: 'Interactive 3D Suite', desc: 'منظومة تواصل كاملة (الويب + Backend + تطبيق Android) بواجهات 3D وحركات فيزيائية متقنة، تدعم التشغيل الآمن عبر LAN/HTTPS مع توثيق معماري وأمني كامل.', impact: 'تمنح المؤسسات والمنصات الرقمية تجربة تواصل بصرية استثنائية ترفع التفاعل والاحتفاظ بالمستخدمين.' },
    en: { title: 'Wanas Connect (v1 & v2)', sub: '3D Spatial Communication Suite', badge: 'Interactive 3D Suite', desc: 'End-to-end communication platform (3D web frontend, Node backend, Android client) supporting secure LAN/HTTPS hosting alongside full architecture and security audits.', impact: 'Elevates user engagement through distinctive spatial interfaces built for scale.' } },
  { id: 'fadfada', img: '/assets/editorial_ny_office.jpg', tech: ['Node.js', 'HTML/CSS/JS', 'Android Gradle'],
    ar: { title: 'فضفضة (Fadfada)', sub: 'منصة محادثة ودعم — ويب وAPK', badge: 'Web & Android APK', desc: 'تطبيق محادثة ودعم مجتمعي هادئ بواجهة عربية أصيلة RTL، مُطوّر بنسختين متزامنتين (متصفح الويب + حزمة Android APK مستقلة) لتقليل تعقيد الاستخدام.', impact: 'نموذج إنتاجي جاهز لإطلاق منصات خدمة العملاء أو الاستشارات والدعم النفسي تحت أي علامة تجارية.' },
    en: { title: 'Fadfada', sub: 'Guided Messaging — Web & APK', badge: 'Web & Android APK', desc: 'Calm, minimalist messaging application engineered in Arabic RTL with parallel web and standalone Android APK builds focused on frictionless usability.', impact: 'Production-ready foundation for customer support, coaching, or community apps.' } },
  { id: 'prixo', img: '/assets/prixo_real.png', tech: ['Kotlin', 'Coroutines', 'WorkManager', 'SQLite', 'OkHttp', 'Jsoup', 'ZXing'],
    ar: { title: 'منظومة PRIXO', sub: 'محرك تتبّع أسعار 21 متجراً لحظياً', badge: 'Android Native Flagship', desc: 'تطبيق أندرويد أصلي متطور (إصدارات حتى V6/V7.1) ينفّذ سحباً متزامناً للأسعار والمخزون من 21 متجراً مصرياً، مع بحث صوتي عربي، قاعدة SQLite أوفلاين، رسوم بيانية تاريخية، وخادم Wi-Fi مدمج.', impact: 'يحوّل بيانات السوق المتناثرة إلى ميزة تسعير وشراء فورية للموزعين والمتاجر والمستهلكين.' },
    en: { title: 'PRIXO Price Engine', sub: '21-Store Live Market Intelligence', badge: 'Android Native Flagship', desc: 'Native Kotlin Android app (V6/V7.1) running concurrent scraping across 21 retail stores with Arabic voice search, offline SQLite DB, price history charts, and an embedded Wi-Fi web server.', impact: 'Converts fragmented retail pricing into actionable buying and pricing decisions.' } },
  { id: 'radar', img: '/assets/editorial_analytics.jpg', tech: ['FastAPI', 'Streamlit', 'Plotly', 'Pandas', 'APScheduler'],
    ar: { title: 'Hardware Radar (v1 & v2)', sub: 'بورصة ولوحة تحكم تحليلية للسوق', badge: 'Market Analytics BI', desc: 'منظومة ذكاء سوقي على جيلين (Streamlit للتحليل السريع وFastAPI للتشغيل المؤسسي) مع جدولة آلية لتحديث الأسعار، مؤشرات مقارنة، ونسخة تشغيل مباشر لسطح المكتب (EXE).', impact: 'تختصر ساعات المراقبة اليدوية إلى لوحة قرار تنفيذية تقرأ اتجاهات الأسعار لحظة بلحظة.' },
    en: { title: 'Hardware Radar (v1 & v2)', sub: 'Automated Price Exchange & BI', badge: 'Market Analytics BI', desc: 'Two-generation market analytics suite (Streamlit + FastAPI) featuring scheduled background scrapers, interactive Plotly visualizations, and standalone Windows EXE packaging.', impact: 'Replaces hours of manual market checks with an automated executive dashboard.' } },
];

const RETAIL = [
  { id: 'menu', img: '/assets/editorial_cafe_qr.jpg', tech: ['Single-File HTML', 'Google Sheets', 'WhatsApp', 'QR Codes'],
    ar: { title: 'المنيو التفاعلي White-Label', sub: 'منظومة ضيافة للمطاعم والكافيهات', badge: 'Turnkey Hospitality', desc: 'نظام منيو رقمي فائق الخفة (ملف واحد بدون تعديل كود) متصل مباشرة بـ Google Sheets للتحكم في الأقسام، الأسعار، الصور، وهوية البراند والألوان، مع QR لكل طاولة وطلب مباشر على واتساب.', impact: 'يلغي تكاليف الطباعة الدورية ويتيح تعديل المنيو بالكامل من الهاتف في ثوانٍ.' },
    en: { title: 'White-Label Digital Menu', sub: 'Hospitality Ordering Suite', badge: 'Turnkey Hospitality', desc: 'Lightweight single-file digital menu synced with Google Sheets for categories, pricing, imagery, and brand theming, bundled with per-table QR codes and instant WhatsApp ordering.', impact: 'Eliminates recurring print costs and lets managers update menus live in seconds.' } },
  { id: 'store', img: '/assets/editorial_analytics.jpg', tech: ['HTML5/CSS3/JS', 'PapaParse', 'Google Sheets CMS'],
    ar: { title: 'متجر إلكتروني ذكي', sub: 'واجهة بيع متصلة بـ Google Sheets', badge: 'E-Commerce Retail', desc: 'متجر إلكتروني متجاوب بالكامل مع الهواتف (نموذج Mohamed Ali Store) يقرأ المخزون والأسعار مباشرة من جداول Google Sheets بأمان وسرعة دون الحاجة لمدير موقع أو لوحة معقدة.', impact: 'يفتح قناة مبيعات إلكترونية احترافية بأقل تكلفة تشغيل وصيانة ممكنة.' },
    en: { title: 'Sheets E-Commerce Store', sub: 'Mobile-First Online Storefront', badge: 'E-Commerce Retail', desc: 'Fast responsive storefront (Mohamed Ali Store model) parsing live inventory and pricing securely from Google Sheets with zero complex CMS overhead.', impact: 'Launches a reliable online sales channel with minimal ongoing upkeep cost.' } },
  { id: 'crm', img: '/assets/editorial_analytics.jpg', tech: ['Web Application', 'PapaParse', 'RTL Dark UI'],
    ar: { title: 'نظام الـ CRM للمحلات', sub: 'إدارة العملاء والمبيعات والطلبات', badge: 'Sales Operations', desc: 'واجهة تشغيل عربية احترافية لتنظيم بيانات العملاء، متابعة مراحل الطلبات وتجميعات الهاردوير، وربط السجلات بملفات CSV وGoogle Sheets لسهولة التصدير والمراجعة.', impact: 'يمنع فقدان أي عميل محتمل ويرفع سرعة المتابعة ومعدل إغلاق الصفقات.' },
    en: { title: 'Store & Sales CRM', sub: 'Customer & Order Operations', badge: 'Sales Operations', desc: 'Dark-mode RTL operations interface for tracking leads, order lifecycles, and custom build requests seamlessly integrated with CSV and Google Sheets.', impact: 'Prevents dropped leads and streamlines follow-up to close more sales.' } },
  { id: 'img-studio', img: '/assets/editorial_cafe_qr.jpg', tech: ['Python', 'Desktop GUI', 'Bilingual Prompts'],
    ar: { title: 'AI Image Studio', sub: 'استوديو تصميم إعلانات سطح مكتب', badge: 'Creative Production', desc: 'برنامج مكتبي مجاني بالكامل بدون اشتراكات أو مفاتيح API، يحوّل الأوصاف العربية والإنجليزية إلى صور إعلانية جاهزة بمقاسات فيسبوك وإنستغرام ويوتيوب والريلز وأنماط فنية متعددة.', impact: 'يمكّن المحلات والمطاعم من إنتاج محتوى تسويقي احترافي يومياً بتكلفة صفرية.' },
    en: { title: 'AI Image Studio', sub: 'Desktop Ad Visual Generator', badge: 'Creative Production', desc: 'Zero-subscription desktop tool turning Arabic and English descriptions into campaign-ready visuals tailored for Instagram, Facebook, YouTube, and vertical stories.', impact: 'Empowers retail teams to ship crisp daily promotional visuals at zero cost.' } },
  { id: 'fb-tool', img: '/assets/editorial_analytics.jpg', tech: ['Python', 'Desktop GUI', 'Reach Analytics'],
    ar: { title: 'Facebook Reach Analytics', sub: 'أداة قياس الريتش وأداء الصفحات', badge: 'Growth Analytics', desc: 'أداة سطح مكتب مباشرة بواجهة رسومية مبسطة لقياس معدلات الوصول (Reach) وتقييم تفاعل المنشورات التجارية على فيسبوك دون الاعتماد على وسطاء أو بوتات معقدة.', impact: 'تساعد أصحاب الأعمال على توجيه ميزانية الإعلانات نحو المحتوى الأعلى عائداً.' },
    en: { title: 'Facebook Reach Analytics', sub: 'Page Performance Desktop Tool', badge: 'Growth Analytics', desc: 'Direct desktop analytics utility designed to monitor post reach and commercial page engagement without third-party bot dependencies.', impact: 'Helps merchants allocate marketing spend toward their highest-converting content.' } },
];

const I18N = {
  ar: {
    dir: 'rtl', hudSub: 'FOR SOLUTION • تأسست 2015',
    coreKicker: 'نيويورك 2015 • الشرق الأوسط والخليج • عالمياً',
    coreTitle: 'نبني برمجيات وحلول أعمال عالمية تدوم.',
    coreDesc: 'منصة <strong>Future Print for Solution</strong> التفاعلية تعرض أنظمتنا الحقيقية المنفّذة للشركات والمؤسسات، وللمحلات والمطاعم — مع مساعد ذكي مباشر يجيب عن كل تفاصيل مشاريعنا.',
    ctaEnt: 'استعراض الأنظمة (7)', ctaRet: 'حلول المحلات والمطاعم (5)', ctaAi: 'المساعد المباشر',
    ctaWa: 'واتساب فرع الشرق الأوسط', topWa: 'واتساب', glWa: 'تواصل عبر واتساب (+20 112 244 3865)',
    waProjectBtn: 'طلب عبر واتساب',
    m1: 'التأسيس — نيويورك', m2: 'نظام ومشروع', m3: 'متجر مرتبط', m4: 'مساعد متصل',
    entListHead: 'أنظمة الشركات والمؤسسات', retListHead: 'حلول المحلات والمطاعم',
    impactLabel: 'الأثر التجاري:', askBtn: 'اسأل عن هذا المشروع', zoomHint: 'اضغط لتكبير الصورة',
    glKicker: 'التواجد العالمي', glTitle: 'من نيويورك إلى الشرق الأوسط والخليج',
    glDirector: 'المسؤول الإقليمي عن فرع الشرق الأوسط: محمد مصطفى',
    n1Title: 'نيويورك، أمريكا', n1Desc: 'المقر الرئيسي منذ 2015 لبناء معايير الهندسة البرمجية وتطوير الأنظمة المؤسسية.',
    n2Title: 'الشرق الأوسط ومصر', n2Desc: 'بقيادة محمد مصطفى — حلول عملية تدعم العربية بالكامل والتشغيل المحلي أوفلاين.',
    n3Title: 'دول الخليج والعالم', n3Desc: 'تعاقدات B2B وأنظمة White-Label جاهزة للتخصيص والتشغيل السريع.',
    glCta: 'تحدث مع المساعد الآن',
    venKicker: 'الأصول والابتكار الداخلي', venTitle: 'محفظة المنتجات ومنظومة التقنيات',
    v1: 'محرك رصد 21 متجراً — Android Native', v2: 'مساعد ذكي متعدد المنصات',
    v3: 'منصة تواصل 3D وAndroid', v4: 'لوحة ذكاء سوقي وأسعار',
    v5: 'منصة محتوى محلية أوفلاين', v6: 'نظام ضيافة SaaS للمطاعم',
    ecoLabel: 'تقنيات متكاملة نعتمد عليها:',
    aiTitle: 'مساعد Future Print', sendBtn: 'إرسال',
    placeholder: 'اسأل عن أي مشروع أو خدمة تقدمها الشركة...',
    dockCore: 'الرئيسية', dockEnt: 'الشركات', dockRet: 'المحلات', dockGlobal: 'عالمياً', dockAi: 'المساعد',
    welcome: 'أهلاً بك في Future Print for Solution. أنا مخصّص لشرح طبيعة عمل الشركة ومشاريعنا الـ 12 للشركات والمحلات. اسألني أي سؤال!',
    quick: ['ماذا تقدمون للشركات؟', 'اشرح لي مشروع PRIXO', 'ماذا تقدمون للمطاعم؟', 'من هو المسؤول الإقليمي؟'],
  },
  en: {
    dir: 'ltr', hudSub: 'FOR SOLUTION • EST. 2015',
    coreKicker: 'New York 2015 • Middle East & Gulf • Global',
    coreTitle: 'Building enterprise software that endures.',
    coreDesc: 'Explore <strong>Future Print for Solution</strong>’s shipped platforms for enterprises, stores, and restaurants — backed by a live assistant ready to explain every project.',
    ctaEnt: 'Enterprise Systems (7)', ctaRet: 'Retail & Hospitality (5)', ctaAi: 'Live Assistant',
    ctaWa: 'Middle East WhatsApp', topWa: 'WhatsApp', glWa: 'Chat on WhatsApp (+20 112 244 3865)',
    waProjectBtn: 'Inquire on WhatsApp',
    m1: 'Founded — New York', m2: 'Shipped Systems', m3: 'Connected Stores', m4: 'Live Assistant',
    entListHead: 'Enterprise Systems', retListHead: 'Retail & Hospitality',
    impactLabel: 'Business Impact:', askBtn: 'Ask About This Project', zoomHint: 'Click to enlarge',
    glKicker: 'Global Presence', glTitle: 'From New York to the Middle East & GCC',
    glDirector: 'Middle East Regional Director: Mohamed Mostafa',
    n1Title: 'New York, USA', n1Desc: 'Headquarters since 2015 setting engineering standards for enterprise software.',
    n2Title: 'Middle East & Egypt', n2Desc: 'Led by Mohamed Mostafa — Arabic-first products engineered for offline & LAN speed.',
    n3Title: 'GCC & Worldwide', n3Desc: 'Turnkey B2B and White-Label systems ready for rapid deployment.',
    glCta: 'Talk to Our Assistant',
    venKicker: 'Internal Assets & R&D', venTitle: 'Product Ventures & Technology Ecosystem',
    v1: '21-Store Price Engine — Android Native', v2: 'Cross-Platform Smart Assistant',
    v3: '3D Social & Android Suite', v4: 'Market Intelligence Dashboard',
    v5: 'Air-Gapped Offline LLM Hub', v6: 'Turnkey Hospitality SaaS',
    ecoLabel: 'Core Technologies & Integrations:',
    aiTitle: 'Future Print Assistant', sendBtn: 'Send',
    placeholder: 'Ask about any project or service...',
    dockCore: 'Home', dockEnt: 'Enterprise', dockRet: 'Retail', dockGlobal: 'Global', dockAi: 'Assistant',
    welcome: 'Welcome to Future Print for Solution. I specialize in explaining our company and 12 shipped projects. Ask me anything!',
    quick: ['What do you offer companies?', 'Explain PRIXO in detail', 'What do you offer restaurants?', 'Who leads the Middle East?'],
  },
};

let currentLang = 'ar';
let selEnt = 0;
let selRet = 0;
let sfxEnabled = true;
let chatHistory = [];

// Subtle click harmonic SFX
let audioCtx = null;
function playClickSfx(freq = 560, dur = 0.06) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {}
}
document.getElementById('sfxToggle').onclick = (e) => {
  sfxEnabled = !sfxEnabled;
  e.target.textContent = sfxEnabled ? '🔊' : '🔇';
};

// Lightbox
window.openLightbox = (src, title, sub) => {
  document.getElementById('lbImg').src = src;
  document.getElementById('lbTitle').textContent = title;
  document.getElementById('lbSub').textContent = sub;
  document.getElementById('lightbox').classList.add('open');
};
window.closeLightbox = () => document.getElementById('lightbox').classList.remove('open');
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// Dimension switch
window.switchDim = (dim) => {
  playClickSfx(dim === 'ai' ? 660 : 500, 0.07);
  document.querySelectorAll('.dimension').forEach((el) => el.classList.toggle('active', el.id === `dim-${dim}`));
  document.querySelectorAll('.dock-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.dim === dim));
  document.querySelectorAll('.scene-photo').forEach((img) => img.classList.toggle('active', img.id === `bg-${dim}`));
  if (dim === 'ai' && document.getElementById('aiMsgs').children.length === 0) {
    appendMsg('bot', I18N[currentLang].welcome);
  }
};
document.querySelectorAll('.dock-btn').forEach((b) => (b.onclick = () => switchDim(b.dataset.dim)));

// Interactive Case-Study Decks with Clickable Photos
function renderDeck(items, listId, insId, selectedIdx, isRetail) {
  const list = document.getElementById(listId);
  const ins = document.getElementById(insId);
  list.innerHTML = items.map((it, idx) => {
    const t = it[currentLang];
    return `<button class="deck-item ${idx === selectedIdx ? 'active' : ''}" data-idx="${idx}">
      <strong>${t.title}</strong>
      <small>${t.sub}</small>
    </button>`;
  }).join('');

  list.querySelectorAll('.deck-item').forEach((btn) => {
    btn.onclick = () => {
      const i = Number(btn.dataset.idx);
      playClickSfx(620, 0.05);
      if (isRetail) selRet = i; else selEnt = i;
      renderDeck(items, listId, insId, i, isRetail);
    };
  });

  const cur = items[selectedIdx];
  const ct = cur[currentLang];
  const askPrompt = currentLang === 'ar'
    ? `اشرح لي بالتفصيل مشروع ${ct.title} وكيف يفيد عملي`
    : `Explain ${ct.title} in detail and how it benefits my business`;

  const safeTitle = ct.title.replace(/'/g, "\\'");
  const safeSub = ct.sub.replace(/'/g, "\\'");

  const waMsg = encodeURIComponent(
    currentLang === 'ar'
      ? `مرحباً، أرغب في الاستفسار عن مشروع ${ct.title} من Future Print for Solution`
      : `Hello, I would like to inquire about ${ct.title} from Future Print for Solution`
  );

  ins.innerHTML = `
    <div class="ins-media" onclick="openLightbox('${cur.img}', '${safeTitle}', '${safeSub}')">
      <img src="${cur.img}" alt="${ct.title}" />
      <span class="ins-media-hint">${I18N[currentLang].zoomHint}</span>
    </div>
    <div class="ins-body">
      <div>
        <div class="ins-meta ${isRetail ? 'retail' : ''}">${ct.badge}</div>
        <h2>${ct.title}</h2>
        <p>${ct.desc}</p>
        <div class="ins-impact"><b>${I18N[currentLang].impactLabel}</b> ${ct.impact}</div>
        <div class="chips">${cur.tech.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="openAiWith(${JSON.stringify(askPrompt).replace(/"/g, '&quot;')})">${I18N[currentLang].askBtn}</button>
        <a class="btn btn-wa" href="https://wa.me/201122443865?text=${waMsg}" target="_blank" rel="noopener">${I18N[currentLang].waProjectBtn}</a>
      </div>
    </div>
  `;
}

// Language
function applyLang(lang) {
  currentLang = lang;
  const d = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = d.dir;
  document.querySelectorAll('.lang-opt').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (d[k]) el.innerHTML = d[k];
  });
  document.getElementById('aiInput').placeholder = d.placeholder;
  document.getElementById('aiQuick').innerHTML = d.quick.map((q) => `<button type="button" class="q-chip">${q}</button>`).join('');
  document.querySelectorAll('.q-chip').forEach((btn) => (btn.onclick = () => sendAi(btn.textContent)));
  renderDeck(ENTERPRISE, 'entList', 'entInspector', selEnt, false);
  renderDeck(RETAIL, 'retList', 'retInspector', selRet, true);
}
document.querySelectorAll('.lang-opt').forEach((b) => (b.onclick = () => { playClickSfx(580, 0.06); applyLang(b.dataset.lang); }));

// World Clocks
function updateClocks() {
  const fmt = (tz) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  try {
    document.getElementById('clockNY').textContent = fmt('America/New_York');
    document.getElementById('clockME').textContent = fmt('Africa/Cairo');
    document.getElementById('clockDXB').textContent = fmt('Asia/Dubai');
  } catch {}
}
updateClocks();
setInterval(updateClocks, 15000);

// Subtle Cursor Aura & Brand Monolith Parallax
const aura = document.getElementById('cursorAura');
const fpCard = document.getElementById('fpCard');
window.addEventListener('mousemove', (e) => {
  aura.style.left = `${e.clientX}px`;
  aura.style.top = `${e.clientY}px`;
  if (fpCard) {
    const rx = (0.5 - e.clientY / window.innerHeight) * 10;
    const ry = (e.clientX / window.innerWidth - 0.5) * 12;
    fpCard.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }
});

// Subtle Ambient Depth Canvas
(function initCanvas() {
  const c = document.getElementById('canvas4d');
  const ctx = c.getContext('2d');
  let W, H;
  const resize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize);
  const pts = Array.from({ length: 42 }, () => ({
    x: Math.random() * 1800, y: Math.random() * 1000, vy: -0.25 - Math.random() * 0.35, s: 1 + Math.random() * 1.4,
  }));
  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (const p of pts) {
      p.y += p.vy;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(p.x % W, p.y, p.s, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

// Live API Assistant
const aiMsgs = document.getElementById('aiMsgs');
const aiStatus = document.getElementById('aiStatus');
function fmtHtml(text) {
  return String(text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
function appendMsg(role, text) {
  const d = document.createElement('div');
  d.className = `msg ${role}`;
  d.innerHTML = fmtHtml(text);
  aiMsgs.appendChild(d);
  aiMsgs.scrollTop = aiMsgs.scrollHeight;
  return d;
}
window.openAiWith = (q) => { switchDim('ai'); sendAi(q); };
async function sendAi(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  document.getElementById('aiInput').value = '';
  playClickSfx(640, 0.06);
  appendMsg('user', clean);
  chatHistory.push({ role: 'user', content: clean });
  const wait = appendMsg('bot', currentLang === 'ar' ? 'جاري التحليل...' : 'Thinking...');
  try {
    const r = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: chatHistory.slice(-10), lang: currentLang }),
    });
    const data = await r.json();
    wait.innerHTML = fmtHtml(data.reply || '...');
    chatHistory.push({ role: 'assistant', content: data.reply || '' });
    aiStatus.textContent = data.mode && data.mode.startsWith('live-api:') ? '● Live Connected' : '● Ready';
  } catch {
    wait.textContent = currentLang === 'ar' ? 'تعذر الاتصال بالسيرفر.' : 'Could not reach server.';
  }
}
document.getElementById('aiForm').onsubmit = (e) => { e.preventDefault(); sendAi(document.getElementById('aiInput').value); };

fetch('/api/status').then((r) => r.json()).then((s) => {
  aiStatus.textContent = s.liveApiConfigured ? '● Live Connected' : '● Ready';
}).catch(() => {});

applyLang('ar');
