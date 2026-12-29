const nav=document.querySelector('.nav')
const menu=nav.querySelector('nav')
const toggle=document.createElement('button')
toggle.className='menu-toggle'
menu.id='site-links'
toggle.setAttribute('aria-controls',menu.id)
nav.append(toggle)
const arabic=()=>document.documentElement.lang==='ar'
function openMenu(open){
 nav.classList.toggle('expanded',open)
 toggle.setAttribute('aria-expanded',String(open))
 toggle.setAttribute('aria-label',arabic()?(open?'إغلاق القائمة':'القائمة'):(open?'Close menu':'Menu'))
}
toggle.onclick=()=>{const show=!nav.classList.contains('expanded');openMenu(show);if(show)menu.querySelector('a').focus({preventScroll:true})}
document.addEventListener('click',e=>{if(!toggle.contains(e.target))openMenu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('expanded')){openMenu(false);toggle.focus()}
})
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))openMenu(false)})
const small=matchMedia('(max-width:1000px)')
small.onchange=()=>openMenu(false)
const panel=document.querySelector('.panel')
const groups=[...document.querySelectorAll('.panel .group')]
const choices=document.createElement('div')
choices.className='group-picker'
panel?.prepend(choices)
function select(i){
 groups.forEach((group,j)=>{
  group.classList.toggle('active',i===j)
  choices.children[j].setAttribute('aria-pressed',String(i===j))
 })
}
groups.forEach((group,i)=>{
 const b=document.createElement('button')
 group.id='settings-'+i
 b.setAttribute('aria-controls',group.id)
 b.onclick=()=>select(i)
 choices.append(b)
})
select(0)
function localize(){
 openMenu(false)
 groups.forEach((group,i)=>choices.children[i].textContent=(arabic()?['المقاسات','الألوان','الأثاث']:['Room size','Finishes','Furniture'])[i])
}
localize()
window.addEventListener('languagechange',localize)


