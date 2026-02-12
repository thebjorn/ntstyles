import {tick} from "svelte";

const scrollselect = (id: string) => {
    if (window._styledocs_moving) return;

    const do_select = () => {
        document.querySelectorAll('.toc-link').forEach(el => el.classList.remove('scrollselected'))
        document.querySelector(`a[href="#${id}"]`)?.classList.add('scrollselected')
    }

    requestAnimationFrame(() => {
        do_select()
    })
}


export async function create_scroll_observer(
        toclist: [number, string, string, number][],
        hall: {[id: string]: number}) {
    await tick();
    let last_selected = null

    const observer = new IntersectionObserver((entries, observer) => {

        // update intersection ratios
        entries.forEach(entry => {
            hall[entry.target.id] = entry.intersectionRatio
        })

        const fully_visible = Object.entries(hall)
            .filter(([id, ratio]) => ratio >= 0.95)

        if (fully_visible.length > 0) {
            const id = fully_visible[0][0]
            scrollselect(id)
            last_selected = id
        }
    }, {
        root: null,
        rootMargin: '250px 0px 0px 0px',
        threshold: [0, 0.5, .95, 1]
    });

    toclist.forEach(([level, id, text, offset]) => {
        const heading_elem = document.getElementById(id);
        if (heading_elem) observer.observe(heading_elem)
        hall[id] = 0
    })
    return observer
}
