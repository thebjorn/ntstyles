<script lang="ts">
    import '../scss/main.scss'
    // import variables from '../scss/variables.module.scss'
    import './site.scss'
    import { slide } from 'svelte/transition'
    import { afterNavigate, beforeNavigate, goto } from '$app/navigation';
    import { Collapsible } from '$lib/collapsible.ts'
    import SearchBox from '$lib/SearchBox.svelte'
    import type {Snippet} from 'svelte'
    import type { LayoutData } from './$types';
    import {find_headings} from "./find-headings.ts";
    import {create_scroll_observer} from "./scroll-nav.svelte.ts";
    import DocCategory from '$lib/components/DocCategory.svelte';
    import ThemeSelector from './ThemeSelector.svelte';
    import TableOfContents from './TableOfContents.svelte';
    import { page } from '$app/state';

    type Props = {
        children: Snippet
        data: LayoutData
    }
    let {
        children,
        data
    }: Props = $props()

    let toc_subject: HTMLElement
    let pages = $derived(data.pages)

    $effect(() => {
        document.querySelectorAll('nav.main-nav details').forEach(d => new Collapsible(d, 100))
    })

    let observer: IntersectionObserver | null = null;
    let toclist = $state<[number, string, string, number][]>([]);
    let hall: Record<string, number> = {};

    beforeNavigate(() => {
        hall = {}
        toclist = []
        observer?.disconnect()
    })

    const _after_navigate = async () => {
        // find the headings
        // console.log("LAYOUT:AFTER NAVIGATE...")
        toclist = find_headings(toc_subject)
        observer = await create_scroll_observer(toclist, hall)
        const id = localStorage.getItem('toc-id')
        if (id) {
            scroll_to(null, id)
        } else {
            scroll_to(null, 'top')
        }
    }

    const mutation_callback = (mutation_list, observer) => {
        for (const mutation of mutation_list) {
            if (mutation.type === 'childList') {
                // console.log("MUTATION:CHILD LIST:", toclist.length)
                if (toclist.length === 0) {
                    _after_navigate()
                }
            } else if (mutation.type === 'attributes') {
                // console.log("MUTATION:ATTRIBUTES")
            }
        }
    }
    $effect(() => {
        const observer = new MutationObserver(mutation_callback)
        observer.observe(toc_subject, {
            childList: true,
            subtree: true,
            attributes: true
        })
        return () => observer.disconnect()
    })

    afterNavigate(async () => {
        // console.log("LAYOUT:AFTER NAVIGATE...")
        await _after_navigate()
        _scroll_left_nav_selected()
    })

    const scroll_to = (e: Event | null, id: string) => {
        window._styledocs_moving = true
        if (e) e.preventDefault()
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            // block: 'center',
            inline: 'nearest'
        })
        localStorage.setItem('toc-id', id)
        window._styledocs_moving = false
    }

    //
    // Navigation
    //
    type Category = keyof typeof pages
    const categories = $derived([...(new Set(Object.keys(pages).map(p => p.split('/')[0] as Category)))].toSorted())


    let appshell_width = $state(0)
    let show_nav = $state(true)

    $effect(() => {
        const body = document.body
        body.dataset.nav = show_nav ? 'open' : 'closed'
    })

    // $effect(() => {
    //     show_nav = appshell_width > 900
    // })

    const _scroll_left_nav_selected = () => {
        const el = document.querySelector('.left-nav .selected')
        el?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        })
    }
    $effect(() => {
        _scroll_left_nav_selected()
    })

    const toggle_nav = () => {
        show_nav = !show_nav
    }

    const key = $derived(page.url.pathname.slice('/styledocs/'.length) + '.svx')
    const curpage = $derived(page.data.pages[key])
</script>

<div class="page-wrapper">
    <!-- <header class="appshell-header bg-primary-5" style:width={show_nav ? 'auto' : '0'}> -->
    <header id="appshell-header" class="appshell-header bg-primary-5 relative">
        <span>
            <button onclick={toggle_nav}>
                <i class="fa-solid fa-bars"></i> {#if show_nav}Menu{/if}
            </button>
            <span class="logo">Yerbu Styles</span>
        </span>

        <!-- <SearchBox class="outlined" style="left:50%;top:50%;transform:translate(-50%,-50%);width:9rem;text-align:left"/> -->
        <SearchBox class="outlined" style="margin-inline: auto;width:9rem;text-align:left"/>

        <a href="/theme-builder" class="theme-builder-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;"><path d="M7 21a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a4 4 0 0 1-4 4zm0 0h12a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 0 1 2.828 0l2.829 2.829a2 2 0 0 1 0 2.828l-8.486 8.485M7 17h.01"/></svg>
            <span class="sm:hide">Theme Builder</span>
        </a>

        <ThemeSelector />
    </header>

    <div class="appshell" class:nav-visible={show_nav} bind:clientWidth={appshell_width}>
        <div class="left-wrapper wrapper">
            {#if show_nav || true}
                <nav class="left-nav" transition:slide={{axis: 'x', duration: 300}}>
                    {#each categories as category}
                        <DocCategory category={category} pages={pages} />
                    {/each}
                </nav>
            {/if}
        </div>

        <div class="center-wrapper wrapper">
            <div class="main-container" >
                <main class="content" bind:this={toc_subject} 
                    style="position: relative;overflow-y: auto;">
                    <div class="content-inner" style="">
                        <span id="top"></span>
                        {@render children()}

                        <footer class="page-navigation flex-row x-space-between mt8">
                            <button class="btn default" disabled={!curpage?.prev} onclick={() => {
                                if (curpage?.prev) {
                                    goto('/' + curpage.prev, {
                                        noScroll: true,
                                        invalidateAll: true
                                    })
                                }
                            }}>
                                <i class="fa-solid fa-arrow-left"></i>
                                <div>prev</div>
                            </button>
                            <button class="btn default success" disabled={!curpage?.next} onclick={() => {
                                if (curpage?.next) {
                                    goto('/' + curpage.next, {
                                        noScroll: true,
                                        invalidateAll: true
                                    })
                                }
                            }}>
                                <i class="fa-solid fa-arrow-right"></i>
                                <div>next</div>
                            </button>
                        </footer>
                        <div class="spacer"></div>
                    </div>
                </main>
            </div>
        </div>

        <div class="right-wrapper wrapper">
            <nav class="page-toc">
                <div class="aside">
                    <TableOfContents toclist={toclist} scroll_to={scroll_to} />
                </div>
            </nav>
        </div>
    </div>
</div>

<style lang="scss">
    :root {
        --transition-time: 0.3s;
        --top-header-height: 4rem;
        --left-nav-width: 22rem;
        --right-nav-width: 15rem;
    }


    .page-wrapper {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        overflow: clip;
    }

    .left-wrapper, .right-wrapper, .center-wrapper {
        position: sticky;
        height: calc(100vh - var(--top-header-height));
        overflow-y: auto;
        overflow-x: hidden;
        scrollbar-width: thin;
    }

    .left-wrapper {
        padding-top: var(--p2);
        padding-bottom: 15rem;

        nav {
            width: var(--left-nav-width);
        }
    }


    /* top header */

    header.appshell-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--p2) var(--p1);
        top: 0;
        height: var(--top-header-height);
        box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.1);
    }

    .logo { 
        display: none; 
        @media (min-width: 900px) {
            display: inline;
        }
    }

    .appshell {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--p4);
        height: 1fr;

        .left-wrapper, .right-wrapper {
            display: none;
        }
    }

    .main-container {
        min-height: calc(100vh - var(--top-header-height));
        padding: var(--p3);
    }

    .appshell:not(.nav-visible) {

        .main-container {
            grid-column: 1 / 3;
        }
    }

    @media (min-width: 1200px) {

        .appshell {
            grid-template-columns: var(--left-nav-width) 1fr;

            .left-wrapper { display: block; }

            .center-wrapper { grid-column: -2 / -1; }
        }
    }

    @media (min-width: 1970px) {

        .appshell {
            margin-inline: calc((100vw - 1970px) / 2);
            grid-template-columns: var(--left-nav-width) minmax(0, 1fr) var(--right-nav-width);

            .center-wrapper { grid-column: 2; }

            .right-wrapper { display: block; }  
        }

        nav.page-toc {
            display: block;
        }
    }

    .spacer {
        height: 50vh;
    }

    .theme-builder-link {
        display: inline-flex;
        align-items: center;
        gap: .5rem;
        font-size: var(--fs-sm);
        color: inherit;
        text-decoration: none;
        white-space: nowrap;
        padding: .25rem .75rem;
        border-radius: var(--border-radius);
        border: 1px solid var(--primary-7);
        transition: background .15s;

        &:hover {
            background: var(--primary-bg);
        }
    }

</style>
