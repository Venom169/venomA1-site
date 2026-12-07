// VENOM | A1 — language switcher (EN / AR / TR)
// Translates visible text by matching the original English text of each text node.
(function () {
  const T = {
    ar: {
      "Indicators": "المؤشرات",
      "Approach": "المنهجية",
      "About": "من نحن",
      "TradingView Profile ↗": "حساب TradingView ↗",
      "NEW": "جديد",
      "Gold Breakout Signals is live →": "مؤشر Gold Breakout Signals متاح الآن ←",
      "VENOM | A1 is an independent developer of TradingView indicators for gold — structured entries, clear risk levels, and results you can verify on your own chart.": "VENOM | A1 مطوّر مستقل لمؤشرات TradingView الخاصة بالذهب — نقاط دخول مدروسة، ومستويات مخاطرة واضحة، ونتائج يمكنك التحقق منها على الرسم البياني بنفسك.",
      "Browse indicators →": "تصفّح المؤشرات ←",
      "Our approach": "منهجيتنا",
      "Latest version": "أحدث إصدار",
      "Gold first": "الذهب أولاً",
      "XAUUSD focus": "تركيز على XAUUSD",
      "On bar close": "عند إغلاق الشمعة",
      "No repainting": "بدون إعادة رسم",
      "TP hit": "تحقق الهدف",
      "Confirmed on bar close": "تأكيد عند إغلاق الشمعة",
      "Intrabar-verified results": "نتائج مُتحقَّق منها داخل الشمعة",
      "Mobile alerts": "تنبيهات على الجوال",
      "Built for XAUUSD": "مصمم لـ XAUUSD",
      "Published tools.": "الأدوات المنشورة.",
      "Each indicator is built around one idea, tested on gold first, and explained in full on its own page.": "كل مؤشر مبني على فكرة واحدة، ويُختبر على الذهب أولاً، ويُشرح بالكامل في صفحته الخاصة.",
      "Protected · Free": "محمي · مجاني",
      "Dominant candle, range breakout and Fibonacci entry zones — with entry, SL and TP tracked to the result.": "شمعة حاكمة، وكسر نطاق، ومناطق دخول فيبوناتشي — مع متابعة الدخول ووقف الخسارة والهدف حتى النتيجة.",
      "View details →": "عرض التفاصيل ←",
      "Next release": "الإصدار القادم",
      "In development": "قيد التطوير",
      "Coming soon": "قريباً",
      "The next indicator is being built and tested. It will appear here when it is published on TradingView.": "المؤشر القادم قيد البناء والاختبار، وسيظهر هنا عند نشره على TradingView.",
      "Built to be tested, not just shown.": "مصمم ليُختبر، لا ليُعرض فقط.",
      "Confirmed on close": "التأكيد عند الإغلاق",
      "Signals are decided when the candle closes and do not change afterwards.": "تُحدَّد الإشارات عند إغلاق الشمعة ولا تتغير بعد ذلك.",
      "Conservative by default": "متحفظ افتراضياً",
      "Ambiguous candles are counted against the result, so history is never flattered.": "الشموع غير الواضحة تُحسب ضد النتيجة، فلا يتم تجميل النتائج التاريخية.",
      "Focused on gold": "متخصص في الذهب",
      "Every rule and filter is shaped around how XAUUSD moves on intraday timeframes.": "كل قاعدة وفلتر مبني على طريقة حركة XAUUSD على الفريمات اللحظية.",
      "An independent Pine Script developer building algorithmic tools for gold. Every indicator is published on TradingView under": "مطوّر مستقل بلغة Pine Script يبني أدوات خوارزمية للذهب. جميع المؤشرات منشورة على TradingView باسم",
      "All tools are for educational and analytical purposes only and are not financial advice. Past results on historical data do not guarantee future performance. Trading involves risk.": "جميع الأدوات لأغراض تعليمية وتحليلية فقط وليست نصيحة مالية. النتائج السابقة على البيانات التاريخية لا تضمن الأداء المستقبلي. التداول ينطوي على مخاطر.",
      "← All indicators": "→ كل المؤشرات",
      "Overview": "نظرة عامة",
      "How it works": "طريقة العمل",
      "The Indicator": "المؤشر",
      "A breakout-and-retracement signal tool that waits for a strong Dominant Candle, confirms the move with a range breakout, then builds a Fibonacci grid to plan the entry, stop loss and take profit. Every setup is followed to its result on the chart.": "أداة إشارات تعتمد على الكسر والارتداد: تنتظر شمعة حاكمة قوية، وتؤكد الحركة بكسر النطاق، ثم ترسم شبكة فيبوناتشي لتحديد الدخول ووقف الخسارة والهدف. وتُتابَع كل صفقة حتى نتيجتها على الرسم البياني.",
      "Two entry modes": "وضعان للدخول",
      "— enter on the breakout, or wait for a pullback with a simulated limit order.": "— الدخول عند الكسر، أو انتظار الارتداد بأمر معلّق محاكى.",
      "Clear risk on chart": "مخاطرة واضحة على الرسم",
      "— entry, SL and TP with their distance in points, before you take the trade.": "— الدخول ووقف الخسارة والهدف مع المسافة بالنقاط (pips) قبل الدخول في الصفقة.",
      "Honest results": "نتائج صادقة",
      "— when TP and SL fall in the same candle, 1-minute data decides. No data means it counts as SL.": "— عندما يقع الهدف ووقف الخسارة في نفس الشمعة، تحسم بيانات الدقيقة الواحدة. وإن لم تتوفر البيانات تُحسب وقف خسارة.",
      "Built-in filters": "فلاتر مدمجة",
      "— min/max distance and a daily stop limit.": "— حد أدنى وأقصى للمسافة، وحد يومي لوقف الخسارة.",
      "Alerts to your phone": "تنبيهات على جوالك",
      "— setup, entry, TP, SL and cancel messages.": "— رسائل الإعداد والدخول والهدف ووقف الخسارة والإلغاء.",
      "View on TradingView ↗": "عرض على TradingView ↗",
      "Retracement Entry": "دخول بالارتداد",
      "Limit filled in the Shallow Zone": "تنفيذ الأمر في المنطقة الضحلة",
      "Breakout Entry": "دخول بالكسر",
      "Entry at the breakout close": "الدخول عند إغلاق شمعة الكسر",
      "From one candle to a managed trade.": "من شمعة واحدة إلى صفقة مُدارة.",
      "Each setup follows the same four steps, one setup at a time — so what you see on the chart is a real sequence of trades, not overlapping signals.": "كل إعداد يمر بنفس الخطوات الأربع، إعداد واحد في كل مرة — فما تراه على الرسم هو تسلسل حقيقي للصفقات، وليس إشارات متداخلة.",
      "Dominant Candle": "الشمعة الحاكمة",
      "A strong body against the recent average marks the Base of a potential move.": "جسم قوي مقارنة بالمتوسط الأخير يحدد قاعدة الحركة المحتملة.",
      "Breakout": "الكسر",
      "A close beyond the recent range confirms direction and defines the swing.": "إغلاق خارج النطاق الأخير يؤكد الاتجاه ويحدد الموجة.",
      "Fibonacci Grid": "شبكة فيبوناتشي",
      "Shallow, Mid and Deep zones are drawn from the breakout back to the Base.": "تُرسم المناطق الضحلة والمتوسطة والعميقة من الكسر رجوعاً إلى القاعدة.",
      "Managed Trade": "صفقة مُدارة",
      "Entry, SL and TP are tracked to the result, with alerts at every stage.": "يُتابَع الدخول ووقف الخسارة والهدف حتى النتيجة، مع تنبيهات في كل مرحلة.",
      "MODE A": "الوضع A",
      "MODE B": "الوضع B",
      "Enters at the close of the breakout candle for earlier, more frequent trades.": "يدخل عند إغلاق شمعة الكسر لصفقات أبكر وأكثر.",
      "Optional prior-momentum filter": "فلتر زخم سابق اختياري",
      "Entry, SL and TP drawn instantly": "رسم الدخول ووقف الخسارة والهدف فوراً",
      "Waits for price to pull back into a Fibonacci zone, like a broker limit order.": "ينتظر عودة السعر إلى منطقة فيبوناتشي، مثل الأمر المعلّق لدى الوسيط.",
      "Near edge, mid or far edge fills": "تنفيذ عند الطرف القريب أو المنتصف أو الطرف البعيد",
      "Cancels if TP comes first or time runs out": "يُلغى إذا تحقق الهدف أولاً أو انتهى الوقت",
      "Home": "الرئيسية"
    },
    tr: {
      "Indicators": "İndikatörler",
      "Approach": "Yaklaşım",
      "About": "Hakkında",
      "TradingView Profile ↗": "TradingView Profili ↗",
      "NEW": "YENİ",
      "Gold Breakout Signals is live →": "Gold Breakout Signals yayında →",
      "VENOM | A1 is an independent developer of TradingView indicators for gold — structured entries, clear risk levels, and results you can verify on your own chart.": "VENOM | A1, altın için TradingView indikatörleri geliştiren bağımsız bir geliştiricidir — planlı girişler, net risk seviyeleri ve kendi grafiğinizde doğrulayabileceğiniz sonuçlar.",
      "Browse indicators →": "İndikatörleri incele →",
      "Our approach": "Yaklaşımımız",
      "Latest version": "En son sürüm",
      "Gold first": "Önce altın",
      "XAUUSD focus": "XAUUSD odaklı",
      "On bar close": "Mum kapanışında",
      "No repainting": "Yeniden çizim yok",
      "TP hit": "TP gerçekleşti",
      "Confirmed on bar close": "Mum kapanışında onaylı",
      "Intrabar-verified results": "Mum içi doğrulanmış sonuçlar",
      "Mobile alerts": "Mobil bildirimler",
      "Built for XAUUSD": "XAUUSD için tasarlandı",
      "Published tools.": "Yayınlanan araçlar.",
      "Each indicator is built around one idea, tested on gold first, and explained in full on its own page.": "Her indikatör tek bir fikir üzerine kurulur, önce altında test edilir ve kendi sayfasında eksiksiz açıklanır.",
      "Protected · Free": "Korumalı · Ücretsiz",
      "Dominant candle, range breakout and Fibonacci entry zones — with entry, SL and TP tracked to the result.": "Baskın mum, aralık kırılımı ve Fibonacci giriş bölgeleri — giriş, SL ve TP sonuca kadar takip edilir.",
      "View details →": "Detayları gör →",
      "Next release": "Sonraki sürüm",
      "In development": "Geliştiriliyor",
      "Coming soon": "Çok yakında",
      "The next indicator is being built and tested. It will appear here when it is published on TradingView.": "Sonraki indikatör geliştiriliyor ve test ediliyor. TradingView'da yayınlandığında burada görünecek.",
      "Built to be tested, not just shown.": "Sadece gösterilmek için değil, test edilmek için tasarlandı.",
      "Confirmed on close": "Kapanışta onay",
      "Signals are decided when the candle closes and do not change afterwards.": "Sinyaller mum kapandığında belirlenir ve sonrasında değişmez.",
      "Conservative by default": "Varsayılan olarak temkinli",
      "Ambiguous candles are counted against the result, so history is never flattered.": "Belirsiz mumlar sonucun aleyhine sayılır, böylece geçmiş sonuçlar asla abartılmaz.",
      "Focused on gold": "Altına odaklı",
      "Every rule and filter is shaped around how XAUUSD moves on intraday timeframes.": "Her kural ve filtre, XAUUSD'nin gün içi zaman dilimlerindeki hareketine göre şekillendirildi.",
      "An independent Pine Script developer building algorithmic tools for gold. Every indicator is published on TradingView under": "Altın için algoritmik araçlar geliştiren bağımsız bir Pine Script geliştiricisi. Tüm indikatörler TradingView'da şu kullanıcı adıyla yayınlanır:",
      "All tools are for educational and analytical purposes only and are not financial advice. Past results on historical data do not guarantee future performance. Trading involves risk.": "Tüm araçlar yalnızca eğitim ve analiz amaçlıdır, yatırım tavsiyesi değildir. Geçmiş verilerdeki sonuçlar gelecekteki performansı garanti etmez. Alım satım risk içerir.",
      "← All indicators": "← Tüm indikatörler",
      "Overview": "Genel bakış",
      "How it works": "Nasıl çalışır",
      "The Indicator": "İndikatör",
      "A breakout-and-retracement signal tool that waits for a strong Dominant Candle, confirms the move with a range breakout, then builds a Fibonacci grid to plan the entry, stop loss and take profit. Every setup is followed to its result on the chart.": "Kırılım ve geri çekilme sinyal aracı: güçlü bir Baskın Mum bekler, hareketi aralık kırılımıyla onaylar, ardından giriş, zarar durdur ve kâr al seviyelerini planlamak için bir Fibonacci ağı çizer. Her kurulum grafikte sonucuna kadar takip edilir.",
      "Two entry modes": "İki giriş modu",
      "— enter on the breakout, or wait for a pullback with a simulated limit order.": "— kırılımda girin ya da simüle edilmiş limit emirle geri çekilmeyi bekleyin.",
      "Clear risk on chart": "Grafikte net risk",
      "— entry, SL and TP with their distance in points, before you take the trade.": "— işleme girmeden önce giriş, SL ve TP pip cinsinden mesafeleriyle birlikte.",
      "Honest results": "Dürüst sonuçlar",
      "— when TP and SL fall in the same candle, 1-minute data decides. No data means it counts as SL.": "— TP ve SL aynı mumda olduğunda 1 dakikalık veri karar verir. Veri yoksa SL sayılır.",
      "Built-in filters": "Dahili filtreler",
      "— min/max distance and a daily stop limit.": "— min/maks mesafe ve günlük zarar durdurma limiti.",
      "Alerts to your phone": "Telefonunuza bildirimler",
      "— setup, entry, TP, SL and cancel messages.": "— kurulum, giriş, TP, SL ve iptal mesajları.",
      "View on TradingView ↗": "TradingView'da gör ↗",
      "Retracement Entry": "Geri Çekilme Girişi",
      "Limit filled in the Shallow Zone": "Limit emir sığ bölgede gerçekleşti",
      "Breakout Entry": "Kırılım Girişi",
      "Entry at the breakout close": "Kırılım mumunun kapanışında giriş",
      "From one candle to a managed trade.": "Tek bir mumdan yönetilen bir işleme.",
      "Each setup follows the same four steps, one setup at a time — so what you see on the chart is a real sequence of trades, not overlapping signals.": "Her kurulum aynı dört adımı izler, her seferinde tek kurulum — böylece grafikte gördüğünüz, üst üste binen sinyaller değil gerçek bir işlem dizisidir.",
      "Dominant Candle": "Baskın Mum",
      "A strong body against the recent average marks the Base of a potential move.": "Son ortalamaya göre güçlü bir gövde, olası hareketin Tabanını belirler.",
      "Breakout": "Kırılım",
      "A close beyond the recent range confirms direction and defines the swing.": "Son aralığın dışında bir kapanış yönü onaylar ve salınımı belirler.",
      "Fibonacci Grid": "Fibonacci Ağı",
      "Shallow, Mid and Deep zones are drawn from the breakout back to the Base.": "Sığ, Orta ve Derin bölgeler kırılımdan Tabana doğru çizilir.",
      "Managed Trade": "Yönetilen İşlem",
      "Entry, SL and TP are tracked to the result, with alerts at every stage.": "Giriş, SL ve TP her aşamada bildirimlerle sonuca kadar takip edilir.",
      "MODE A": "MOD A",
      "MODE B": "MOD B",
      "Enters at the close of the breakout candle for earlier, more frequent trades.": "Daha erken ve daha sık işlemler için kırılım mumunun kapanışında girer.",
      "Optional prior-momentum filter": "İsteğe bağlı önceki momentum filtresi",
      "Entry, SL and TP drawn instantly": "Giriş, SL ve TP anında çizilir",
      "Waits for price to pull back into a Fibonacci zone, like a broker limit order.": "Fiyatın bir Fibonacci bölgesine geri çekilmesini bekler, tıpkı aracı kurumdaki limit emir gibi.",
      "Near edge, mid or far edge fills": "Yakın kenar, orta veya uzak kenarda gerçekleşme",
      "Cancels if TP comes first or time runs out": "TP önce gelirse veya süre dolarsa iptal edilir",
      "Home": "Ana sayfa"
    }
  };
  const H1 = {
    en: 'Precision tools for<br>trading <span class="gold">gold</span>.',
    ar: 'أدوات دقيقة<br>لتداول <span class="gold">الذهب</span>.',
    tr: '<span class="gold">Altın</span> işlemleri için<br>hassas araçlar.'
  };
  const NAMES = { en: "English", ar: "العربية", tr: "Türkçe" };
  const SHORT = { en: "EN", ar: "ع", tr: "TR" };

  // collect text nodes once and remember their English text
  const nodes = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement && !n.parentElement.closest('script,style,svg,.lang') && n.textContent.trim()
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  while (walk.nextNode()) { const n = walk.currentNode; n._en = n.textContent; nodes.push(n); }
  let h1 = document.querySelector('.hero h1');
  if (h1 && !/Precision tools/.test(h1.textContent)) h1 = null;

  // styles + Arabic font
  const css = document.createElement('style');
  css.textContent = `
.nav{justify-content:flex-start}.nav .nav-links{margin:0 auto}
.lang{position:relative;margin-left:14px}
[dir=rtl] .lang{margin-left:0;margin-right:14px}
.lang-btn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 13px;border-radius:10px;border:1px solid rgba(76,141,255,.55);background:rgba(76,141,255,.12);color:#fff;font:600 14px Inter,sans-serif;cursor:pointer;box-shadow:0 0 18px rgba(76,141,255,.25)}
.lang-btn:hover{background:rgba(76,141,255,.22)}
.lang-menu{display:none;position:absolute;top:48px;right:0;min-width:150px;background:#0D121D;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:6px;z-index:100;box-shadow:0 18px 40px rgba(0,0,0,.5)}
[dir=rtl] .lang-menu{right:auto;left:0}
.lang.open .lang-menu{display:block}
.lang-menu button{display:block;width:100%;text-align:start;padding:10px 12px;border:0;border-radius:8px;background:none;color:#C9D1E0;font:500 15px Inter,'Cairo',sans-serif;cursor:pointer}
.lang-menu button:hover{background:rgba(255,255,255,.06);color:#fff}
.lang-menu button.on{color:#4C8DFF;font-weight:700}
@media (max-width:760px){.lang{margin-left:auto;margin-right:10px}[dir=rtl] .lang{margin-right:auto;margin-left:10px}}
html[lang=ar] body, html[lang=ar] body *:not(svg):not(svg *):not(.lang-btn){font-family:'Cairo','Inter',sans-serif !important;letter-spacing:0 !important}
html[lang=ar] h1{line-height:1.3}
`;
  document.head.appendChild(css);
  const f = document.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap';
  document.head.appendChild(f);

  function apply(lang) {
    const d = T[lang] || {};
    nodes.forEach(n => {
      const key = n._en.trim();
      n.textContent = lang !== 'en' && d[key] ? n._en.replace(key, d[key]) : n._en;
    });
    if (h1) h1.innerHTML = H1[lang] || H1.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang-cur').forEach(e => e.textContent = SHORT[lang]);
    document.querySelectorAll('.lang-menu button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  // switcher UI (inserted into the header)
  const nav = document.querySelector('header .nav');
  if (nav) {
    const w = document.createElement('div');
    w.className = 'lang';
    w.innerHTML = '<button class="lang-btn" aria-label="Language" aria-haspopup="true">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>' +
      '<span class="lang-cur">EN</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="lang-menu">' + Object.keys(NAMES).map(l => '<button data-l="' + l + '">' + NAMES[l] + '</button>').join('') + '</div>';
    const menuBtn = nav.querySelector('.menu-btn');
    nav.insertBefore(w, menuBtn || null);
    w.querySelector('.lang-btn').addEventListener('click', e => { e.stopPropagation(); w.classList.toggle('open'); });
    w.querySelectorAll('.lang-menu button').forEach(b => b.addEventListener('click', () => { apply(b.dataset.l); w.classList.remove('open'); }));
    document.addEventListener('click', () => w.classList.remove('open'));
  }

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const nav0 = (navigator.language || 'en').slice(0, 2);
  apply(saved || (T[nav0] ? nav0 : 'en'));
})();
