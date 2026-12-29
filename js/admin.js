import { DEFAULT_CONTENT, esc, mergeCatalog } from './config.js'

const $ = id => document.getElementById(id)
let password = sessionStorage.getItem('ncAdmin') || ''
let content = null
let dirty = false

const slug = s => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'piece'
const toast = t => { const el = $('toast'); el.textContent = t; el.classList.add('in'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('in'), 2800) }

async function api(path, body, type = 'application/json') {
 const res = await fetch(path, { method: 'POST', headers: { 'content-type': type, 'x-admin-password': password }, body: type === 'application/json' ? JSON.stringify(body) : body })
 const data = await res.json().catch(() => ({}))
 if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong (' + res.status + ')'), { status: res.status })
 return data
}

/* ---------- login ---------- */
async function login() {
 const data = await api('/api/admin', { action: 'login' })
 sessionStorage.setItem('ncAdmin', password)
 content = mergeCatalog(data.content)
 content.photos ??= { ...DEFAULT_CONTENT.photos }
 $('login').hidden = true
 $('app').hidden = false
 render()
}
$('loginForm').addEventListener('submit', async e => {
 e.preventDefault()
 password = $('pw').value
 $('loginErr').textContent = ''
 try { await login() } catch (err) { $('loginErr').textContent = err.status === 401 ? 'Wrong password.' : err.message }
})
if (password) login().catch(() => { sessionStorage.removeItem('ncAdmin'); password = '' })

/* ---------- editing ---------- */
function setDirty(v) {
 dirty = v
 $('publish').disabled = !v
 $('status').textContent = v ? 'Unpublished changes' : 'All changes are live'
 $('status').className = 'status ' + (v ? 'dirty' : 'ok')
}
addEventListener('beforeunload', e => { if (dirty) e.preventDefault() })

function render() {
 const ps = content.products
 $('count').textContent = `(${ps.length})`
 $('products').innerHTML = ps.map((p, i) => `
  <article class="item" data-i="${i}">
   <div class="photo ${p.image ? '' : 'missing'}" data-photo="product" title="Click to change photo">
    ${p.image ? `<img src="${esc(p.image)}" alt="">` : '<b>Add a photo</b>'}<span>Change photo</span>
   </div>
   <div class="fields">
    <label>Name<input data-f="name" value="${esc(p.name)}" maxlength="60"></label>
    <div class="row2">
     <label>Type<input data-f="type" value="${esc(p.type)}" list="types" maxlength="40"></label>
     <label>Price (optional)<input data-f="price" value="${esc(p.price)}" placeholder="e.g. $1,200" maxlength="40"></label>
    </div>
    <label>الاسم بالعربية<input dir="rtl" data-f="nameAr" maxlength="60" value="${esc(p.nameAr)}"></label>
<label>الوصف بالعربية<textarea dir="rtl" data-f="descriptionAr" maxlength="1200">${esc(p.descriptionAr)}</textarea></label>
<label>Description (optional)<textarea data-f="description" rows="3" maxlength="1200">${esc(p.description)}</textarea></label>
   </div>
   <div class="tools">
    <button class="btn small" data-act="up" ${i ? '' : 'disabled'} aria-label="Move earlier">↑</button>
    <button class="btn small" data-act="down" ${i < ps.length - 1 ? '' : 'disabled'} aria-label="Move later">↓</button>
    <button class="btn small" data-act="link" ${p.isNew ? 'disabled title="Publish first"' : ''}>Copy ad link</button>
    <button class="btn small danger grow" data-act="delete">Delete</button>
   </div>
  </article>`).join('') + '<button class="add" id="addProduct">+ Add a piece</button>'

 const labels = { hero: 'Fallback photo when 3D is unavailable', mood1: 'Large photo 1', mood2: 'Large photo 2' }
 $('photos').innerHTML = Object.keys(labels).map(k => `
  <article class="item" data-k="${k}">
   <div class="photo" data-photo="site"><img src="${esc(content.photos[k])}" alt=""><span>Change photo</span></div>
   <div class="fields"><b>${labels[k]}</b></div>
  </article>`).join('')
}

$('products').addEventListener('input', e => {
 const f = e.target.dataset.f
 if (!f) return
 const p = content.products[+e.target.closest('.item').dataset.i]
 p[f] = e.target.value
 if (f === 'name' && p.isNew) p.id = slug(p.name)
 setDirty(true)
})

$('products').addEventListener('click', async e => {
 if (e.target.id === 'addProduct') {
  content.products.push({ id: 'piece-' + Date.now().toString(36), name: '', type: 'Sofa', price: '', description: '', image: '', isNew: true })
  render(); setDirty(true)
  document.querySelector('.item:last-of-type input')?.focus()
  return
 }
 const btn = e.target.closest('[data-act]')
 const item = e.target.closest('.item')
 if (!item) return
 const i = +item.dataset.i, ps = content.products
 if (btn) {
  const act = btn.dataset.act
  if (act === 'up' && i > 0) [ps[i - 1], ps[i]] = [ps[i], ps[i - 1]]
  else if (act === 'down' && i < ps.length - 1) [ps[i + 1], ps[i]] = [ps[i], ps[i + 1]]
  else if (act === 'delete') { if (!confirmDelete(ps[i])) return; ps.splice(i, 1) }
  else if (act === 'link') { const url = location.origin + '/p/' + ps[i].id; try { await navigator.clipboard.writeText(url); toast('Copied: ' + url) } catch { prompt('Ad link for this piece:', url) } return }
  render(); setDirty(true)
  return
 }
 if (e.target.closest('[data-photo]')) pickPhoto(item, url => { ps[i].image = url })
})
$('photos').addEventListener('click', e => {
 const item = e.target.closest('.item')
 if (item && e.target.closest('[data-photo]')) pickPhoto(item, url => { content.photos[item.dataset.k] = url })
})

// Deleting asks first; it only takes effect on the website after Publish.
function confirmDelete(p) { return window.confirm(`Remove "${p.name || 'this piece'}"? It disappears from the website when you publish.`) }

/* ---------- photos ---------- */
function pickPhoto(item, apply) {
 const input = $('file')
 input.value = ''
 input.onchange = async () => {
  const file = input.files[0]
  if (!file) return
  const box = item.querySelector('.photo')
  box.classList.add('busy')
  try {
   const blob = await shrink(file)
   const name = slug(item.querySelector('[data-f="name"]')?.value || item.dataset.k || 'photo')
   const { url } = await api('/api/upload?name=' + encodeURIComponent(name), blob, blob.type)
   apply(url)
   render(); setDirty(true)
   toast('Photo uploaded. Press Publish to put it live.')
  } catch (err) {
   toast(err.message)
   box.classList.remove('busy')
  }
 }
 input.click()
}

// Resize to max 1800px and convert to WebP (JPEG where the browser can't make WebP).
async function shrink(file) {
 const bmp = await createImageBitmap(file)
 const scale = Math.min(1, 1800 / Math.max(bmp.width, bmp.height))
 const c = document.createElement('canvas')
 c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
 c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
 const make = (type, q) => new Promise(r => c.toBlob(r, type, q))
 let out = await make('image/webp', 0.85)
 if (!out || out.type !== 'image/webp') out = await make('image/jpeg', 0.86)
 return out
}

/* ---------- publish ---------- */
$('publish').addEventListener('click', async () => {
 const missing = content.products.findIndex(p => !p.image)
 if (missing >= 0) return toast(`"${content.products[missing].name || 'New piece'}" needs a photo first.`)
 const unnamed = content.products.findIndex(p => !p.name.trim())
 if (unnamed >= 0) return toast('Every piece needs a name.')
 $('publish').disabled = true
 $('status').textContent = 'Publishing…'
 try {
  const data = await api('/api/admin', { action: 'save', content: { ...content, products: content.products.map(({ isNew, ...p }) => p) } })
  content = structuredClone(data.content)
  render(); setDirty(false)
  toast('Published! The website is updated.')
 } catch (err) {
  toast(err.message)
  setDirty(true)
 }
})
