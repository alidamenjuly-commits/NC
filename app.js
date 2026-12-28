const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
let ar=document.documentElement.lang==='ar',group='',color=1;
const t=s=>s.split('|')[+ar]||s.split('|')[0],safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const tones=['Black|أسود','Greige|غريج','Beige|بيج','Gray|رمادي'],hex=['#202020','#b1a697','#dfcdb3','#898989'];
const id=new URLSearchParams(location.search).get('id')||location.pathname.split('/p/')[1]?.split('/')[0],detail=!$('#hero');
const link=p=>'product.html?id='+encodeURIComponent(p.id),pic=p=>'<div class="photo"><img loading="lazy" src="'+safe(p.img)+'" alt="'+safe(t(p.name))+'"></div>';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20 20 4M4 4h16v16"/></svg>';
const folder='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6q0-2 2-2h6l3 3h7q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z"/></svg>';
let current,plan=[],selected=-1,W=4,H=4;
function quote(msg){window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg),'_blank','noopener')}
function draw(){
document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
$('#lang').textContent=ar?'English':'العربية';
all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
document.title=t('Modern NC Furniture |مودرن إن سي للأثاث');
if(detail){product();return}
$('#hero img').alt=t('Greige sofa in warm daylight|كنبة غريج في ضوء النهار');
$('#caption').innerHTML='<a href="'+link(catalog[0])+'">'+safe(t(catalog[0].name))+'　↗</a>';
$('#folders').innerHTML=Object.keys(groups).filter(k=>catalog.some(p=>p.group===k)).map(k=>'<button data-group="'+k+'" aria-controls="items">'+pic(catalog.find(p=>p.group===k))+'<div class="row"><h3>'+t(groups[k])+'</h3>'+folder+'</div></button>').join('');
all('[data-group]').forEach(b=>b.onclick=()=>{group=b.dataset.group;gallery();$('#items').scrollIntoView({block:'start'})});gallery();planner()
}
function gallery(){
all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group));
$('#items').innerHTML=group?'<div class="row wide"><h3>'+t(groups[group])+'</h3><button id="close">'+t('Close ×|إغلاق ×')+'</button></div>'+catalog.filter(p=>p.group===group).map(p=>'<a href="'+link(p)+'">'+pic(p)+'<div class="row"><h3>'+safe(t(p.name))+'</h3>'+arrow+'</div></a>').join(''):'';
if(group)$('#close').onclick=()=>{group='';gallery();$('#collection').scrollIntoView()}
}
function product(){
current=catalog.find(p=>p.id===id);
if(!current){$('main').innerHTML='<div class="block"><a href="index.html#collection">'+t('Piece unavailable. Browse collection|القطعة غير متوفرة. تصفح المجموعة')+'</a></div>';return}
let p=current,n=safe(t(p.name));document.title=t(p.name)+' · Modern NC';
$('main').innerHTML=`<section class="detail" data-product="${p.id}"><button id="large"><img src="${safe(p.img)}" alt="${n}"></button><div><a href="index.html#collection">← ${t(groups[p.group])}</a><h1>${n}</h1><p>${safe(t(p.description||'Choose a preferred colour for your inquiry. Ask us about fabrics and available sizes.|اختر اللون المفضّل لاستفسارك واسألنا عن الأقمشة والقياسات المتوفرة.'))}</p><div id="tone"></div><div class="options">${tones.map((v,i)=>'<button aria-label="'+t(v)+'" style="background:'+hex[i]+'"></button>').join('')}</div><button class="dark inquiry">${t('Ask for price on WhatsApp ↗|استفسر عن السعر عبر واتساب ↖')}</button><p><a href="index.html?add=${p.id}#plan">${t('Plan it in my room|جرّبها في مخطط غرفتي')}</a></p></div></section><section class="block"><h2>${t('More pieces|قطع أخرى')}</h2><div id="folders">${catalog.filter(x=>x!==p).sort((a,b)=>+(b.group===p.group)-+(a.group===p.group)).slice(0,4).map(x=>'<a href="'+link(x)+'">'+pic(x)+'<h3>'+safe(t(x.name))+'</h3></a>').join('')}</div></section>`;
function choose(i){color=i;$('#tone').textContent=t('Preferred colour · |اللون المفضّل · ')+t(tones[i]);all('.options button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
all('.options button').forEach((b,i)=>b.onclick=()=>choose(i));choose(color);
$('#large').onclick=()=>{$('#zoom img').src=p.img;$('#zoom').showModal()};
$('.inquiry').onclick=()=>quote(t('Can I get a quote for |ممكن عرض سعر لـ ')+t(p.name)+' · '+t(tones[color])+' '+location.href)
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
all('nav a').forEach(a=>{if(!detail)a.setAttribute('href',a.hash);a.onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}});
$('#lang').onclick=()=>{ar=!ar;try{localStorage.ncLang=ar?'ar':'en'}catch{}draw()};
all('.quote').forEach(b=>b.onclick=()=>current?$('.inquiry').click():quote(t('Hello Modern NC, I’d like a furniture quote.|مرحباً، أود الحصول على عرض سعر للأثاث.')));
function planner(){
$('#plan').innerHTML=`<div><h2>${t('Room planner|مخطط الغرفة')}</h2><p>${t('Set your room size in metres. Add a piece and drag it into place. Furniture sizes are approximate.|أدخل قياسات الغرفة بالمتر. أضف قطعة واسحبها إلى مكانها. قياسات الأثاث تقريبية.')}</p>
<div class="options"><label>${t('Width|العرض')} <input type="number" min="2" max="10" step=".1" id="width" value="${W}"></label><label>${t('Length|الطول')} <input type="number" min="2" max="10" step=".1" id="height" value="${H}"></label></div>
<select id="pieces" aria-label="${t('Furniture|الأثاث')}">${catalog.map(p=>'<option value="'+p.id+'">'+t(groups[p.group])+' · '+safe(t(p.name))+'</option>').join('')}</select> <button id="add" class="dark">${t('Add +|إضافة +')}</button>
<div class="options"><button id="rotate">${t('Rotate|تدوير')}</button><button id="remove">${t('Remove|حذف')}</button><button id="clear">${t('Clear room|إفراغ الغرفة')}</button></div><p role="status" id="status"></p><button id="send" class="line">${t('Share plan on WhatsApp|شارك المخطط عبر واتساب')}</button></div><div><div id="room"></div></div>`;
const r=$('#room'),fit=p=>p.w<=W*100&&p.h<=H*100;
function place(b,p){
p.x=Math.max(0,Math.min(W*100-p.w,p.x));p.y=Math.max(0,Math.min(H*100-p.h,p.y));
Object.assign(b.style,{width:p.w/W+'%',height:p.h/H+'%',left:p.x/W+'%',top:p.y/H+'%'})}
function paint(){
r.style.aspectRatio=W+'/'+H;r.style.maxWidth=Math.min(540,500*W/H)+'px';r.style.backgroundSize=50/W+'% '+50/H+'%';r.replaceChildren();
plan.forEach((p,i)=>{let b=document.createElement('button');b.textContent=t(p.name);place(b,p);r.append(b);b.classList.toggle('active',i===selected);
function select(){selected=i;all('#room button').forEach(x=>x.classList.toggle('active',x===b))}
b.onfocus=select;b.onpointerdown=e=>{select();b.setPointerCapture(e.pointerId);let {x,y}=p;b.onpointermove=m=>{if(!b.hasPointerCapture(m.pointerId))return;p.x=x+(m.clientX-e.clientX)*W*100/r.clientWidth;p.y=y+(m.clientY-e.clientY)*H*100/r.clientHeight;place(b,p)}};
b.onkeydown=e=>{let d={ArrowUp:[0,-5],ArrowDown:[0,5],ArrowLeft:[-5,0],ArrowRight:[5,0]}[e.key];if(d){e.preventDefault();p.x+=d[0];p.y+=d[1];place(b,p)}}})}
function warn(){ $('#status').textContent=t('This piece needs more space.|تحتاج القطعة إلى مساحة أكبر.')}
$('#width').onchange=$('#height').onchange=()=>{let a=W,b=H;W=Math.min(10,Math.max(2,+$('#width').value));H=Math.min(10,Math.max(2,+$('#height').value));if(!plan.every(fit)){W=a;H=b;warn()}else $('#status').textContent='';$('#width').value=W;$('#height').value=H;paint()};
$('#add').onclick=()=>{let p={...catalog.find(p=>p.id===$('#pieces').value),x:plan.length*16,y:plan.length*16};if(!fit(p))return warn();$('#status').textContent='';selected=plan.push(p)-1;paint()};
$('#rotate').onclick=()=>{let p=plan[selected];if(!p)return;if(!fit({w:p.h,h:p.w}))return warn();[p.w,p.h]=[p.h,p.w];paint()};
$('#remove').onclick=()=>{if(selected>=0)plan.splice(selected,1);selected=plan.length-1;paint()};
$('#clear').onclick=()=>{plan=[];selected=-1;$('#status').textContent='';paint()};
$('#send').onclick=()=>quote(t('Room quote |عرض سعر لغرفة ')+W+' × '+H+' m\n'+plan.map(p=>t(p.name)+' '+p.w+'×'+p.h+' cm @ '+Math.round(p.x)+','+Math.round(p.y)+' cm').join('\n'));paint()
}
draw();
const added=new URLSearchParams(location.search).get('add');
if(!detail&&catalog.some(p=>p.id===added)){$('#pieces').value=added;$('#add').click()}

if(/^https?:$/.test(location.protocol))fetch('/api/store',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{
 if(!Array.isArray(data?.items))return;
 for(const p of catalog){
 const v=data.items.find(x=>x.id===p.id);if(!v)continue;
 p.name=v.name||p.name;p.description=v.description;if(v.img)p.img=v.img
 }
 if(detail){product();return}
 if(catalog[0].img.startsWith('https://')){
 const img=new Image();img.onload=()=>{$('#hero source')?.remove();$('#hero img').src=img.src};img.src=catalog[0].img
 }
 $('#caption a').textContent=t(catalog[0].name)+' ↗';
 all('[data-group]').forEach(b=>{let p=catalog.find(p=>p.group===b.dataset.group);b.querySelector('img').src=p.img;b.querySelector('img').alt=t(p.name)});
 all('#pieces option').forEach((o,i)=>o.textContent=t(groups[catalog[i].group])+' · '+t(catalog[i].name));gallery()
}).catch(()=>{});
