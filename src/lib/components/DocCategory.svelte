<script lang="ts">
    import Done from '$lib/Done.svelte';
    import { page } from '$app/state';
    
    let {
        category,
        pages,
    } = $props();

    const category_icons = {
        '00-preface': 'fa-book',
        '01-quickstart': 'fa-bolt',
        '02-colors': 'fa-palette',
        '03-typography': 'fa-font',
        '04-layout': 'fa-ruler',
        '05-components': 'fa-box',
        '05a-forms': 'icons8:form',
        '06-utilities': 'fa-wrench',
        '09-misc': 'fa-question',
        'xx-meta': 'fa-book',
    }

    const page_to_url = (page: DocMetadata) => '/styledocs/' + page.slug
</script>

<details open>
    <summary style="user-select: none;">
        <i class="fa-light fa-fw {category_icons[category]}"></i> <span class="nav-title">{category}</span>
    </summary>
    <div class="details-body">
        {#each Object.entries(pages) as [path, svx_page]}
            {#if svx_page.category === category}
                {@const path_url = page_to_url(svx_page)}
                <a href={path_url} class:selected={page.url.pathname === `${path_url}`}>
                    <!-- <i class="fa-thin fa-fw {svx_page.icon}"></i>  -->
                    <span class="nav-title">{svx_page.title}</span>
                    <Done value={svx_page.done} variant="linear"
                          color_map={{
                            0: 'var(--accent-9)',
                            100: 'var(--green-11)',
                          }}
                          bg="var(--gray-6)"
                          fill={75}
                          size={11} />
                </a>
            {/if}
        {/each}
    </div>
</details>


<style lang="scss">
    a {
        font-weight: var(--font-weight-normal);
        font-size: var(--fs-sm);
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        padding: 0 .5rem 0 1rem;
        margin-left: 1.9rem;
        text-decoration: none;
        /* transition: all var(--transition-time) ease-in-out; */

        &.selected {
            margin-left: 0;
            padding-left: 2.9rem;
        }

        &.selected::before {
            content: '';
            display: block;
            --size: 8px;
            width: var(--size);
            height: 100%;
            /* border-radius: 50%; */
            background-color: var(--accent-solid);
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            bottom: 0;
            z-index: 2;
        }
    }
    
    details {
        /* border: 1px solid #aaa; */
        /* border-radius: 4px; */
        padding: 0.5em 0.5em 0;
        /* padding: 0; */
        width: 100%;
    }

    summary {
        list-style-type: none;

        margin: -0.5em -0.5em 0;
        padding: 0.5em;
        display: flex;
        align-items: center;
        gap: 1ex;
    }

    summary::marker {
        display: none;
    }

    summary::before {
        content: '';
        font-family: 'Font Awesome 6 Pro';
        font-weight: normal;
        transition: all 100ms ease-in-out;
    }

    details[open] {
        padding: 0.5em;
    }

    details[open] summary {
        font-weight: 500;
        list-style-type: ' ';
        /* border-bottom: 1px solid #aaa; */
        /* margin-bottom: 0.5em; */
    }

    :global(details:has(.selected)) summary {
        font-weight: 900;
    }

    details[open] summary::before {
        transform: rotate(90deg);
    }
</style>
