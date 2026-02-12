import { error } from '@sveltejs/kit'

export async function load({ params }) {
    // console.log("PARAMS", params)
    const slug = params.docs
	try {
		// console.log("IMPORT", `../[...name]/${slug}.svx`)
		const post = await import(`../[docs]/${slug}.svx`)

		return {
			content: post.default,
			meta: post.metadata
		}
	} catch (e) {
        console.error(e)
		error(404, `Could not find ${slug} ${e}`)
	}
}
