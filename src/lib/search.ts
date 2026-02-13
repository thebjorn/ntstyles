/**
 * AI-powered semantic search using OpenAI embeddings
 */

type DocEmbedding = {
    slug: string
    title: string
    category: string
    embedding: number[]
}

type SearchResult = {
    slug: string
    title: string
    category: string
    score: number
}

let doc_embeddings: DocEmbedding[] = []


/**
 * Load pre-computed document embeddings from server
 */
export const load_embeddings = async (): Promise<void> => {
    const response = await fetch('/embeddings.json')
    if (!response.ok) {
        throw new Error('Failed to load embeddings')
    }
    doc_embeddings = await response.json()
}


/**
 * Compute cosine similarity between two vectors
 */
const cosine_similarity = (a: number[], b: number[]): number => {
    let dot = 0
    let mag_a = 0
    let mag_b = 0
    
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i]
        mag_a += a[i] * a[i]
        mag_b += b[i] * b[i]
    }
    
    return dot / (Math.sqrt(mag_a) * Math.sqrt(mag_b))
}


/**
 * Search documents using semantic similarity
 */
export const search_docs = async (query: string, limit = 10): Promise<SearchResult[]> => {
    if (!query.trim()) {
        return []
    }
    
    if (doc_embeddings.length === 0) {
        console.warn('Embeddings not loaded yet')
        return []
    }
    
    // Get query embedding from server
    const response = await fetch('/api/embed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
    })
    
    if (!response.ok) {
        console.error('Failed to get query embedding')
        return []
    }
    
    const { embedding: query_embedding } = await response.json()
    
    if (!query_embedding) {
        console.error('No embedding returned')
        return []
    }
    
    // Compute similarities and rank
    const results = doc_embeddings
        .map(doc => ({
            slug: doc.slug,
            title: doc.title,
            category: doc.category,
            score: cosine_similarity(query_embedding, doc.embedding)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
    
    return results
}


/**
 * Check if embeddings are loaded
 */
export const is_ready = (): boolean => {
    return doc_embeddings.length > 0
}
