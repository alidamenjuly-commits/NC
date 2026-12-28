import { authorized, saveImage, json } from './_store.js'

const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }

// Admin only: body is the raw image (the admin page shrinks it to WebP first).
export async function POST(request) {
 if (!authorized(request)) return json({ error: 'Wrong password' }, 401)
 const type = (request.headers.get('content-type') || '').split(';')[0]
 if (!TYPES[type]) return json({ error: 'Only WebP, JPG or PNG images' }, 415)
 const body = await request.arrayBuffer()
 if (!body.byteLength || body.byteLength > 4 * 1024 * 1024) return json({ error: 'Image must be under 4 MB' }, 413)
 const name = (new URL(request.url).searchParams.get('name') || 'photo').toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 40) || 'photo'
 try {
  return json({ url: await saveImage(`${name}.${TYPES[type]}`, body, type) })
 } catch (err) {
  console.error(err)
  return json({ error: 'Storage error. Is the Blob store connected to this project?' }, 500)
 }
}
