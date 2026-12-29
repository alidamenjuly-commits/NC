import './finishes.js'
import { initPage } from './page.js'
import { initI18n } from './i18n.js'

initI18n()
initPage()
if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger)
const section = document.getElementById('planner')
let started=false
async function startPlanner(){
 if(started) return
 started=true
 try { const { initPlanner }=await import('./planner.js'); initPlanner() }
 catch(err){ console.error(err); document.getElementById('plannerError').hidden=false }
}
if(location.hash.startsWith('#plan=')){ startPlanner(); section.scrollIntoView() }
else if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{ if(entries.some(e=>e.isIntersecting)){io.disconnect();startPlanner()} },{rootMargin:'500px'})
 io.observe(section)
}else startPlanner()

const nav=document.querySelector('#nav')
function updateNav(){nav.classList.toggle('solid',scrollY>70)}
addEventListener('scroll',updateNav,{passive:true});updateNav()
