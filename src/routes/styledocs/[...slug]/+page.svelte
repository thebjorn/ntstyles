<script lang="ts">
    import Index from '$lib/flexsearch';

    let {
        data
    } = $props()


    const search_index = new Index({tokenize: 'forward'})
    // search_index.add(0, 'hello')
    // search_index.add(1, 'hi')
    //
    // const results = search_index.search('he')
    // console.log(results)

</script>
<svelte:head>
    <title>{data.meta.title}</title>
</svelte:head>

<data.Content />
