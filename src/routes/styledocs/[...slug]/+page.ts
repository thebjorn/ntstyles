import { error } from '@sveltejs/kit';

export async function load({ params }) {
    try {
        // Load the post
        const docs = await import.meta.glob(`../../docsrc/**/*.svx`);
        // console.log("DOCS", JSON.stringify(docs, null, 2))
        const match = docs[`../../docsrc/${params.slug}.svx`]
        if (!match) {
            console.warn(`Could not find ${params.slug}. Params: ${JSON.stringify(params, null, 2)}
            DOCS: ${JSON.stringify(docs, null, 2)}`)
            throw error(404, `Could not find ${params.slug}`)
        }
        const post = await match()

        return {
            Content: post.default,
            meta: {
                ...post.metadata,
                slug: params.slug,
            },
        };
    } catch (e) {
        console.error(e);
        throw error(404, `Could not find ${params.slug}`);
    }
}