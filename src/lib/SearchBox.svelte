<script lang="ts">
    import { slide } from 'svelte/transition'
    import { load_embeddings, search_docs, is_ready } from '$lib/search'
    import { afterNavigate } from '$app/navigation'
    import { onMount } from 'svelte'

    let {
        class: className = '',
        style = ''
    } = $props()

    let search_button_style = $state('')
    type SearchState = 'loading' | 'ready' | 'error'
    let search: SearchState = $state('loading')
    let term = $state('')
    let searching = $state(false)
    let is_searching = $state(false)
    let results: Array<{ slug: string; title: string; category: string; score: number }> = $state([])
    
    // Debounce timer
    let debounce_timer: ReturnType<typeof setTimeout> | null = null
    
    onMount(async () => {
        try {
            await load_embeddings()
            search = 'ready'
        } catch (err) {
            console.error('Failed to load search embeddings:', err)
            search = 'error'
        }
    })

    // Debounced search function
    const do_search = async (query: string) => {
        if (!query.trim() || !is_ready()) {
            results = []
            return
        }
        
        is_searching = true
        try {
            results = await search_docs(query, 10)
        } catch (err) {
            console.error('Search error:', err)
            results = []
        } finally {
            is_searching = false
        }
    }

    // Watch term changes and debounce
    $effect(() => {
        if (debounce_timer) {
            clearTimeout(debounce_timer)
        }
        
        if (term.trim()) {
            debounce_timer = setTimeout(() => {
                do_search(term)
            }, 300)
        } else {
            results = []
        }
    })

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
                    placeholder="Search docs..."
                    autocomplete="off"
                    spellcheck="false"
                    type="search"
                    autofocus
                >
            </form>

            {#if is_searching}
                <div class="searching-indicator">
                    <i class="fa fa-spinner fa-spin"></i> Searching...
                </div>
            {:else if results.length > 0}
                <div class="results" transition:slide={{ duration: 200 }}>
                    <ul>
                        {#each results as result}
                            <li>
                                <a href="/styledocs/{result.slug}">
                                    {result.title}
                                </a>
                                <p class="result-meta">
                                    <span class="category">{result.category}</span>
                                    <span class="score">{(result.score * 100).toFixed(0)}% match</span>
                                </p>
                            </li>
                        {/each}
                    </ul>
                </div>
            {:else if term.trim()}
                <div class="no-results">
                    No results found for "{term}"
                </div>
            {/if}
        </div>
    {:else if search === 'error'}
        <div class="search-error">
            <p>Failed to load search. Please refresh the page.</p>
        </div>
    {:else}
        <div class="search-loading">
            <i class="fa fa-spinner fa-spin"></i> Loading search...
        </div>
    {/if}
</dialog>

<form onsubmit={(e) => {
    e.preventDefault()
}}>
    <div class="icon-input">
        <span class="icon icon-before"><i class="fa fa-search"></i></span>
        <input type="text" placeholder="Search" name="q" id="q2" 
               onfocus={(e) => {
                    toggle_search()
               }}
               class:search-open={search_dialog_status === 'open'} >
        <span class="icon icon-after">
            <kbd>CTRL + K</kbd>
        </span>
    </div>
</form>

<style lang="scss">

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
        
        ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        li {
            padding: var(--p2) 0;
            border-bottom: 1px solid var(--neutral-border);
            
            &:last-child {
                border-bottom: none;
            }
        }
        
        a {
            font-weight: 500;
            color: var(--link-color);
            text-decoration: none;
            
            &:hover {
                text-decoration: underline;
            }
        }
        
        .result-meta {
            font-size: var(--text-xs);
            color: var(--text-color-shy);
            margin: var(--m1) 0 0 0;
            display: flex;
            gap: var(--g2);
        }
        
        .category {
            background: var(--neutral-bg);
            padding: 0 var(--p1);
            border-radius: var(--radius-sm);
        }
        
        .score {
            opacity: 0.7;
        }
    }
    
    .searching-indicator,
    .no-results,
    .search-error,
    .search-loading {
        padding: var(--p4);
        text-align: center;
        color: var(--text-color-shy);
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
    }

    dialog[open]::backdrop {
       background-color: rgb(0 0 0 / 35%);
    }
</style>
