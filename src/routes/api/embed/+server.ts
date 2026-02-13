import { json } from '@sveltejs/kit'
import { env } from '$env/dynamic/private'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ request }) => {
    const { query } = await request.json()
    
    if (!query || typeof query !== 'string') {
        return json({ error: 'Query is required' }, { status: 400 })
    }
    
    if (!env.OPENAI_API_KEY) {
        return json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }
    
    try {
        const response = await fetch('https://api.openai.com/v1/embeddings', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'text-embedding-3-small',
                input: query
            })
        })
        
        if (!response.ok) {
            const error = await response.text()
            console.error('OpenAI API error:', error)
            return json({ error: 'Failed to generate embedding' }, { status: 500 })
        }
        
        const result = await response.json()
        
        return json({ 
            embedding: result.data[0].embedding 
        })
    } catch (err) {
        console.error('Embedding error:', err)
        return json({ error: 'Internal server error' }, { status: 500 })
    }
}
