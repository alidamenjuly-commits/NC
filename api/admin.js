import { authorized, readContent, saveContent, json } from './_store.js'

const text = (v, max) => String(v ?? '').slice(0, max).trim()
const imageUrl = v => { const s = text(v, 500); return /^(https:\/\/[\w.-]+\.blob\.vercel-storage\.com\/|media\/)[\w./%-]+$/.test(s) ? s : '' }

function clean(input) {
 const seen = new Set()
 const products = (Array.isArray(input?.products) ? input.products : []).slice(0, 60).map(p => {
  let id = text(p.id, 40).toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'piece'
  while (seen.has(id)) id += '-2'
  seen.add(id)
  return { id, nameAr:text(p.nameAr,60),descriptionAr:text(p.descriptionAr,1200), name: text(p.name, 60) || 'Untitled', type: text(p.type, 40), price: text(p.price, 40), description: text(p.description, 1200), image: imageUrl(p.image) }
 }).filter(p => p.image)
 const photos = { hero: imageUrl(input?.photos?.hero), mood1: imageUrl(input?.photos?.mood1), mood2: imageUrl(input?.photos?.mood2) }
 return { catalogVersion: 2, products, photos, savedAt: new Date().toISOString() }
}

export async function POST(request) {
 if (!process.env.ADMIN_PASSWORD) return json({ error: 'ADMIN_PASSWORD is not set in Vercel' }, 500)
 if (!authorized(request)) return json({ error: 'Wrong password' }, 401)
 let body
 try { body = await request.json() } catch { return json({ error: 'Bad request' }, 400) }
 try {
  if (body.action === 'login') return json({ ok: true, content: await readContent() })
  if (body.action === 'save') {
   const content = clean(body.content)
   if (!content.products.length) return json({ error: 'Add at least one product with a photo' }, 400)
   await saveContent(content)
   return json({ ok: true, content })
  }
  return json({ error: 'Unknown action' }, 400)
 } catch (err) {
  console.error(err)
  return json({ error: 'Storage error. Is the Blob store connected to this project?' }, 500)
 }
}
