/* ── i18n: English / Arabic toggle ──────────────────────── */

const dict = {
  /* nav */
  'nav_collection':  { en:'Collection',       ar:'المجموعة' },
  'nav_process':     { en:'How it works',      ar:'كيف نعمل' },
  'nav_planner':     { en:'Room planner',      ar:'مخطط الغرفة' },
  'nav_quote':       { en:'Get a quote',       ar:'اطلب عرض سعر' },

  /* hero */
  'hero_eyebrow':    { en:'Modern NC Furniture',           ar:'مودرن إن سي للأثاث' },
  'hero_title':      { en:'Comfort, sculpted.',            ar:'راحة، منحوتة.' },
  'hero_lead':       { en:'Sofas, beds and armchairs for homes that slow down.', ar:'كنب وأسرّة وكراسي لمنازل تنبض بالهدوء.' },
  'hero_btn':        { en:'Explore the collection',        ar:'استكشف المجموعة' },
  'scroll_cue':      { en:'Scroll',                        ar:'مرّر' },

  /* statement */
  'statement':       { en:'We make pieces you sink into after a long day, in the colour and size that fit your home, so the room feels like it was planned around you.', ar:'نصنع قطعاً تغوص فيها بعد يوم طويل، باللون والحجم المناسبين لمنزلك، لتشعر أن الغرفة صُممت من حولك.' },

  /* collection */
  'coll_eyebrow':    { en:'The collection',        ar:'المجموعة' },
  'coll_title':      { en:'Browse by category.',    ar:'تصفّح حسب الفئة.' },
  'coll_sub':        { en:'Tap a category to explore pieces.', ar:'اضغط على فئة لاستكشاف القطع.' },
  'back':            { en:'Back to categories',    ar:'العودة إلى الفئات' },

  /* process */
  'proc_eyebrow':    { en:'How it works',          ar:'كيف نعمل' },
  'proc_title':      { en:'From idea to living room.', ar:'من الفكرة إلى غرفة المعيشة.' },
  'step1_title':     { en:'Choose a piece',        ar:'اختر قطعة' },
  'step1_desc':      { en:'Browse the collection and pick the shape you love.', ar:'تصفّح المجموعة واختر الشكل الذي يعجبك.' },
  'step2_title':     { en:'Plan your room',        ar:'خطط لغرفتك' },
  'step2_desc':      { en:'Enter your room size and try pieces in the playground below.', ar:'أدخل حجم غرفتك وجرّب القطع في الملعب أدناه.' },
  'step3_title':     { en:'Get your quote',        ar:'احصل على عرضك' },
  'step3_desc':      { en:'Send your plan on WhatsApp and we reply with prices and options.', ar:'أرسل خطتك عبر واتساب ونرد عليك بالأسعار والخيارات.' },

  /* planner */
  'plan_eyebrow':    { en:'Room playground',       ar:'ملعب الغرفة' },
  'plan_title':      { en:'Design your room!',     ar:'صمم غرفتك!' },
  'plan_desc':       { en:'Type your real room size, drop in furniture and move it around. Everything is to scale.', ar:'أدخل حجم غرفتك الحقيقي، أضف الأثاث وحرّكه. كل شيء بالمقياس الصحيح.' },
  'plan_room':       { en:'1. Room size',          ar:'١. حجم الغرفة' },
  'plan_width':      { en:'Width',                 ar:'العرض' },
  'plan_length':     { en:'Length',                ar:'الطول' },
  'plan_floor':      { en:'2. Floor & walls',      ar:'٢. الأرضية والجدران' },
  'plan_add':        { en:'3. Add furniture',      ar:'٣. أضف أثاثاً' },
  'plan_note':       { en:'★ = we make it. Other pieces help you plan the space.', ar:'★ = من صنعنا. القطع الأخرى تساعدك في تخطيط المساحة.' },
  'plan_error':      { en:'The 3D playground needs WebGL, which this browser has turned off.', ar:'الملعب ثلاثي الأبعاد يحتاج WebGL، وهو معطّل في هذا المتصفح.' },
  'stage_hint':      { en:'Drag furniture to move · drag the floor to spin · pinch or ＋/－ to zoom', ar:'اسحب الأثاث للتحريك · اسحب الأرضية للدوران · قرّب أو ＋/－ للتكبير' },
  'turn':            { en:'Turn',       ar:'دوران' },
  'copy':            { en:'Copy',       ar:'نسخ' },
  'remove':          { en:'Remove',     ar:'حذف' },
  'undo':            { en:'Undo',       ar:'تراجع' },
  'clear_room':      { en:'Clear room', ar:'مسح الغرفة' },
  'copy_link':       { en:'Copy plan link', ar:'نسخ رابط الخطة' },
  'send_quote':      { en:'Send my plan for a quote', ar:'أرسل خطتي لعرض سعر' },

  /* mood */
  'mood_title':      { en:'Made for slow evenings.', ar:'صُنعت للأمسيات الهادئة.' },
  'mood_desc':       { en:'Every piece starts with how you want to sit, sleep and gather.', ar:'كل قطعة تبدأ من طريقة جلوسك ونومك واجتماعك.' },

  /* footer */
  'footer_title':    { en:"Let's make your room happen.", ar:'لنحوّل غرفتك إلى واقع.' },
  'footer_msg':      { en:'Message us',     ar:'راسلنا' },

  /* categories (dynamic — used by page.js t('cat.'+type)) */
  'cat.Corner sofa': { en:'Corner Sofas',   ar:'كنب زاوية' },
  'cat.Sofa':        { en:'Sofas',          ar:'كنبات' },
  'cat.Bed':         { en:'Beds',           ar:'أسرّة' },
  'cat.Dining':      { en:'Dining',         ar:'طاولات طعام' },
  'cat.Table':       { en:'Tables',         ar:'طاولات' },
  'cat.Chair':       { en:'Chairs',         ar:'كراسي' },
  'cat.Storage':     { en:'Storage',        ar:'تخزين' },
  'cat.Lighting':    { en:'Lighting',       ar:'إضاءة' },
  'cat.Outdoor':     { en:'Outdoor',        ar:'أثاث خارجي' },
  'cat.Other':       { en:'Other',          ar:'أخرى' },
};

let lang = localStorage.getItem('mnc-lang') || 'en';

export function currentLang(){ return lang; }

export function t(key){
  const e = dict[key];
  return e ? (e[lang] || e.en) : key;
}

export function applyLang(newLang){
  if(newLang) lang = newLang;
  localStorage.setItem('mnc-lang', lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if(val !== key) el.textContent = val;
  });

  /* update lang button text */
  const btn = document.getElementById('langBtn');
  if(btn) btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
}

export function initI18n(){
  const btn = document.getElementById('langBtn');
  if(btn){
    btn.addEventListener('click', () => {
      lang = lang === 'en' ? 'ar' : 'en';
      applyLang();
    });
  }
  applyLang();
}
