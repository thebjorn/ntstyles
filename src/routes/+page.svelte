<script lang="ts">

    import { create_doc_index, search_posts_index } from '$lib/search.ts'

    type SearchState = 'loading' | 'ready'
    let search: SearchState = $state('loading')
    let term = $state('')
    

    $effect(() => {
        // get the posts
        fetch('/search.json')
            .then((res) => res.json())
            .then((posts) => {
                // create search index
                create_doc_index(posts)
                // we're in business 🤝
                search = 'ready'
            })
    })

    let results = $derived(search === 'ready' ? search_posts_index(term) : [])

    // $inspect("TERM:", term)
    // $inspect("RESULTS:", results)
</script>
<svelte:head>
    <title>Styleguide</title>
</svelte:head>

{#if search === 'ready'}
    <div class="search py4">

        <div class="search-input pb2">
            <input
                bind:value={term}
                placeholder="Search"
                autocomplete="off"
                spellcheck="false"
                type="search"
            />
        </div>

        {#if results.length > 0}
            <hr>
            <div class="results">
                <div class="results-header text-headline-sm">Results:</div>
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

<style lang="scss">
    .search {
        grid-column: 1 / -1;
    }
</style>
