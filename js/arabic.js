export const ar=()=>document.documentElement.lang==='ar'
const words={
'Modern NC':'مودرن إن سي','Modern NC Furniture':'مودرن إن سي للأثاث','Modern NC Furniture, home':'مودرن إن سي للأثاث، الرئيسية','Modern NC sofa':'كنبة مودرن إن سي','Switch language':'تغيير اللغة','Rotate sofa with left and right arrows or drag':'اسحب الكنبة أو استخدم السهمين لتدويرها','Rotate left':'تدوير لليسار','Rotate right':'تدوير لليمين','Reset view':'إعادة العرض','Fabric colour':'لون القماش','Filter collection':'تصفية المجموعة','Room width':'عرض الغرفة','Room length':'طول الغرفة','Wall colour':'لون الجدار','Room planner':'مخطط الغرفة','Top view':'من الأعلى','3D view':'عرض ثلاثي الأبعاد','Zoom in':'تكبير','Zoom out':'تصغير','Piece colour':'لون القطعة','A curved sofa in a warm living room':'كنبة زاوية زيتونية في غرفة معيشة','Rounded upholstered lounge chairs':'كراسي استرخاء منجّدة','Instagram':'إنستغرام','Collection':'المجموعة','Ask about it':'استفسر عن القطعة','View full image':'عرض الصورة كاملة','Back to collection':'العودة إلى المجموعة','Ask for price & options':'استفسر عن السعر والخيارات','Plan it in my room':'جرّب تخطيط غرفتك','More pieces':'قطع أخرى','Close image':'إغلاق الصورة','m':'م','cm':'سم',
Beige:'بيج',Greige:'بيج رمادي',Gray:'رمادي',Black:'أسود',White:'أبيض',
Orange:'برتقالي',Mint:'نعناعي',Berry:'توتي',Sky:'سماوي',Sun:'أصفر',Lilac:'ليلكي',Cream:'كريمي',Navy:'كحلي',Oak:'بلوط',Walnut:'جوز',
Wood:'خشب',Tiles:'بلاط',Carpet:'سجاد',Dark:'خشب داكن',Bedroom:'غرفة نوم','Living room':'غرفة معيشة',Studio:'استوديو','Big salon':'صالون كبير',
'3-seat sofa':'كنبة ثلاثية','2-seat sofa':'كنبة ثنائية','Corner sofa':'كنبة زاوية',Armchair:'كرسي بذراعين','Double bed':'سرير مزدوج','Single bed':'سرير مفرد','Coffee table':'طاولة وسط','Side table':'طاولة جانبية','Dining set':'طقم سفرة','TV unit':'وحدة تلفاز',Bookshelf:'مكتبة',Wardrobe:'خزانة ملابس',Rug:'سجادة',Plant:'نبتة','Floor lamp':'مصباح أرضي',Dining:'غرف طعام',Storage:'تخزين',Lighting:'إضاءة',Outdoor:'أثاث خارجي',Other:'أخرى',Chair:'كرسي',Sofa:'كنبة',Bed:'سرير',Ottoman:'بوف',Bench:'مقعد طويل',Table:'طاولة',
'That is a full room! Remove something first.':'الغرفة ممتلئة. احذف قطعة أولاً.','This piece is bigger than the room.':'هذه القطعة أكبر من الغرفة.','This piece overlaps another one.':'تتداخل هذه القطعة مع قطعة أخرى.','No free space left, so it is in the middle. Drag things around!':'وضعنا القطعة في الوسط لضيق المساحة. حرّك القطع لتوفير مساحة.','Plan link copied. Anyone with it sees your room.':'نُسخ رابط التصميم. يمكن لمن لديه الرابط معاينة غرفتك.','Could not copy the link.':'تعذّر نسخ الرابط.','Add a sofa, armchair or bed first.':'أضف كنبة أو كرسياً أو سريراً أولاً.','Hello Modern NC! Here is my room plan:':'مرحباً، أودّ طلب عرض سعر لتصميم غرفتي.','Room':'أبعاد الغرفة','Plan':'رابط التصميم','Message copied. Paste it in our Instagram DMs.':'نُسخت الرسالة. الصقها في محادثتنا على إنستغرام.','Send us your request on Instagram.':'أرسل طلبك عبر إنستغرام.'
}
export const tr=s=>ar()?(words[s]??s):s
const pieces={
'cloud-modular-sofa':['كنبة كلاود','كنبة زاوية واسعة بوحدات منجّدة وخطوط عمودية مستديرة.'],
'warm-modular-sofa':['كنبة الوحدات الدافئة','كنبة بلون محايد دافئ مع حواف مستديرة ومساحة للاسترخاء.'],
'olive-sectional':['كنبة زاوية زيتونية','كنبة منخفضة باللون الزيتوني مع مقعد جانبي ممتد.'],
'cream-corner-sofa':['كنبة زاوية كريمية','كنبة واسعة بلون كريمي مع تنجيد مبطّن وتفاصيل مربّعة.'],
'boucle-lounge-chair':['كرسي بوكلِيه','كرسي استرخاء بظهر يحيط بالمقعد وقماش ذي ملمس بارز.'],
'sculpted-armchair':['كرسي منحني الذراعين','كرسي بظهر منحنٍ وأرجل خشبية رفيعة.'],
'cushion-lounge-chair':['كرسي الوسائد','كرسي بوسائد متراصة وأرجل معدنية رفيعة.'],
'rounded-accent-chair':['كرسي مستدير','كرسي مدمج بظهر مستدير وأرجل داكنة.'],
'flower-ottoman-tray':['بوف الزهرة','بوف منجّد على شكل زهرة، يظهر مع صينية للتقديم.'],
'petal-ottoman':['بوف البتلات','بوف دائري بتقسيمات تشبه بتلات الزهور.'],
'tufted-square-ottoman':['بوف مربّع','بوف مبطّن بحواف ناعمة ودرزات مربّعة.'],
'round-storage-ottoman':['بوف دائري للتخزين','بوف بطبقات دائرية وغطاء قابل للإزالة للتخزين الداخلي.'],
'curved-bench':['مقعد منحنٍ','مقعد طويل منجّد بخطوط انسيابية.'],
'layered-bench':['مقعد بطبقات','مقعد صغير بوسائد أفقية متراصة.'],
'arched-side-table':['طاولة جانبية مقوّسة','طاولة جانبية منجّدة على شكل قوس مع فراغ أسفل السطح.'],
dune:['ديون'],olive:['أوليف'],petal:['بيتال'],cloud:['كلاود'],caramel:['كراميل'],loft:['لوفت'],arc:['آرك'],haven:['هافن']}
export function localPiece(p){
 if(!ar())return p
 const [n,d]=pieces[p.id]||[]
 return {...p,type:tr(p.type),name:p.nameAr||(/[ء-ي]/.test(p.name)?p.name:n||p.name),description:p.descriptionAr||(/[ء-ي]/.test(p.description)?p.description:d||'راسلنا لمعرفة الأقمشة والألوان والمقاسات المتاحة والسعر.')}
}
export function refresh(){
 const q=s=>document.querySelector(s)
 for(const el of document.querySelectorAll('.brand span,#reset,.palette button,.unit,.footer-cta a[href],.product-page .nav-links a,#navAsk,#zoomPhoto,.product-back,#pdAsk,.pd-cta .btn-ghost,.pd-more h2,.credit .mark')){
 el.dataset.original??=el.textContent.trim()
 el.textContent=tr(el.dataset.original)
 }
 for(const el of document.querySelectorAll('[aria-label],[title],[alt]')){
 for(const key of ['aria-label','title','alt']){
 const original='data-en-'+key
 if(el.hasAttribute(key)&&words[el.getAttribute(key)])el.setAttribute(original,el.getAttribute(key))
 if(el.hasAttribute(original))el.setAttribute(key,tr(el.getAttribute(original)))
 }}
 if(q('.intro h1')){
 q('.intro h1').innerHTML=ar()?'راحة<br><em>على ذوقك.</em>':'Comfort,<br><em>sculpted.</em>'
 document.title=ar()?'مودرن إن سي للأثاث | كنب وأسرّة وكراسٍ':'Modern NC Furniture | Sofas, beds and armchairs'
 q('footer>small').innerHTML=ar()?'نموذج الكنبة ثلاثي الأبعاد © ٢٠٢١ وايفير · <a href="https://creativecommons.org/licenses/by/4.0/">رخصة المشاع الإبداعي ٤٫٠</a> · عُدّلت الألوان':'3D sofa © 2021 Wayfair · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Colours adapted'
 }
}
