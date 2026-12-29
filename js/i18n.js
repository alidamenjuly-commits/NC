import {tr,ar,localPiece,refresh} from './arabic.js'
/* ── i18n: English / Arabic toggle ──────────────────────── */

const dict = {
  /* nav */
  'nav_collection':  { en:'Collection',       ar:'المجموعة' },
  'nav_process':     { en:'How it works',      ar:'كيف نعمل' },
  'nav_planner':     { en:'Room planner',      ar:'مخطط الغرفة' },
  'nav_quote':       { en:'Get a quote',       ar:'اطلب عرض سعر' },

  /* hero */
  'hero_eyebrow':    { en:'Modern NC Furniture',           ar:'مودرن إن سي للأثاث' },
  'hero_title':      { en:'Furniture for real living.',            ar:'أثاث لحياة أجمل.' },
  'hero_lead':       { en:'Discover sofas, armchairs and thoughtful accents tailored to your home.', ar:'اكتشف الكنب والكراسي وقطع الأثاث التي تناسب منزلك.' },
  'hero_btn':        { en:'Explore the collection',        ar:'استكشف المجموعة' },
  'scroll_cue':      { en:'Scroll',                        ar:'مرّر' },

  /* statement */
  'statement':       { en:'We make pieces you sink into after a long day, in the colour and size that fit your home, so the room feels like it was planned around you.', ar:'نصنع قطعاً تغوص فيها بعد يوم طويل، باللون والحجم المناسبين لمنزلك، لتشعر أن الغرفة صُممت من حولك.' },

  /* collection */
  'coll_eyebrow':    { en:'The collection',        ar:'المجموعة' },
  'coll_title':      { en:'Find your next piece.',    ar:'اختر قطعتك القادمة.' },
  'coll_sub':        { en:'Explore the latest furniture and request colours, sizes and prices.', ar:'اكتشف أحدث قطع الأثاث واستفسر عن الألوان والمقاسات والأسعار.' },
  'back':            { en:'Back to categories',    ar:'العودة إلى الفئات' },

  /* process */
  'proc_eyebrow':    { en:'How it works',          ar:'كيف نعمل' },
  'proc_title':      { en:'From idea to living room.', ar:'من الفكرة إلى غرفة المعيشة.' },
  'step1_title':     { en:'Choose a piece',        ar:'اختر قطعة' },
  'step1_desc':      { en:'Browse the collection and pick the shape you love.', ar:'تصفّح المجموعة واختر الشكل الذي يعجبك.' },
  'step2_title':     { en:'Plan your room',        ar:'خطط لغرفتك' },
  'step2_desc':      { en:'Enter your room size and try pieces in the playground below.', ar:'أدخل أبعاد الغرفة وجرّب توزيع الأثاث في المخطط أدناه.' },
  'step3_title':     { en:'Get your quote',        ar:'احصل على عرضك' },
  'step3_desc':      { en:'Send your plan and we reply with prices and options.', ar:'أرسل لنا تصميمك لنردّ عليك بالأسعار والخيارات المتاحة.' },

  /* planner */
  'plan_eyebrow':    { en:'Room playground',       ar:'مخطط الغرفة التفاعلي' },
  'plan_title':      { en:'Design your room!',     ar:'صمم غرفتك!' },
  'plan_desc':       { en:'Type your real room size, drop in furniture and move it around. Everything is to scale.', ar:'أدخل أبعاد غرفتك ثم أضف القطع وحرّكها لمعاينة توزيع الأثاث بمقياس الرسم.' },
  'plan_room':       { en:'1. Room size',          ar:'١. حجم الغرفة' },
  'plan_width':      { en:'Width',                 ar:'العرض' },
  'plan_length':     { en:'Length',                ar:'الطول' },
  'plan_floor':      { en:'2. Floor & walls',      ar:'٢. الأرضية والجدران' },
  'plan_add':        { en:'3. Add furniture',      ar:'٣. أضف أثاثاً' },
  'plan_note':       { en:'★ = we make it. Other pieces help you plan the space.', ar:'★ = من صنعنا. القطع الأخرى تساعدك في تخطيط المساحة.' },
  'plan_error':      { en:'The 3D playground needs WebGL, which this browser has turned off.', ar:'تعذّر عرض المخطط ثلاثي الأبعاد في هذا المتصفح.' },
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
  'all_pieces': {en:'All pieces', ar:'كل القطع'},
  'show_more': {en:'View more pieces', ar:'عرض المزيد'},
  'cat.Armchair': {en:'Armchairs', ar:'كراسي بذراعين'},
  'cat.Ottoman': {en:'Ottomans', ar:'بوف'},
  'cat.Bench': {en:'Benches', ar:'مقاعد'},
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

let lang = document.documentElement.lang==='ar'?'ar':'en'

export function currentLang(){ return lang; }

export function t(key){
  const e = dict[key];
  return e ? (e[lang] || e.en) : key;
}

export function applyLang(newLang){
  if(newLang) lang = newLang;
  try{localStorage.setItem('mnc-lang', lang)}catch{}

  const html = document.documentElement;
  html.lang = lang;
  html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if(val !== key && !el.dataset.originalMarkup){ el.dataset.originalMarkup=el.innerHTML }
    if(val!==key){if(lang==='en' && el.dataset.originalMarkup?.includes('<em>')) el.innerHTML=el.dataset.originalMarkup;else el.textContent=val}
  });

  /* update lang button text */
  const hero = document.querySelector('[data-i18n=hero_title]');
  if(hero && lang === 'en') hero.innerHTML = 'Furniture for<br><em>real living.</em>';
  refresh(); html.classList.remove("translating"); window.dispatchEvent(new Event('languagechange'));
  const btn = document.getElementById('langBtn');
  if(btn) btn.textContent = lang === 'ar' ? 'الإنجليزية' : 'العربية';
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

window.addEventListener('pageshow',event=>{
 if(!event.persisted)return
 let saved
 try{saved=localStorage.getItem('mnc-lang')}catch{return}
 if((saved==='en'||saved==='ar')&&saved!==lang)applyLang(saved)
})
