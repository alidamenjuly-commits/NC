// Storage helpers on Vercel Blob. Files starting with "_" are not public endpoints.
import { put, list, del } from '@vercel/blob'
import { createHash, timingSafeEqual } from 'node:crypto'

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', ...headers } })
export { json }

export function authorized(request) {
 const expected = process.env.ADMIN_PASSWORD
 if (!expected) return false
 const given = request.headers.get('x-admin-password') || ''
 const a = createHash('sha256').update(given).digest(), b = createHash('sha256').update(expected).digest()
 return timingSafeEqual(a, b)
}

// Each save is a new file, so the site never sees a stale cached copy.
export async function readContent() {
 const { blobs } = await list({ prefix: 'content/' })
 if (!blobs.length) return null
 blobs.sort((x, y) => new Date(y.uploadedAt) - new Date(x.uploadedAt))
 const res = await fetch(blobs[0].url, { cache: 'no-store' })
 return res.ok ? res.json() : null
}

export async function saveContent(content) {
 const blob = await put(`content/${Date.now()}.json`, JSON.stringify(content), { access: 'public', addRandomSuffix: true, contentType: 'application/json' })
 // Keep the last 20 versions, delete older ones.
 const { blobs } = await list({ prefix: 'content/' })
 blobs.sort((x, y) => new Date(y.uploadedAt) - new Date(x.uploadedAt))
 const old = blobs.slice(20).map(b => b.url)
 if (old.length) await del(old)
 return blob.url
}

export async function saveImage(name, body, contentType) {
 const blob = await put(`images/${name}`, body, { access: 'public', addRandomSuffix: true, contentType })
 return blob.url
}
