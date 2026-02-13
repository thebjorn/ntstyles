import { json } from '@sveltejs/kit'
import embeddings from './embeddings.json'

export const prerender = true

export async function GET() {
    return json(embeddings)
}
