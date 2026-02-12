
import {on} from 'svelte/events'


export function clipboard(node, data) {
    node.style.cursor = 'copy'

    on(node, 'click', () => {
        const text = data?.prop
            ? node.getAttribute(data.prop)
            : node.hasAttribute('data-cliboard-text')
                ? node.getAttribute('data-clipboard-text')
                : node.textContent
        navigator.clipboard.writeText(text.trim())
    })
    // on handles cleanup for us
}
