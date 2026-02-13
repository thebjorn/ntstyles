/**
 * Generate embeddings for documentation search
 * 
 * Usage: OPENAI_API_KEY=xxx node scripts/generate-embeddings.js
 * 
 * This script reads posts.json and generates vector embeddings for each
 * document using OpenAI's text-embedding-3-small model.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

if (!OPENAI_API_KEY) {
    console.error('Error: OPENAI_API_KEY environment variable is required')
    console.error('Usage: OPENAI_API_KEY=xxx node scripts/generate-embeddings.js')
    process.exit(1)
}


const generate_embeddings = async () => {
    console.log('Reading posts.json...')
    const posts_path = join(__dirname, '../src/routes/search.json/posts.json')
    const posts = JSON.parse(readFileSync(posts_path, 'utf-8'))
    
    console.log(`Found ${posts.length} documents to embed`)
    
    // Prepare texts for embedding (title + content for each doc)
    const texts = posts.map(p => {
        // Truncate content to avoid token limits (roughly 8000 chars ~= 2000 tokens)
        const content = p.content?.substring(0, 8000) || ''
        return `${p.title}\n${content}`
    })
    
    console.log('Calling OpenAI API...')
    const response = await fetch('https://api.openai.com/v1/embeddings', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'text-embedding-3-small',
            input: texts
        })
    })
    
    if (!response.ok) {
        const error = await response.text()
        console.error('OpenAI API error:', error)
        process.exit(1)
    }
    
    const result = await response.json()
    
    if (!result.data) {
        console.error('Unexpected API response:', result)
        process.exit(1)
    }
    
    console.log(`Received ${result.data.length} embeddings`)
    console.log(`Model: ${result.model}`)
    console.log(`Usage: ${result.usage.total_tokens} tokens`)
    
    // Build embeddings array with metadata
    const embeddings = posts.map((post, i) => ({
        slug: post.slug,
        title: post.title,
        category: post.category,
        embedding: result.data[i].embedding
    }))
    
    // Ensure output directory exists
    const output_dir = join(__dirname, '../src/routes/embeddings.json')
    mkdirSync(output_dir, { recursive: true })
    
    const output_path = join(output_dir, 'embeddings.json')
    writeFileSync(output_path, JSON.stringify(embeddings, null, 2))
    
    console.log(`Wrote embeddings to ${output_path}`)
    console.log(`File size: ${(readFileSync(output_path).length / 1024).toFixed(1)} KB`)
}


generate_embeddings().catch(err => {
    console.error('Failed to generate embeddings:', err)
    process.exit(1)
})
