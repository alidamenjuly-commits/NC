/* ── i18n: English / Arabic toggle ──────────────────────── */

const dict = {
  /* nav */
  'nav.collection':  { en:'Collection',       ar:'المجموعة' },
  'nav.planner':     { en:'Room Planner',      ar:'مخطط الغرفة' },
  'nav.contact':     { en:'Contact',           ar:'تواصل معنا' },

  /* hero */
  'hero.eyebrow':    { en:'Crafted for Modern Living',  ar:'صُنعت للحياة العصرية' },
  'hero.title':      { en:'Furniture That Speaks Elegance', ar:'أثاث ينطق بالأناقة' },
  'hero.lead':       { en:'Discover curated pieces designed to transform your space into a sanctuary of style and comfort.', ar:'اكتشف قطعاً مختارة بعناية لتحويل مساحتك إلى واحة من الأناقة والراحة.' },
  'hero.cta':        { en:'Explore Collection',   ar:'استكشف المجموعة' },
  'hero.scroll':     { en:'Scroll',               ar:'مرّر' },

  /* marquee */
  'marquee':         { en:'Modern NC Furniture',   ar:'مودرن إن سي للأثاث' },

  /* statement */
  'statement':       { en:'We believe your home should tell your story — through pieces that blend artistry, comfort, and timeless design.', ar:'نؤمن أن منزلك يجب أن يحكي قصتك — من خلال قطع تمزج بين الفن والراحة والتصميم الخالد.' },

  /* collection */
  'col.eyebrow':     { en:'The Collection',        ar:'المجموعة' },
  'col.title':       { en:'Explore by Category',   ar:'استكشف حسب الفئة' },
  'col.back':        { en:'Back to Categories',    ar:'العودة إلى الفئات' },

  /* process */
  'proc.title':      { en:'How It Works',          ar:'كيف نعمل' },
  'proc.s1.title':   { en:'Browse & Choose',       ar:'تصفّح واختر' },
  'proc.s1.desc':    { en:'Explore our curated collection and find pieces that match your vision.', ar:'استكشف مجموعتنا المختارة وابحث عن القطع التي تناسب رؤيتك.' },
  'proc.s2.title':   { en:'Customise',             ar:'خصّص' },
  'proc.s2.desc':    { en:'Use our room planner to see how items fit your space perfectly.', ar:'استخدم مخطط الغرفة لترى كيف تتناسب القطع مع مساحتك.' },
  'proc.s3.title':   { en:'Delivered to You',      ar:'توصيل إليك' },
  'proc.s3.desc':    { en:'Professional delivery and setup, ensuring every detail is perfect.', ar:'توصيل وتركيب احترافي لضمان كل التفاصيل.' },

  /* planner */
  'plan.eyebrow':    { en:'Interactive',           ar:'تفاعلي' },
  'plan.title':      { en:'Room Planner',          ar:'مخطط الغرفة' },
  'plan.desc':       { en:'Drag, drop and arrange furniture in your room. Set your room dimensions and see everything to scale.', ar:'اسحب وأسقط ورتب الأثاث في غرفتك. حدد أبعاد الغرفة وشاهد كل شيء بالمقياس.' },

  /* mood */
  'mood.eyebrow':    { en:'Our Philosophy',        ar:'فلسفتنا' },
  'mood.title':      { en:'Designed for Life',     ar:'مصمم للحياة' },
  'mood.desc':       { en:'Every piece in our collection is chosen for its blend of beauty, durability, and everyday comfort.', ar:'كل قطعة في مجموعتنا مختارة لمزيجها من الجمال والمتانة والراحة اليومية.' },

  /* footer */
  'foot.title':      { en:'Let\'s Create Your Space', ar:'لنصنع مساحتك' },
  'foot.wa':         { en:'WhatsApp Us',           ar:'راسلنا عبر واتساب' },
  'foot.ig':         { en:'Instagram',             ar:'إنستغرام' },
  'foot.credit':     { en:'Modern NC Furniture — Crafted with care.', ar:'مودرن إن سي للأثاث — صُنع بعناية.' },

  /* product page */
  'pd.quote':        { en:'Request Quote',         ar:'اطلب عرض سعر' },
  'pd.share':        { en:'Share',                 ar:'مشاركة' },
  'pd.more':         { en:'More from the Collection', ar:'المزيد من المجموعة' },

  /* categories (dynamic) */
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
