<script lang="ts">
    import type {Snippet} from 'svelte'
    type NoteType = 
        '' 
        | 'info' | 'warning' | 'error' | 'success' 
        | 'important' | 'tip' | 'question' 
        | 'quote' | 'note' | 'todo'
        ;
    
    
    interface NoteProps {
        type: NoteType
        color: string
        msg: string
        source: string
        children: Snippet
    }
    let {
        type = '',
        color = '',
        msg = '',
        source = '',             // for quotes
        children
    }: NoteProps = $props()

    const icons: Record<string, string> = {
        info: 'fa-solid fa-circle-info',
        warning: 'fa-solid fa-exclamation-triangle',
        error: 'fa-solid fa-exclamation-triangle',
        success: 'fa-solid fa-check-circle',
        tip: 'fa-solid fa-lightbulb',
        question: 'fa-solid fa-question',
        quote: 'fa-solid fa-quote-left',
        important: 'fa-solid fa-exclamation-circle',
        note: 'fa-solid fa-note-sticky',
        todo: 'fa-solid fa-hammer',
    }

    const type_colors: Record<string, string> = {
        info: 'blue',
        warning: 'yellow',
        error: 'red',
        important: 'orange',
        success: 'green',
        note: 'yellow',
        todo: 'mint',
    }

    let resolved_color = $derived(type && !color ? (type_colors[type] ?? '') : color)

    let columns = $derived.by(() => {
        let cols = ['2rem']
        if (msg && type !== 'todo') cols.push('4rem')
        cols.push('1fr')
        return cols
    })
</script>

<blockquote style="grid-template-columns: {columns.join(' ')}"
        data-accent-color={resolved_color} 
        class="note {type}">
    <i class="fa-fw {icons[type]}"></i>
    {#if msg}
        <div class="msg">{msg}</div>
    {/if}
    <div class="note-content" 
         class:quote={type === 'quote'}
         class:todo={type === 'todo'}>
        {@render children?.()}
        {#if type === 'quote' && source}
            <div class="source">
                {#if source.includes('://')}
                    <a href={source}>{source}</a>
                {:else}
                    {source}
                {/if}
            </div>
        {/if}
    </div>
</blockquote>

<style lang="scss">
    .note {
        --note-padding: var(--p4);


        position: relative;
        border-left: 4px solid var(--accent-solid);
        background-color: var(--accent-bg);
        color: var(--accent-text);
        display: grid;
        grid-template-columns: 2rem 4rem 1fr;
        gap: var(--p4);
        align-items: baseline;
        /* padding-left: calc(var(--note-padding) * 3); */

        &>:global(:is(h1, h2, h3, h4, h5, h6):first-child) {
            margin-top: 0;
            /* line-height: var(--lh-tight); */
            line-height: 1;
            float: left;
            width: 5rem;
        }
    }

    i {
        color: var(--accent-text);
        text-align: right;
        display: inline-block;
        padding-inline: var(--p2);
        font-size: var(--fs-xxl);
    }

    .note.todo {
        border-color: var(--mint-12);
        border-left-width: 4px;
        background-color: var(--mint-10);
        color: var(--on-mint-10);
        // margin-left: calc(-1 * var(--p10));
        // grid-template-columns: 4rem 1fr;

        i {
            color: var(--mint-12);
        }
    }

    .source {
        font-size: var(--fs-sm);
        color: var(--gray-11);
        font-style: normal;
        margin-top: var(--m1);
        /* margin-left: var(--m4); */

        &::before {
            content: '— ';
        }
    }

    .msg {
        font-weight: var(--fw-bold);
    }

    .note-content {

        &.quote {
            font-style: italic;
        }
    }



</style>
