import base64
import io
import re
from pathlib import Path
from PIL import Image

BASE = Path(r"C:\Users\Dell\.gemini\antigravity\scratch\future-print-4d-platform")
PUB = BASE / "public"
OUT = BASE / "future_print_standalone_com.html"

def to_data_uri(img_path: Path, max_w: int = 960, quality: int = 72) -> str:
    with Image.open(img_path) as im:
        im = im.convert("RGB")
        if im.width > max_w:
            ratio = max_w / im.width
            im = im.resize((max_w, int(im.height * ratio)), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="JPEG", quality=quality, optimize=True)
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        return f"data:image/jpeg;base64,{b64}"

print("Compressing & encoding images to base64...")
uris = {
    "/logo.jpg": to_data_uri(PUB / "logo.jpg", max_w=480, quality=78),
    "/assets/editorial_ny_office.jpg": to_data_uri(PUB / "assets" / "editorial_ny_office.jpg", max_w=1080, quality=72),
    "/assets/editorial_analytics.jpg": to_data_uri(PUB / "assets" / "editorial_analytics.jpg", max_w=960, quality=72),
    "/assets/editorial_cafe_qr.jpg": to_data_uri(PUB / "assets" / "editorial_cafe_qr.jpg", max_w=960, quality=72),
    "/assets/me_hub.jpg": to_data_uri(PUB / "assets" / "me_hub.jpg", max_w=1080, quality=72),
    "/assets/prixo_real.png": to_data_uri(PUB / "assets" / "prixo_real.png", max_w=640, quality=76),
    "/assets/wanas_real.png": to_data_uri(PUB / "assets" / "wanas_real.png", max_w=640, quality=76),
}

html = (PUB / "index.html").read_text(encoding="utf-8")
css = (PUB / "styles.css").read_text(encoding="utf-8")
js = (PUB / "app.js").read_text(encoding="utf-8")

# Replace external stylesheet & manifest links with inline CSS
html = html.replace('<link rel="manifest" href="/manifest.json" />\n', '')
html = html.replace('<link rel="icon" href="/logo.jpg" />\n', '')
html = html.replace('<link rel="stylesheet" href="/styles.css" />', f"<style>\n{css}\n</style>")

# Replace client fetch('/api/...') with self-contained Gemini + Smart Built-In fallback
standalone_chat_block = r"""
const SINGLE_FILE_API_KEY = ""; // ضع مفتاح Gemini هنا عند التجربة المحلية فقط — للنطاق الرسمي .com استخدم سيرفر وسيط للحماية
const SINGLE_FILE_MODEL = "gemini-3-flash-preview";
const SYSTEM_PROMPT_SF = `أنت المساعد الرسمي الذكي والخبير الهندسي لشركة "Future Print for Solution".
قاعدة صارمة جداً: أجب فقط عن أسئلة الشركة، مشاريعها الـ 12، فوائدها للشركات والمحلات والمطاعم، فرع نيويورك (2015)، وفرع الشرق الأوسط والخليج بقيادة محمد مصطفى. إذا سُئلت عن أي موضوع خارجي لا يخص الشركة (طقس، رياضة، طبخ، سياسة، برمجة عامة غير مرتبطة بمشاريعنا...) اعتذر باختصار ووجّه المستخدم للسؤال عن خدمات الشركة. لا تكرر نفس القائمة المحفوظة في كل رد؛ رد بتفاعل طبيعي ومباشر بنفس لغة المستخدم.
المشاريع:
للشركات (7): WENES (مساعد ذكي ويب/أندرويد Next.js 15 + Capacitor)، Local AI Hub (ذكاء محلي بدون إنترنت Flask + llama.cpp)، Company Secure Chat (شات داخلي مشفر LAN + QR عبر Express 5 + WebSockets)، Wanas Connect v1/v2 (منصة تواصل 3D + أندرويد)، Fadfada (شات ويب وAPK)، PRIXO (تطبيق أندرويد Kotlin يتتبع أسعار الهاردوير في 21 متجراً مصرياً مع بحث صوتي عربي وSQLite أوفلاين وخادم Wi-Fi مدمج)، Hardware Radar v1/v2 (لوحة تحليل أسعار بـ FastAPI/Streamlit/Plotly ونسخة EXE).
للمحلات والمطاعم (5): White-Label Interactive Menu (منيو ملف واحد مربوط بـ Google Sheets وQR وطلب واتساب)، متجر إلكتروني مربوط بـ Sheets، نظام CRM داكن للعملاء والمبيعات، AI Image Studio (توليد صور إعلانية مجاناً بالعربي والإنجليزي)، أداة تحليل ريتش فيسبوك.`;

function builtInSmartReply(userText, lang) {
  const q = String(userText || '').toLowerCase();
  const isEn = lang === 'en' && !/[\u0600-\u06FF]/.test(userText);
  if (/(مطعم|مطاعم|منيو|محل|متجر|كافيه|menu|restaurant|store|shop|retail)/i.test(q)) {
    return isEn
      ? `For **stores & restaurants**, Future Print for Solution offers:\n• **White-Label Digital Menu** synced with Google Sheets, QR tables & WhatsApp checkout.\n• **E-Commerce Storefront** & **Dark-Mode CRM**.\n• **AI Image Studio** & **Facebook Reach Analytics** for marketing.`
      : `بالنسبة **للمحلات والمتاجر والمطاعم**، تقدّم **Future Print for Solution**:\n• **منظومة المنيو التفاعلي (White-Label)** مربوطة بـ Google Sheets وQR وطلب واتساب.\n• **متجر إلكتروني كامل** و**نظام CRM** احترافي.\n• **استوديو توليد صور AI** وأداة **تحليل ريتش فيسبوك**.`;
  }
  if (/(شركة|شركات|مؤسس|enterprise|company|corporate|lan|ai|ذكاء)/i.test(q)) {
    return isEn
      ? `For **companies & enterprises**, we deliver:\n• **Local AI Hub:** Private offline LLM copywriting.\n• **Company Secure Chat:** Encrypted LAN messaging with QR pairing.\n• **WENES & Wanas Connect:** AI & 3D platforms.\n• **PRIXO & Hardware Radar:** Live tracking across **21 stores**.`
      : `بالنسبة **للشركات والمؤسسات**، بنوفر:\n• **Local AI Hub:** ذكاء اصطناعي محلي بدون تسريب بيانات.\n• **Company Secure Chat:** شات داخلي مشفر (LAN + QR).\n• **WENES & Wanas Connect:** مساعد ذكي ومنصة 3D.\n• **PRIXO & Hardware Radar:** رصد أسعار **21 متجراً**.`;
  }
  if (/(محمد مصطفى|تواصل|فرع|شرق|خليج|نيويورك|contact|mostafa|ny|new york|gulf|middle east)/i.test(q)) {
    return isEn
      ? `**Future Print for Solution** — HQ: **New York, USA (Est. 2015)**.\n• **Middle East Regional Director:** Mohamed Mostafa\n• **Core Markets:** Middle East, GCC/Gulf, USA & Global.`
      : `**Future Print for Solution** — المقر الرئيسي: **نيويورك، أمريكا (تأسست 2015)**.\n• **المسؤول الإقليمي عن فرع الشرق الأوسط:** محمد مصطفى\n• **الأسواق الرئيسية:** الشرق الأوسط، الخليج، أمريكا، والعالم.`;
  }
  return isEn
    ? `Welcome to **Future Print for Solution**! Ask me about our **enterprise solutions**, **store & restaurant tools**, or our **Middle East branch** led by **Mohamed Mostafa**.`
    : `أهلاً بك في **Future Print for Solution**! اسألني عن **حلول الشركات**، **حلول المحلات والمطاعم**، أو **فرع الشرق الأوسط** بقيادة **محمد مصطفى**.`;
}

async function sendAi(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  document.getElementById('aiInput').value = '';
  playClickSfx(700, 0.08);
  appendMsg('user', clean);
  chatHistory.push({ role: 'user', content: clean });
  const wait = appendMsg('bot', currentLang === 'ar' ? 'جاري التحليل...' : 'Thinking...');

  if (SINGLE_FILE_API_KEY) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(SINGLE_FILE_MODEL)}:generateContent?key=${encodeURIComponent(SINGLE_FILE_API_KEY)}`;
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT_SF }] },
          contents: chatHistory.slice(-10).map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
        }),
      });
      if (r.ok) {
        const data = await r.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) {
          wait.innerHTML = fmtHtml(txt);
          chatHistory.push({ role: 'assistant', content: txt });
          aiStatus.textContent = '● Live Gemini AI';
          return;
        }
      }
    } catch {}
  }

  const reply = builtInSmartReply(clean, currentLang);
  setTimeout(() => {
    wait.innerHTML = fmtHtml(reply);
    chatHistory.push({ role: 'assistant', content: reply });
    aiStatus.textContent = currentLang === 'ar' ? '● المساعد الذكي المدمج' : '● Built-In Smart Engine';
  }, 240);
}
"""

# Strip the original sendAi and /api/status check
js = re.sub(r"async function sendAi\(text\) \{[\s\S]*?\n\}\n", lambda _: standalone_chat_block + "\n", js, count=1)
js = re.sub(r"fetch\('/api/status'\)[\s\S]*?catch\(\(\) => \{\}\);\n?", "aiStatus.textContent = '● Future Print AI Ready';\n", js)
js = re.sub(r"if \('serviceWorker' in navigator\)[\s\S]*?\n", "", js)

html = html.replace('<script src="/app.js"></script>', f"<script>\n{js}\n</script>")

# Replace all image paths with base64 data URIs
for path_key, uri in uris.items():
    html = html.replace(path_key, uri)

OUT.write_text(html, encoding="utf-8")
size_mb = OUT.stat().st_size / (1024 * 1024)
print(f"DONE! Single file created: {OUT} ({size_mb:.2f} MB)")
