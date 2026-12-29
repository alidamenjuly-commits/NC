import {tr,ar,localPiece,refresh} from './arabic.js'
import { quote, loadContent, esc, productUrl, pixel } from './config.js'
import { t, currentLang } from './i18n.js'

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
export function initPage() {
 const $ = s => document.querySelector(s)
 const filters = $('#categories'), track = $('#track'), more = $('#showMore'), count = $('#resultsCount')
 let products = [], active = 'all', limit = 12
 const labels = { all: ['All pieces','كل القطع'], sofas: ['Sofas','كنب'], chairs: ['Armchairs','كراسي بذراعين'], accents: ['Ottomans & accents','بوف وإكسسوارات'], beds: ['Beds','أسرّة'], others: ['Other','أخرى'] }
 const group = p => /sofa|sectional/i.test(p.type) ? 'sofas' : /chair/i.test(p.type) ? 'chairs' : /ottoman|bench|table/i.test(p.type) ? 'accents' : /bed/i.test(p.type) ? 'beds' : 'others'
 const label = k => labels[k][currentLang() === 'ar' ? 1 : 0]
 const selected = () => active === 'all' ? products : products.filter(p => group(p) === active)
 function render() {
  const arabic = currentLang() === 'ar'
  filters.innerHTML = Object.keys(labels).filter(k => k === 'all' || products.some(p => group(p) === k)).map(k => `<button class="filter-tab" type="button" data-filter="${k}" aria-pressed="${k===active}">${label(k)}</button>`).join('')
  const list = selected()
  track.innerHTML = list.slice(0,limit).map(localPiece).map(p => {
   const type = t('cat.'+p.type) === 'cat.'+p.type ? p.type : t('cat.'+p.type)
   const isWide = group(p) === 'sofas' && p.image.includes('media/collection/');
   const isPromo = /media\/collection\/(arched|flower|petal|curved|layered|round-storage|tufted)/.test(p.image)
   return `<article class="card">
     <a class="card-img ${isPromo ? 'promo-image' : ''} ${isWide ? 'landscape-image' : ''}" href="${productUrl(p.id)}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></a>
     <div class="card-meta"><a class="card-title" href="${productUrl(p.id)}"><p class="type">${esc(type)}${p.price ? ' · '+esc(p.price) : ''}</p><h3>${esc(p.name)}</h3></a><a class="card-arrow" href="${productUrl(p.id)}" aria-label="${arabic?"تفاصيل":"Details"} ${esc(p.name)}">↗</a></div>
    </article>`
  }).join('')
  count.textContent = arabic ? list.length+(list.length>=3&&list.length<=10?' قطع':' قطعة') : list.length+' '+(list.length === 1 ? 'piece' : 'pieces')
  more.hidden = list.length <= limit
  more.textContent = t('show_more')
 }
 filters.addEventListener('click',e=>{
  const btn=e.target.closest('[data-filter]')
  if(!btn) return
  active=btn.dataset.filter; limit=12; render()
  filters.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})
 })
 more.addEventListener('click',()=>{ limit+=12; render() })
 window.addEventListener('languagechange',render)
 document.addEventListener('click', e => { const b=e.target.closest('[data-quote]'); if(b){e.preventDefault();quote(ar()?"مرحباً، أودّ الاستفسار عن الأثاث المتوفر لديكم.":b.dataset.quote)} })
 $('#year').textContent = new Date().getFullYear()
 pixel()
 loadContent().then(content => {
  products=content.products; render()

  const [m1,m2]=document.querySelectorAll('.mood-img img')
  if(content.photos.mood1 && m1) m1.src=content.photos.mood1
  if(content.photos.mood2 && m2) m2.src=content.photos.mood2
 })
}
