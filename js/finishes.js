import {loadContent} from './config.js'
async function start(){
 try {
  const {initHero}=await import('./hero.js')
  await initHero()
 } catch(error){
  console.warn('3D sofa unavailable',error)
  const photo=document.getElementById('heroPhoto')
  const content=await loadContent()
  photo.onload=()=>{photo.hidden=false}
  photo.src=content.photos.hero || 'media/hero.webp'
  document.getElementById('sofa3d').hidden=true
  document.getElementById('swatches').hidden=true
  document.querySelector('.turn').hidden=true
 }
}
start()
