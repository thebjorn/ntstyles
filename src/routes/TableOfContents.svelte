<script lang="ts">
    type Props = {
        toclist: [number, string, string, number][]
        scroll_to: (e: Event, id: string) => void
    }
    let {
        toclist = $bindable(),
        scroll_to,
    }: Props = $props()
    
</script>

<h2 class="h6  mb3 mt0">
    <a href="#top" onclick={e => {e.preventDefault(); scroll_to(e, 'top')}}>
        <i class="fa-solid fa-fw fa-arrow-up"></i>
        On this page
    </a>
</h2>

<ul id="toc" data-testid="toc" class="toc" data-level="1">
    {#each toclist as [level, id, text, offset]}
        <li>
            <a class="toc-link" 
               style="margin-left: {level * 20}px;" onclick={e => {scroll_to(e, id)}} 
               href={`#${id}`}>
                 {text}
            </a>
        </li>
    {/each}
</ul>

<style>
    @media (min-width: 1100px) {

        a {
            color: inherit;
            text-decoration: none;
        }

        ul {
            list-style: none;
            padding: 0;
            margin: 0;
            font-size: var(--fs-sm);

            li {
                margin-block: 0;
                padding-block: 2px;
                padding-left: 1rem;
                border-left: 6px solid var(--gray-3);
                padding-left: calc(1rem - 6px);

            }

            :global(li:has(.scrollselected)) {
                border-left: 6px solid var(--accent-solid);
                padding-left: calc(1rem - 6px);
                background-color: var(--accent-bg-subtle);
            }
        }

    }
</style>

