import { quote, loadContent, esc, productUrl, pixel } from './config.js'
import { t, currentLang } from './i18n.js'

const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ── word-mask split helper ── */
export function split(el) {
 if (!el) return []
 if (el.dataset.split) return el.querySelectorAll('.wi')
 /* skip split for elements with data-manual (hero h1 with <br>/<em>) */
 if (el.hasAttribute('data-manual')) { el.dataset.split = 1; return el.querySelectorAll('.wi').length ? el.querySelectorAll('.wi') : wrapDirect(el) }
 el.dataset.split = 1
 const walk = node => {
  for (const child of [...node.childNodes]) {
   if (child.nodeType === 3) {
    const frag = document.createDocumentFragment()
    child.textContent.split(/(\s+)/).forEach(part => {
     if (!part) return
     if (/^\s+$/.test(part)) { frag.append(' '); return }
     const w = document.createElement('span'); w.className = 'w'
     const i = document.createElement('span'); i.className = 'wi'; i.textContent = part
     w.append(i); frag.append(w)
    })
    child.replaceWith(frag)
   } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child)
  }
 }
 walk(el)
 return el.querySelectorAll('.wi')
}

function wrapDirect(el) {
 const walk = node => {
  for (const child of [...node.childNodes]) {
   if (child.nodeType === 3) {
    const frag = document.createDocumentFragment()
    child.textContent.split(/(\s+)/).forEach(part => {
     if (!part) return
     if (/^\s+$/.test(part)) { frag.append(' '); return }
     const w = document.createElement('span'); w.className = 'w'
     const i = document.createElement('span'); i.className = 'wi'; i.textContent = part
     w.append(i); frag.append(w)
    })
    child.replaceWith(frag)
   } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child)
  }
 }
 walk(el)
 return el.querySelectorAll('.wi')
}

/* ── category thumb map (uses first product image in each category) ── */
const CAT_THUMBS = {
 'Corner sofa': 'media/dune.webp',
 'Sofa':        'media/olive.webp',
 'Bed':         'media/sleep.webp',
 'Dining':      'media/lounge.webp',
 'Table':       'media/arc.webp',
 'Chair':       'media/caramel.webp',
 'Storage':     'media/cloud.webp',
 'Lighting':    'media/petal.webp',
 'Outdoor':     'media/haven.webp',
}

export function initPage() {
 gsap.registerPlugin(ScrollTrigger)

 /* smooth scroll via Lenis */
 let lenis = null
 if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
 }
 $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const target = document.querySelector(a.getAttribute('href'))
  if (!target) return
  e.preventDefault()
  lenis ? lenis.scrollTo(target, { duration: 1.6 }) : target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
 }))

 /* quote buttons */
 document.addEventListener('click', e => { const b = e.target.closest('[data-quote]'); if (b) { e.preventDefault(); quote(b.dataset.quote) } })
 $('#year').textContent = new Date().getFullYear()

 /* meta pixel */
 pixel()

 /* ── COLLECTION: category folders ── */
 const categoriesEl  = $('#categories')
 const categoryView  = $('#categoryView')
 const trackEl       = $('#track')
 const backBtn       = $('#backBtn')
 const categoryTitle = $('#categoryTitle')

 loadContent().then(content => {
  /* group products by type */
  const grouped = {}
  content.products.forEach(p => {
   const type = p.type || 'Other'
   if (!grouped[type]) grouped[type] = []
   grouped[type].push(p)
  })

  /* render category cards */
  const cats = Object.keys(grouped)
  categoriesEl.innerHTML = cats.map(cat => {
   const first = grouped[cat][0]
   const thumb = first.image || CAT_THUMBS[cat] || 'media/hero.webp'
   const count = grouped[cat].length
   const label = t('cat.' + cat) || cat
   return `<div class="cat-card" data-cat="${esc(cat)}">
    <img src="${esc(thumb)}" alt="${esc(label)}" loading="lazy">
    <div class="cat-overlay">
     <h3>${esc(label)}</h3>
     <span class="cat-count">${count} ${count === 1 ? 'piece' : 'pieces'}</span>
    </div>
   </div>`
  }).join('')

  /* animate category cards on appear */
  if (!reduce) ScrollTrigger.batch('.cat-card', { start: 'top 92%', once: true, onEnter: els => gsap.fromTo(els, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', overwrite: true }) })

  /* category click → show products */
  categoriesEl.addEventListener('click', e => {
   const card = e.target.closest('.cat-card')
   if (!card) return
   const cat = card.dataset.cat
   showCategory(cat, grouped[cat])
  })

  /* back button */
  backBtn.addEventListener('click', () => {
   categoryView.hidden = true
   categoriesEl.hidden = false
   ScrollTrigger.refresh()
  })

  function showCategory(cat, products) {
   categoriesEl.hidden = true
   categoryView.hidden = false
   const label = t('cat.' + cat) || cat
   categoryTitle.textContent = label

   trackEl.innerHTML = products.map((p, i) => `
    <article class="card">
     <a class="card-img" href="${productUrl(p.id)}"><img src="${esc(p.image)}" alt="${esc(p.name)} ${esc(p.type).toLowerCase()}" loading="lazy"></a>
     <div class="card-meta">
      <a href="${productUrl(p.id)}"><span class="idx">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.name)}</h3><p class="type">${esc(p.type)}${p.price ? ' · ' + esc(p.price) : ''}</p></a>
      <button data-quote="Hello Modern NC, I am interested in the ${esc(p.name)} ${esc(p.type).toLowerCase()}. Can you send me the price and options?" aria-label="Ask about ${esc(p.name)}">↗</button>
     </div>
    </article>`).join('')

   /* scroll to the section */
   const section = $('#collection')
   if (lenis) lenis.scrollTo(section, { duration: 1 })
   else section.scrollIntoView({ behavior: 'smooth' })

   /* animate cards in */
   if (!reduce) {
    gsap.fromTo('.category-view .card', { y: 40, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
   }
   ScrollTrigger.refresh()
  }

  /* mood images */
  const [m1, m2] = $$('.mood-img img')
  if (content.photos?.mood1) m1.src = content.photos.mood1
  if (content.photos?.mood2) m2.src = content.photos.mood2

  ScrollTrigger.refresh()
 })

 /* ── progress bar + nav show/hide ── */
 gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
 const nav = $('#nav')
 ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => {
  const y = self.scroll()
  nav.classList.toggle('solid', y > 80)
  nav.classList.toggle('hide', self.direction === 1 && y > 400)
 } })

 /* ── marquee ── */
 const track2 = $('#marquee')
 if (track2) {
  track2.innerHTML += track2.innerHTML
  const loop = gsap.to(track2, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
  if (!reduce) ScrollTrigger.create({ onUpdate: self => {
   const v = self.getVelocity()
   gsap.to(loop, { timeScale: (v < 0 ? -1 : 1) * Math.min(6, 1 + Math.abs(v) / 400), duration: 0.2, overwrite: true })
   gsap.to(loop, { timeScale: v < 0 ? -1 : 1, duration: 1.2, delay: 0.2 })
  } })
  else loop.pause()
 }

 /* ── statement word scrub ── */
 const st = $('#statement')
 if (st) {
  st.innerHTML = st.textContent.split(' ').map(w => `<span class="word">${w}</span>`).join(' ')
  if (!reduce) gsap.to('#statement .word', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true } })
 }

 /* ── h2 split reveals ── */
 $$('h2.split').forEach(h => {
  const words = split(h)
  if (reduce || !words.length) return
  gsap.from(words, { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } })
 })

 /* ── process line + steps ── */
 const path = $('#stepsPath')
 if (path) {
  const len = path.getTotalLength()
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
  gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps-wrap', start: 'top 80%', end: 'bottom 60%', scrub: true } })
 }
 if (!reduce) gsap.from('.steps li', { y: 90, opacity: 0, rotate: (i) => [-4, 2, -2][i], duration: 1, stagger: 0.15, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.steps', start: 'top 80%' } })

 /* ── planner pop-in ── */
 if (!reduce) {
  gsap.from('.planner-head .eyebrow', { scale: 0, rotate: -20, duration: 0.8, ease: 'back.out(3)', scrollTrigger: { trigger: '.planner', start: 'top 75%' } })
  gsap.from('.panel .group', { x: -60, opacity: 0, rotate: -3, duration: 0.8, stagger: 0.12, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.planner-app', start: 'top 80%' } })
  gsap.from('.stage', { scale: 0.92, opacity: 0, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.planner-app', start: 'top 80%' } })
  gsap.from('.planner-actions .btn', { y: 30, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(2)', scrollTrigger: { trigger: '.planner-actions', start: 'top 92%' } })
 }

 /* ── mood clip + parallax ── */
 $$('.mood-img').forEach(box => {
  if (reduce) { box.style.clipPath = 'none'; return }
  gsap.to(box, { clipPath: 'inset(0% 0% 0% 0% round 30px)', ease: 'none', scrollTrigger: { trigger: box, start: 'top 90%', end: 'top 35%', scrub: true } })
  const img = box.querySelector('img')
  if (img) gsap.fromTo(img, { yPercent: -10, scale: 1.15 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } })
 })
 if (!reduce) {
  gsap.from('.mood-copy p', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.mood-copy', start: 'top 85%' } })
  gsap.from('.footer-cta, .footer-logo', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: '.footer-cta', start: 'top 92%' } })
 }

 /* ── magnetic buttons ── */
 if (!reduce && matchMedia('(pointer: fine)').matches) $$('.magnetic').forEach(btn => {
  const x = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'elastic.out(1,.4)' }), y = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'elastic.out(1,.4)' })
  btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.4) })
  btn.addEventListener('pointerleave', () => { x(0); y(0) })
 })

 addEventListener('load', () => ScrollTrigger.refresh())
 return { lenis }
}
