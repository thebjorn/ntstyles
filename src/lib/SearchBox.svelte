<script lang="ts">
    import { slide } from 'svelte/transition'
	import { create_doc_index, search_posts_index } from '$lib/search.ts'
    import { afterNavigate } from '$app/navigation';
    import { onMount } from 'svelte';

    let {
        class: className = '',
        style = ''
    } = $props()

    let search_button_style = $state('')
    type SearchState = 'loading' | 'ready'
	let search: SearchState = $state('loading')
	let term = $state('')
    let searching = $state(false)
    
	onMount(async () => {
        // get the posts
		const posts = await fetch('/search.json').then((res) => res.json())
		// create search index
        create_doc_index(posts)
        // we're in business 🤝
		search = 'ready'
	})

    // Search results are only populated once the search index is ready
    let results = $derived(search === 'ready' ? search_posts_index(term) : [])

    // Dialog element reference and status tracking
    let search_dialog: HTMLDialogElement | null = $state(null)
    let search_dialog_status: 'open' | 'closed' = $state('closed')

    $effect(() => {
        if (search_dialog) {
            search_dialog_status = search_dialog.open ? 'open' : 'closed'
        }
    })

    function toggle_search() {
        search_dialog?.showModal()
        search_dialog_status = 'open'
        searching = !searching
    }

    $effect(() => {
        const open_search = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault()
                search_dialog?.showModal()
                search_dialog_status = 'open'
                searching = true
                document.getElementById('q')?.focus()
            }
            if (e.key === 'Escape') {
                console.log('closing')
                e.preventDefault()
                search_dialog_status = 'closed'
                search_dialog?.close()
                // search_dialog?.remove()
                searching = false
            }
        }
        document.addEventListener('keydown', open_search)

        return () => {
            // document.removeEventListener('keydown', open_search)
        }
    })

    afterNavigate(() => {
        search_dialog?.close()
        search_dialog_status = 'closed'
        searching = false
    })
    // onclose={() => {search_dialog_status = 'closed'; searching = false;}}
    // open={searching} 

</script>


<dialog id="search-dialog" 
        open={searching} 
        bind:this={search_dialog}>
    {#if search === 'ready'}
        <div class="search">
            <form method="dialog" onsubmit={() => toggle_search()}>
                <button data-variant="close" type="submit" class="sm m0" style="top:0;right:0;">
                    <i class="fa fa-close"><span class="sr-only">close</span></i>
                </button>
                <!-- svelte-ignore a11y_autofocus -->
                <input
                    name="q" id="q"
                    bind:value={term}
                    placeholder="Search"
                    autocomplete="off"
                    spellcheck="false"
                    type="search"
                    autofocus
                >
            </form>

            {#if results.length > 0}
                <div class="results" transition:slide={{ y: 100 }}>
                    <ul>
                        {#each results as result}
                            <li>
                                <a href="/styledocs/{result.slug}">
                                    {@html result.title}
                                </a>
                                <p>{@html result.content}</p>
                            </li>
                        {/each}
                    </ul>
                </div>
            {/if}
        </div>
    {/if}
</dialog>

<form onsubmit={(e) => {
    e.preventDefault()
    // toggle_search()
}}>
    <div class="icon-input">
        <span class="icon icon-before"><i class="fa fa-search"></i></span>
        <input type="text" placeholder="Search" name="q" id="q2" 
               onfocus={(e) => {
                    // e.preventDefault()
                    toggle_search()
               }}
               class:search-open={search_dialog_status === 'open'} >
        <span class="icon icon-after">
            <kbd>CTRL + K</kbd>
        </span>
    </div>
</form>
<!-- <button class="search-button bg-white {className}" title="Search" {style}
        class:search-open={search_dialog_status === 'open'} 
        onclick={() => toggle_search()}>
    <i class="fa fa-search"></i> search_ <span class="shortcut"><kbd>CTRL + K</kbd></span>
</button> -->

<style lang="scss">

    // button.search-button {
    //     border: var(--border-solid-neutral);
    //     border-radius: var(--radius-round);
    //     padding-block: var(--p1);
    //     padding-inline: var(--p2);
    //     color: var(--text-color-shy);
    //     font-size: var(--font-size-sm);
    // }

    // :global(body[data-nav="closed"]) button.search-button .shortcut {
    //     display: none;
    // }

    input[type="search"] {
        width: 50vw;
        margin-top: var(--m4);
    }

    button[data-variant="close"] {
        position: absolute;
        right: var(--p1);
        top: var(--p1);
        background-color: transparent;
        border: none !important;
        padding: 0;
        color: var(--text-color-shy)
    }

    .results {
        background-color: white;
        border: 1px solid #999;
        padding: var(--p4);
        border-radius: 0;
    }

    dialog[open] {
        opacity: 1;
        transform: scaleY(1);
        padding: var(--p3);
    }

    dialog {
        --time: 0.25s;
        opacity: 0;
        transform: scaleY(0);
        transition:
            opacity var(--time) ease-out,
            transform var(--time) ease-out,
            overlay var(--time) ease-out allow-discrete,
            display var(--time) ease-out allow-discrete;

        transition-behavior: allow-discrete;
    }

    /*   Before-open state  */
    /* Needs to be after the previous dialog[open] rule to take effect,
       as the specificity is the same 
    */
    @starting-style {

        dialog[open] {
            opacity: 0;
            transform: scaleY(0);
            width: 50rem;
            height: 50%;
            overflow: auto
        }
    }

    dialog::backdrop {
        background-color: rgb(0 0 0 / 0%);
        transition:
            display 0.7s allow-discrete,
            overlay 0.7s allow-discrete,
            background-color 0.7s;
        /* Equivalent to
        transition: all 0.7s allow-discrete; */
    }

    dialog[open]::backdrop {
       background-color: rgb(0 0 0 / 35%);
    }

    /* This starting-style rule cannot be nested inside the above selector
       because the nesting selector cannot represent pseudo-elements. 
    */
/* 
    @starting-style {

        dialog[open]::backdrop {
            background-color: rgb(0 0 0 / 0%);
        }
    } */
</style>