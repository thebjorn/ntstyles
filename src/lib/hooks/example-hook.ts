// import { printCode} from '@mizchi/svelte-printer'
// import {parse } from 'svelte/compiler'


// function report_line(html: string, pos: number) {
//     const line = html.slice(0, pos).split('\n').length
//     return `line ${line}`
// }

// export function parse_example(html: string) {
//     console.log('typeof window', typeof window)
//     const start = html.indexOf('%start-example')
//     if (start === -1) {
//         return html;
//     }
//     const end = html.indexOf('%end-example')
//     if (end === -1) {
//         console.error(`
//             Found %start-example, but no %end-example:
//             ${report_line(html, start)}
//             ${html.slice(start-10, start+80)}
//                       ^^^^^^^^^^^^^^
//             `)
//         return html;
//     }
//     const before = html.slice(0, start)
//     const after = html.slice(end + '%end-example'.length)
//     let example = html.slice(start + '%start-example</p>'.length, end).trim()
//     example = example.replace(/>\s*</g, '>\n    <')
//     // const formatted = format(example, "    ")
//     // const ast = parse(example)
//     // console.log('ast', ast)
//     // const formatted = printCode(ast)
//     const formatted = example
//     console.log('formatted\n\n', formatted)


//     const res = `
//     <template shadowrootmode="open">
//     <div class="sample basic-input-widgets"><div class="sample-code">${formatted}</div><pre>${formatted}</pre></div>
//     </template>`
//     // replace example with res in html
//     // html = before + res + after;
//     // console.log('html', html)
//     return html.replace('%start-example', res);
// }

