import { parse_example } from '$lib/hooks/example-hook'
import { sequence } from '@sveltejs/kit/hooks'


// function handle_error({error, event, status, message, stack, context, errorInfo, component}) {
//     // Handle the error here
//     // console.log('vvvvvvv handleError vvvvvvv')
//     console.log("ERROR:       ", status, message)
//     console.log('URL:         ', event?.url?.href);
//     // show the http referer
//     console.log("HTTP-REFERER:", event.request.headers.get('referer'));
//     console.log("CLIENT:      ", event.getClientAddress());
//     console.log("LOCALS:      ", event.locals);
//     console.log();
//     console.error(error)
//     // console.log('^^^^^^^ handleError ^^^^^^^')
//     return {
//         message: message,
//         errorId: "42",
//     };
// }


/**
 * @param {{ 
 *   event: import('@sveltejs/kit').RequestEvent,
 *   resolve: import('@sveltejs/kit').Resolve
 * }} param0
 * @returns {Promise<Response>}
 */
async function theme_and_language({ event, resolve }) {
    if (event.url.pathname === '/.well-known/appspecific/com.chrome.devtools.json') {
        return await resolve(event, {})
    }

    const default_language = 'no'
    // const new_language = event.url.searchParams.get('lang')
    const cookie_language = event.cookies.get('lang')
    // const language = new_language ?? cookie_language ?? default_language
    const language = cookie_language ?? default_language

    const default_theme = 'doctheme-light'
    // const new_theme = event.url.searchParams.get('theme')
    const cookie_theme = event.cookies.get('theme')
    // const theme = new_theme ?? cookie_theme ?? default_theme
    const theme = cookie_theme ?? default_theme
    const theme_name = theme.split('-')[0]
    const theme_color = theme.split('-')[1]

    // @ts-ignore
    event.locals.hooks_server_js = new Date();

    // NOTE: there is no point in setting these values on event.locals,
    //       since they will be cached past the user changing the values.
    // event.locals.lang = lang;
    // event.locals.theme = theme;

    // const response = auth_handle({event, resolve});

    return await resolve(event, {
        /**
         * @param {{ done: boolean, html: string }} param0
         */
        transformPageChunk({ done, html }) {
            if (done) {
                return html.replace('%lang%', language)
                    .replace('%theme-name%', theme_name)
                    .replace('%theme-color%', theme_color);
            }
        },
    })
}


// async function example_hook({ event, resolve }) {
//     return await resolve(event, {
//         transformPageChunk({ done, html }) {
//             if (done) {
//                 const example = parse_example(html)
//                 // console.log(example)
//                 return example;
//             }
//         },
//     })
// }



export const handle = sequence(theme_and_language) //, example_hook)

