
import {slugify} from "./utils.ts";

/**
 *
 * @param content_el
 */
export const find_headings = (content_el): [number, string, string, number][] => {
    // FW: content_el,
    if (!content_el) return [];
    if (typeof document === 'undefined') return [];
    const dom_headings: [number, string, string, number][] = []

    // Create a table of contents for the page by scanning the headings
    const headings: NodeListOf<HTMLHeadingElement> = content_el?.querySelectorAll(':is(h2, h3, h4):not(.toc\\:hide, .example :where(h2, h3, h4))') ?? []
    const toc = document.getElementById('toc')


    // only return the heading text before the first tag, remove code tags
    const extract_heading_text = (text: string) => {
        text = text
            .replace(/<code.*?>/g, '')
            .replace(/<\/code>/g, '')
        text = text.slice(
            0, text.indexOf('<') < 0 ? text.length : text.indexOf('<')
        )
        return text
    }

    if (!toc || !headings) return [];
    headings.forEach(heading => {
        if (!heading.id) heading.id = slugify(heading.tagName, heading.textContent ?? '')

        // Determine the heading level based on the tag name
        const level = parseInt(heading.tagName.slice(1)) - 2;
        dom_headings.push([level, heading.id, extract_heading_text(heading.innerHTML ?? ''), heading.offsetTop])

    })
    return dom_headings;
}
