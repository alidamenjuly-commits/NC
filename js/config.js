import {tr,ar,localPiece,refresh} from './arabic.js'
// ====== EDIT THESE ======
// WhatsApp number with country code, digits only, e.g. '96170123456'.
// Leave empty and quote buttons will copy the message and open Instagram instead.
export const PHONE = ''
export const INSTAGRAM = 'https://www.instagram.com/modern_nc_furniture/'
// Meta (Facebook/Instagram) Pixel ID for ads, digits only. Leave empty to turn tracking off.
export const META_PIXEL_ID = ''

// What the site shows before anything is saved from /admin.
export const NEW_COLLECTION = [
 {
  "id": "cloud-modular-sofa",
  "name": "Cloud modular sofa",
  "type": "Corner sofa",
  "price": "",
  "description": "A generous modular sofa with rounded, vertically channelled upholstery.",
  "image": "media/collection/cloud-modular-sofa.jpg"
 },
 {
  "id": "warm-modular-sofa",
  "name": "Warm modular sofa",
  "type": "Corner sofa",
  "price": "",
  "description": "A softly rounded sectional with a warm neutral finish.",
  "image": "media/collection/warm-modular-sofa.jpg"
 },
 {
  "id": "olive-sectional",
  "name": "Olive sectional",
  "type": "Corner sofa",
  "price": "",
  "description": "A low-profile olive green sectional with a spacious seating arrangement.",
  "image": "media/collection/olive-sectional.jpg"
 },
 {
  "id": "cream-corner-sofa",
  "name": "Cream corner sofa",
  "type": "Corner sofa",
  "price": "",
  "description": "A cream corner sectional with generous seating and quilted detailing.",
  "image": "media/collection/cream-corner-sofa.jpg"
 },
 {
  "id": "boucle-lounge-chair",
  "name": "Bouclé lounge chair",
  "type": "Armchair",
  "price": "",
  "description": "A rounded, enveloping lounge chair with textured upholstery.",
  "image": "media/collection/boucle-lounge-chair.jpg"
 },
 {
  "id": "sculpted-armchair",
  "name": "Sculpted armchair",
  "type": "Armchair",
  "price": "",
  "description": "A softly curved chair with a supportive back and tapered legs.",
  "image": "media/collection/sculpted-armchair.jpg"
 },
 {
  "id": "cushion-lounge-chair",
  "name": "Cushion lounge chair",
  "type": "Armchair",
  "price": "",
  "description": "A sculptural lounge chair with stacked cushions and slim metal legs.",
  "image": "media/collection/cushion-lounge-chair.jpg"
 },
 {
  "id": "rounded-accent-chair",
  "name": "Rounded accent chair",
  "type": "Armchair",
  "price": "",
  "description": "A compact curved accent chair with contrasting legs.",
  "image": "media/collection/rounded-accent-chair.jpg"
 },
 {
  "id": "flower-ottoman-tray",
  "name": "Flower ottoman with tray",
  "type": "Ottoman",
  "price": "",
  "description": "A flower-shaped upholstered ottoman shown with a removable tray.",
  "image": "media/collection/flower-ottoman-tray.jpg"
 },
 {
  "id": "petal-ottoman",
  "name": "Petal ottoman",
  "type": "Ottoman",
  "price": "",
  "description": "A round upholstered ottoman with a petal-like silhouette.",
  "image": "media/collection/petal-ottoman.jpg"
 },
 {
  "id": "tufted-square-ottoman",
  "name": "Tufted square ottoman",
  "type": "Ottoman",
  "price": "",
  "description": "A softly squared upholstered ottoman with stitched panels.",
  "image": "media/collection/tufted-square-ottoman.jpg"
 },
 {
  "id": "round-storage-ottoman",
  "name": "Round storage ottoman",
  "type": "Ottoman",
  "price": "",
  "description": "A stacked-ring upholstered ottoman with a removable lid.",
  "image": "media/collection/round-storage-ottoman.jpg"
 },
 {
  "id": "curved-bench",
  "name": "Curved bench",
  "type": "Bench",
  "price": "",
  "description": "A sculptural curved upholstered bench.",
  "image": "media/collection/curved-bench.jpg"
 },
 {
  "id": "layered-bench",
  "name": "Layered bench",
  "type": "Bench",
  "price": "",
  "description": "A compact upholstered bench with horizontally layered cushions.",
  "image": "media/collection/layered-bench.jpg"
 },
 {
  "id": "arched-side-table",
  "name": "Arched side table",
  "type": "Table",
  "price": "",
  "description": "An upholstered arched side table with an open lower area.",
  "image": "media/collection/arched-side-table.jpg"
 }
]

export const DEFAULT_CONTENT = {
 catalogVersion: 2,
 products: [
  ...NEW_COLLECTION,
  {"id":"beds-cloud","name":"Cloud","nameAr":"كلاود","type":"Bed","image":"media/beds/cloud.webp","price":"","description":""},
  {"id":"beds-haven","name":"Haven","nameAr":"هافن","type":"Bed","image":"media/beds/haven.webp","price":"","description":""},
  {"id":"beds-rest","name":"Rest","nameAr":"ريست","type":"Bed","image":"media/beds/rest.webp","price":"","description":""},
  {"id":"chairs-arc","name":"Arc","nameAr":"آرك","type":"Armchair","image":"media/chairs/arc.webp","price":"","description":""},
  {"id":"chairs-noir","name":"Noir","nameAr":"نوار","type":"Armchair","image":"media/chairs/noir.webp","price":"","description":""},
  {"id":"corners-loft","name":"Loft","nameAr":"لوفت","type":"Corner sofa","image":"media/corners/loft.webp","price":"","description":""},
  {"id":"corners-luna","name":"Luna","nameAr":"لونا","type":"Corner sofa","image":"media/corners/luna.webp","price":"","description":""},
  {"id":"sofas-dune","name":"Dune","nameAr":"ديون","type":"Sofa","image":"media/sofas/dune.webp","price":"","description":""},
  {"id":"sofas-linen","name":"Linen","nameAr":"لينن","type":"Sofa","image":"media/sofas/linen.webp","price":"","description":""},
  { id: 'dune',    name: 'Dune',    type: 'Corner sofa', price: '', description: '', image: 'media/dune.webp' },
  { id: 'olive',   name: 'Olive',   type: 'Sofa',        price: '', description: '', image: 'media/olive.webp' },
  { id: 'petal',   name: 'Petal',   type: 'Bed',         price: '', description: '', image: 'media/petal.webp' },
  { id: 'cloud',   name: 'Cloud',   type: 'Corner sofa', price: '', description: '', image: 'media/cloud.webp' },
  { id: 'caramel', name: 'Caramel', type: 'Sofa',        price: '', description: '', image: 'media/caramel.webp' },
  { id: 'loft',    name: 'Loft',    type: 'Corner sofa', price: '', description: '', image: 'media/loft.webp' },
  { id: 'arc',     name: 'Arc',     type: 'Sofa',        price: '', description: '', image: 'media/arc.webp' },
  { id: 'haven',   name: 'Haven',   type: 'Corner sofa', price: '', description: '', image: 'media/haven.webp' },
 ],
 photos: { hero: 'media/hero.webp', mood1: 'media/collection/olive-sectional.jpg', mood2: 'media/collection/boucle-lounge-chair.jpg' },
}
// ========================

// Preserve published edits. Import this collection once into older saved catalogues.
export function mergeCatalog(content) {
 if (!content || !Array.isArray(content.products)) return structuredClone(DEFAULT_CONTENT)
 const known = new Set(content.products.map(p => p.id))
 const products = content.catalogVersion === 2 ? content.products :
  [...NEW_COLLECTION.filter(p => !known.has(p.id)), ...content.products]
 return { ...DEFAULT_CONTENT, ...content, catalogVersion: 2, products,
  photos: { ...DEFAULT_CONTENT.photos, ...Object.fromEntries(Object.entries(content.photos || {}).filter(([,value]) => Boolean(value))) } }
}
let contentPromise
export function loadContent() {
 contentPromise ??= fetch('/api/content', { cache: 'no-store' })
  .then(r => r.ok ? r.json() : null).catch(() => null).then(mergeCatalog)
 return contentPromise
}

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export const productUrl = id => 'product.html?id=' + encodeURIComponent(id)

// Meta Pixel (only loads when an ID is set).
export function pixel(...args) {
 if (!META_PIXEL_ID) return
 if (!window.fbq) {
  const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments) }
  window._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = []
  const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.append(s)
  window.fbq('init', META_PIXEL_ID)
  window.fbq('track', 'PageView')
 }
 if (args.length) window.fbq(...args)
}

const toastEl = () => document.getElementById('toast')
let toastTimer
export function toast(text) {
 const el = toastEl()
 el.textContent = tr(text)
 el.classList.add('in')
 clearTimeout(toastTimer)
 toastTimer = setTimeout(() => el.classList.remove('in'), 3200)
}

export async function copyText(text) {
 try { await navigator.clipboard.writeText(text); return true } catch { return false }
}

export async function quote(text) {
 pixel('track', 'Contact')
 if (PHONE) { window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); return }
 const ok = await copyText(text)
 window.open(INSTAGRAM, '_blank', 'noopener')
 toast(ok ? 'Message copied. Paste it in our Instagram DMs.' : 'Send us your request on Instagram.')
}
