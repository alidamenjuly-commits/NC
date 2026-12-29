import {loadContent} from './config.js'

// Opening screen: stays up until the 3D sofa has drawn its first frame, so the couch never pops in half-loaded.
const loader=document.getElementById('loader'),bar=document.getElementById('loadBar'),count=document.getElementById('loadCount')
let shown=0,closed=false
document.documentElement.classList.add('is-loading')
function progress(p){
 p=Math.max(shown,Math.min(1,p));shown=p
 if(bar)bar.style.transform=`scaleX(${p})`
 if(count)count.textContent=Math.round(p*100)
}
function closeLoader(){
 if(closed)return;closed=true
 progress(1)
 setTimeout(()=>{
  loader?.classList.add('done')
  document.documentElement.classList.remove('is-loading')
  setTimeout(()=>loader?.remove(),900)
 },250)
}
// Never trap visitors on a slow connection: after 10 s show the page; the sofa fades in when it arrives.
setTimeout(closeLoader,10000)
// The model download is ~90% of the wait; the last 10% is building the scene.
progress(0.03)
// Real download progress drives the bar; this slow creep only keeps it alive while the 3D engine itself loads.
const creep=setInterval(()=>{if(closed||shown>=0.85)return clearInterval(creep);progress(shown+(0.85-shown)*0.04)},120)

async function start(){
 try {
  const {initHero}=await import('./hero.js')
  await initHero(p=>progress(0.03+p*0.87))
  progress(0.95)
  const viewer=document.querySelector('.viewer')
  await new Promise(resolve=>{
   const check=()=>viewer.classList.contains('ready')?resolve():requestAnimationFrame(check)
   check()
  })
  closeLoader()
 } catch(error){
  console.warn('3D sofa unavailable',error)
  const photo=document.getElementById('heroPhoto')
  const content=await loadContent()
  photo.onload=()=>{photo.hidden=false;closeLoader()}
  photo.onerror=closeLoader
  photo.src=content.photos.hero || 'media/hero.webp'
  document.getElementById('sofa3d').hidden=true
  document.getElementById('swatches').hidden=true
  document.querySelector('.turn').hidden=true
 }
}
start()
