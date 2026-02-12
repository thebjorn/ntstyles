<script lang="ts">
    import { slide } from "svelte/transition";
    // import { Collapsible, type WithoutChild } from "bits-ui";
 
    // type Props = WithoutChild<Collapsible.RootProps> & {
    //     buttonText: string;
    // };
 
    let {
        class: className,
        style,
        variant = 'dialog',

        open = $bindable(false),
        ref = $bindable(null),
        label,
        children,
        ...restProps
    } = $props();
</script>
 

<details class="ycollapsible my4" bind:open bind:this={ref} {...restProps}>
    <summary class="ytrigger w-full {open ? 'open' : ''}">
        <span class="ytrigger-label">{label}</span>
    </summary>
    {#if open   }
        <div transition:slide>
            {@render children?.()}
        </div>
    {/if}
</details>

<style lang="scss">
    .ycollapsible {
        --ycollapsible-indent: 1.2rem;
        position: relative;

        summary {
            position: relative;
            // left: calc(-1 * var(--ycollapsible-indent));

            &::marker {
                color: var(--primary-9);
                // content: 'ℹ️';
            }
            
            .ytrigger-label {
                position: absolute;
                top: 0;
                // left: var(--ycollapsible-indent);
                width: 100%;
                height: 1px;
            }
        }

    }

</style>