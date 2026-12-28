// ====== EDIT THESE ======
// WhatsApp number with country code, digits only, e.g. '96170123456'.
// Leave empty and quote buttons will copy the message and open Instagram instead.
export const PHONE = ''
export const INSTAGRAM = 'https://www.instagram.com/modern_nc_furniture/'
// Meta (Facebook/Instagram) Pixel ID for ads, digits only. Leave empty to turn tracking off.
export const META_PIXEL_ID = ''

// What the site shows before anything is saved from /admin.
export const DEFAULT_CONTENT = {
 products: [
  { id: 'dune',    name: 'Dune',    type: 'Corner sofa', price: '', description: '', image: 'media/dune.webp' },
  { id: 'olive',   name: 'Olive',   type: 'Sofa',        price: '', description: '', image: 'media/olive.webp' },
  { id: 'petal',   name: 'Petal',   type: 'Bed',         price: '', description: '', image: 'media/petal.webp' },
  { id: 'cloud',   name: 'Cloud',   type: 'Corner sofa', price: '', description: '', image: 'media/cloud.webp' },
  { id: 'caramel', name: 'Caramel', type: 'Sofa',        price: '', description: '', image: 'media/caramel.webp' },
  { id: 'loft',    name: 'Loft',    type: 'Corner sofa', price: '', description: '', image: 'media/loft.webp' },
  { id: 'arc',     name: 'Arc',     type: 'Sofa',        price: '', description: '', image: 'media/arc.webp' },
  { id: 'haven',   name: 'Haven',   type: 'Corner sofa', price: '', description: '', image: 'media/haven.webp' },
 ],
 photos: { mood1: 'media/lounge.webp', mood2: 'media/sleep.webp' },
}
// ========================

// Latest content saved in the admin dashboard, or the defaults above.
let contentPromise
export function loadContent() {
 contentPromise ??= fetch('/api/content', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .catch(() => null)
  .then(c => (c && Array.isArray(c.products) ? { ...DEFAULT_CONTENT, ...c, photos: { ...DEFAULT_CONTENT.photos, ...(c.photos || {}) } } : DEFAULT_CONTENT))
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
 el.textContent = text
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
