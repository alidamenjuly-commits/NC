import { initFolders } from './folders.js'
import {ar} from './arabic.js'
import { quote, loadContent, pixel } from './config.js'

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
export function initPage() {
 const $ = s => document.querySelector(s)
 document.addEventListener('click', e => { const b=e.target.closest('[data-quote]'); if(b){e.preventDefault();quote(ar()?"مرحباً، أودّ الاستفسار عن الأثاث المتوفر لديكم.":b.dataset.quote)} })
 $('#year').textContent = new Date().getFullYear()
 pixel()
 loadContent().then(content => {
  initFolders(content.products)

  const [m1,m2]=document.querySelectorAll('.mood-img img')
  if(content.photos.mood1 && m1) m1.src=content.photos.mood1
  if(content.photos.mood2 && m2) m2.src=content.photos.mood2
 })
}
