import {get_svx_paths} from './server-utils.ts'
import type {LayoutServerLoad} from './$types'

/**
 * Load all the .svx files in the docs directory and return
 * the metadata for each file as an array of objects.
 */
export const load: LayoutServerLoad = async () => {
    // get all the svx files in the docs directory
    const pages = await get_svx_paths('./styledocs')

    // console.log("PAGES", JSON.stringify(pages, null, 2))

    return {
        pages,
        workspace_root: process.cwd().replace(/\\/g, '/'),
    }
}
