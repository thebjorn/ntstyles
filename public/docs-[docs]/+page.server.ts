import type { Post } from '$routes/mdsvextypes.ts'

export async function load({ fetch }) {
	const response = await fetch('api/posts')
	// console.log("RESPONSE", await response.body?.getReader().read())
	const posts: Post[] = await response.json()
	// const posts = []
	// console.log("POSTS", posts)
	return { posts }
}
