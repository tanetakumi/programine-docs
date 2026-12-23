import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'

// ページの一覧。programine-tickets が問い合わせに案内するページを選ぶのに読む。
export const GET: APIRoute = async () => {
  const docs = await getCollection('docs', ({ id }) => id !== 'index' && id !== '404')
  return Response.json(docs.map(({ id, data }) => ({ path: id, title: data.title, description: data.description ?? '' })))
}
