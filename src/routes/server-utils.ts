import * as fs from "fs";
// import * as path from "path";
import {default as removeMd } from 'remove-markdown';

interface DocMetadata {
    metadata: {
        title: string
        icon: string
        loc: string
    }
}

type DocMetadataOrPromise = DocMetadata | (() => Promise<DocMetadata>)


interface PathData {
    path: string
    loc: string
}


const is_development = () => import.meta.env.DEV
const __filename = () => import.meta.url
// const __dirname = path.dirname(__filename())


const path_to_url = (path: string) => {
    let url = path.replace('/+page.svx', '')
    if (url.startsWith('./')) url = url.slice(2)
    return url
}

const slug = (path: string) => path.slice('./docsrc/'.length).replace(/\.svx$/, '')

const category = (path: string) => path.split('/')[2]


/**
 * Get all the .svx files in the `path` directory and return
 * the metadata for each file as an array of objects.
 * @param path
 * @returns
 */
export async function get_svx_paths(path: string): Promise<Record<string, PathData>> {
    let res: Record<string, PathData> = {}
    const search_index = []

    const paths = import.meta.glob('./docsrc/**/*.svx')
    const filenames = Object.keys(paths)

    for (const pth in paths) {
        // console.log("PTH", pth)
        const fobj = await (typeof paths[pth] === 'function' ? paths[pth]() : paths[pth]) as DocMetadata
        let pathdata = {pth, slug: slug(pth), category: category(pth), prev: '', next: ''}
        const idx = filenames.findIndex(p => p === pth)
        
        if (idx > 0) pathdata.prev = filenames[idx - 1].replace('./docsrc', 'styledocs').replace(/\.svx$/, '')
        if (idx < filenames.length - 1) pathdata.next = filenames[idx + 1].replace('./docsrc', 'styledocs').replace(/\.svx$/, '')


        if (fobj && typeof fobj === 'object' && 'metadata' in fobj) {
            // console.log("METADATA", metadata.metadata)
            // res[fobj.metadata.loc] = {...fobj.metadata, ...pathdata}
            res[pth.slice('./docsrc/'.length)] = {...fobj.metadata, ...pathdata}

            if (is_development()) {
                const search_data = { ...fobj.metadata, ...pathdata }
                const src_fname = search_data.pth
                const content = removeMd(fs.readFileSync(
                    'src/routes/' + src_fname,
                    {encoding: 'utf-8'}
                ))
                search_data.content = content.replace(/\r/g, '')
                search_index.push(search_data)
            }
        }
    }
    if (is_development()) {
        const start = Date.now()
        // write the search index to ./search.json/posts.json
        fs.writeFile(
            // path.join(__dirname, './search.json/posts.json'),
            './src/routes/search.json/posts.json',
            JSON.stringify(search_index, null, 2),
            {encoding: 'utf-8', flag: 'w', EOL: '\n'},
            (err) => {
                if (err) console.error(err)
                // console.log("CB:", err)
            }

        )
        // console.log("time:", Date.now() - start)
    }
    return res
}
