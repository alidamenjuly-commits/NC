import { readContent, json } from './_store.js'

// Public: the latest content saved from the admin page (or 404 → site uses its defaults).
export async function GET() {
 try {
  const content = await readContent()
  if (!content) return json({ error: 'nothing saved yet' }, 404)
  return json(content, 200, { 'cache-control': 'public, s-maxage=5, stale-while-revalidate=30' })
 } catch (err) {
  console.error(err)
  return json({ error: 'storage not set up' }, 503)
 }
}
