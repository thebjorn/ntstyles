
// get handler that reads svg from disk and returns it as a string

import { readFile } from "fs/promises"

export async function GET({ url }) {
    const svg = await readFile(`../../static/ikn/${url.pathname}`, 'utf8')
    return new Response(svg)
}

