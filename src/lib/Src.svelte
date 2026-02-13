<script lang="ts">
    let {
        src: src_prop,
        inline = false,
    } = $props();
    let src = $derived(typeof src_prop === 'string' ? [src_prop] : src_prop);
    const scss_root = 'vscode://file/srv/lib/tilly/packages/styles/src/scss/'
</script>

{#if inline}
    <a href="{scss_root}{src}" class="src-inline bordered">{src}</a>
{:else}
    <div class="src-block mb4 xbg-teal-5">
        from (scss): 
        {#each src as path}
            <a href="{scss_root}{path}" class="inline bordered px2 py1">{path}</a>
        {/each}
    </div>
{/if}

<style>
    .src-inline {
        padding-inline: var(--p2);
        padding-block: var(--p1);
    }

    .src-block {
        font-size: var(--fs-sm);
    }

    :global(table) .src-inline {
        padding: 0 .5ch;
        border: none;
        color: var(--blue-11);

        &::before { content: '('; }
        
        &::after { content: ')'; }
    }
</style>
