import Index from './flexsearch'
// import posts.json
import posts from '../routes/search.json/posts.json'

let posts_index: Index


export function create_doc_index(data: unknown[]) {
    // create the posts index
    posts_index = new Index({ tokenize: 'forward' })

    data.forEach((post, i) => {
        // index the title and content together
        const item = `${post.title} ${post.content}`
        // add the item to the index 👍️
        posts_index && posts_index.add(i, item)
    })

    return posts_index
}


export function search_posts_index(term: string) {
    const match = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const results = posts_index.search(match)
    return results
        .map(i => posts[i])
        .map(({slug, title, content}) => ({
            slug,
            title: replaceTextWithMarker(title, match),
            content: getMatches(content, match)
        }))
}

function getMatches(text: string, searchTerm: string, limit = 1) {
    // create dynamic regex 😎
    const regex = new RegExp(searchTerm, 'gi')
    // word indexes
    const indexes = []
    // matches count
    let matches = 0
    // current match in loop
    let match

    while ((match = regex.exec(text)) !== null && matches < limit) {
        // push that shit
        indexes.push(match.index)
        // increment matches
        matches++
    }

    // take the word index...
    return indexes.map((index) => {
        // go back 20 characters
        const start = index - 20
        // go forward 80 characters
        const end = index + 80
        // yoink the text
        const excerpt = text.substring(start, end).trim()
        // return excerpt 🤝
        return `...${replaceTextWithMarker(excerpt, searchTerm)}...`
    })
}

function replaceTextWithMarker(text: string, match: string) {
    // create dynamic regex 😎
    const regex = new RegExp(match, 'gi')
    // preserves the text casing 🤙
    return text.replaceAll(regex, (match) => `<mark>${match}</mark>`)
}
