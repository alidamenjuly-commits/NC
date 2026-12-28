import { loadContent, esc, productUrl, quote, pixel } from './config.js'

const $ = id => document.getElementById(id)
document.addEventListener('click', e => { const b = e.target.closest('[data-quote]'); if (b) { e.preventDefault(); quote(b.dataset.quote) } })
$('year').textContent = new Date().getFullYear()

// Works for both /product.html?id=dune and /p/dune
const id = new URLSearchParams(location.search).get('id') || decodeURIComponent(location.pathname.split('/p/')[1] || '')

loadContent().then(({ products }) => {
 const p = products.find(x => x.id === id) || products[0]
 if (!p) return
 document.title = `${p.name} ${p.type} · Modern NC Furniture`
 $('pdImg').src = p.image
 $('pdImg').alt = `${p.name} ${p.type.toLowerCase()}`
 $('pdType').textContent = p.type
 $('pdName').textContent = p.name
 if (p.price) { $('pdPrice').textContent = p.price; $('pdPrice').hidden = false }
 $('pdDesc').textContent = p.description || `The ${p.name} ${p.type.toLowerCase()}. Message us for fabrics, colours, sizes and price.`
 const msg = `Hello Modern NC, I am interested in the ${p.name} ${p.type.toLowerCase()}. Can you send me the price and options?\n${location.origin}/p/${p.id}`
 $('pdAsk').dataset.quote = msg
 $('navAsk').dataset.quote = msg
 $('pd').removeAttribute('aria-busy')
 pixel('track', 'ViewContent', { content_ids: [p.id], content_name: p.name, content_type: 'product' })

 $('more').innerHTML = products.filter(x => x.id !== p.id).slice(0, 4).map(x => `
  <article class="card">
   <a class="card-img" href="${productUrl(x.id)}"><img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy"></a>
   <div class="card-meta"><a href="${productUrl(x.id)}"><h3>${esc(x.name)}</h3><p class="type">${esc(x.type)}</p></a></div>
  </article>`).join('')
})
