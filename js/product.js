import { folderFor } from './folders.js'
import {tr,ar,localPiece,refresh} from './arabic.js'
import {initI18n} from './i18n.js'
initI18n()
import { loadContent, esc, productUrl, quote, pixel } from './config.js'

const $ = id => document.getElementById(id)
document.addEventListener('click', e => { const b = e.target.closest('[data-quote]'); if (b) { e.preventDefault(); quote(b.dataset.quote) } })
$('year').textContent = new Date().getFullYear()

// Works for both /product.html?id=dune and /p/dune
const id = new URLSearchParams(location.search).get('id') || decodeURIComponent(location.pathname.split('/p/')[1] || '')

loadContent().then(({ products }) => {
 const source=products.find(x=>x.id===id)
 if(!source){$('pd').removeAttribute('aria-busy');$('pd').innerHTML='<a href="./#collection" class="btn btn-accent">'+tr('Back to collection')+'</a>';return}
 pixel('track','ViewContent',{content_ids:[source.id],content_name:source.name,content_type:'product'})
 function render(){
 document.querySelector('.product-back').href = './#collection/' + folderFor(source)
 const p=localPiece(source)
 if (!p) return
 document.title = p.name+' · '+tr('Modern NC Furniture')
 $('pdImg').src = p.image
 $('pdImg').alt = `${p.name} ${p.type.toLowerCase()}`
 $('fullPhoto').src = p.image
 $('fullPhoto').alt = p.name
 $('zoomPhoto').onclick = () => $('photoDialog').showModal()
 $('photoDialog').querySelector('button').onclick = () => $('photoDialog').close()
 $('photoDialog').onclick=e=>{if(e.target === $('photoDialog')) $('photoDialog').close()}
 $('pdType').textContent = p.type
 $('pdName').textContent = p.name
 if (p.price) { $('pdPrice').textContent = p.price; $('pdPrice').hidden = false }
 $('pdDesc').textContent = p.description || `The ${p.name} ${p.type.toLowerCase()}. Message us for fabrics, colours, sizes and price.`
 const msg = ar()? "مرحباً، أودّ معرفة سعر "+p.name+" والألوان والمقاسات المتوفرة.\n"+location.origin+"/p/"+p.id : `Hello Modern NC, I am interested in the ${p.name} ${p.type.toLowerCase()}. Can you send me the price and options?\n${location.origin}/p/${p.id}`
 $('pdAsk').dataset.quote = msg
 $('navAsk').dataset.quote = msg
 $('pd').removeAttribute('aria-busy')


 $('more').innerHTML = products.filter(x => x.id !== p.id).sort((a,b) => Number(b.type === source.type) - Number(a.type === source.type)).slice(0, 4).map(localPiece).map(x => `
  <article class="card">
   <a class="card-img" href="${productUrl(x.id)}"><img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy"></a>
   <div class="card-meta"><a href="${productUrl(x.id)}"><h3>${esc(x.name)}</h3><p class="type">${esc(x.type)}</p></a></div>
  </article>`).join('')
}
 render();window.addEventListener('languagechange',render)
})
