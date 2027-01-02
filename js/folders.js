import { esc, productUrl } from './config.js'
import { ar, localPiece } from './arabic.js'

const categories = [
  ['couches', 'Couches', 'كنب', /sofa|couch|sectional|كنب|صوفا|زاوية/i],
  ['beds', 'Beds', 'أسرّة', /bed|سرير|أسرّة|أسرة/i],
  ['chairs', 'Armchairs', 'كراسي', /chair|كرسي|كراسي/i],
  ['ottomans', 'Ottomans', 'بوفات', /ottoman|pouf|بوف/i],
  ['benches', 'Benches', 'مقاعد', /bench|مقعد|مقاعد/i],
  ['tables', 'Tables', 'طاولات', /table|طاول/i],
  ['other', 'Other pieces', 'قطع أخرى', /./]
]

export function folderFor(product) {
  return categories.find(([, , , pattern]) => pattern.test(product.type))?.[0] || 'other'
}

function pieceCount(n) {
  if (!ar()) return n + (n === 1 ? ' piece' : ' pieces')
  return n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتان' : n + (n <= 10 ? ' قطع' : ' قطعة')
}

function productCard(product) {
  const p = localPiece(product)
  const url = productUrl(p.id)
  return `<article class="card">
    <a class="card-img" href="${url}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></a>
    <div class="card-meta">
      <a class="card-title" href="${url}">
        <p class="type">${esc(p.type)}${p.price ? ' · ' + esc(p.price) : ''}</p>
        <h3>${esc(p.name)}</h3>
      </a>
      <a class="card-arrow" href="${url}" aria-label="${esc(p.name)}">${ar() ? '↖' : '↗'}</a>
    </div>
  </article>`
}

function folderCard({ id, title, items }) {
  return `<a class="album" href="#collection/${id}">
    <img src="${esc(items[0].image)}" alt="" loading="lazy">
    <span class="album-caption">
      <span><strong>${title}</strong><small>${pieceCount(items.length)}</small></span>
      <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1zM2 9h20"/>
      </svg>
    </span>
  </a>`
}

export function initFolders(products) {
  const section = document.querySelector('#collection')
  const heading = section.querySelector('h2')
  const summary = section.querySelector('.muted')
  const back = section.querySelector('.all-folders')
  const grid = section.querySelector('#track')
  const groups = categories.map(([id, en, arabic]) => ({
    id, en, arabic, items: products.filter(p => folderFor(p) === id)
  })).filter(group => group.items.length)

  function render() {
    const folders = groups.map(group => ({ ...group, title: ar() ? group.arabic : group.en }))
    const current = folders.find(folder => location.hash === '#collection/' + folder.id)
    back.hidden = !current
    back.textContent = ar() ? '→ كل الفئات' : '← All categories'
    heading.textContent = current?.title || (ar() ? 'تصفّح حسب الفئة' : 'Browse by category')
    summary.textContent = current ? pieceCount(current.items.length)
      : (ar() ? 'اختر فئة لعرض كل القطع.' : 'Choose a category to see every piece.')
    grid.className = current ? 'track' : 'albums'
    grid.innerHTML = current ? current.items.map(productCard).join('') : folders.map(folderCard).join('')
  }

  function navigate() {
    if (!/^#collection(?:\/|$)/.test(location.hash)) return
    render()
    heading.focus({ preventScroll: true })
    section.scrollIntoView({ behavior: 'instant' })
  }

  render()
  if (location.hash.startsWith('#collection/')) navigate()
  window.addEventListener('hashchange', navigate)
  window.addEventListener('languagechange', render)
}
