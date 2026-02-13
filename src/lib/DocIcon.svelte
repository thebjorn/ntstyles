<script lang="ts">
    import {
        StackedIcon,
        GridIcon,
        RowsIcon,
        InlineIcon,
    } from './icons'

    let {
        name,
        size = 100,
        color = 'currentColor'
    } = $props()

    const get_icon_type = (ikn: string) => {
        if (ikn.startsWith('static:')) {
            return ['static', ikn.split(':')[1]]

        } else if (ikn.startsWith('docikn:')) {
            return ['docikn', ikn.split(':')[1]]

        } else if (ikn.startsWith('fa-')) {
            return ['fa', ikn]

        } else if (ikn.startsWith('icons8:')) {
            return ['icons8', ikn.split(':')[1]]

        } else {
            return ['unknown', ikn]
        }
    }

    let icon_type = $derived(get_icon_type(name)[0])
    let ikn = $derived(get_icon_type(name)[1])
</script>

<div class="icon-container">
    {#if icon_type === 'static'}
        <img src={`/${ikn}`} width={size} height={size} class="static-icon"alt="decorative icon"/>

    {:else if icon_type === 'docikn'}
        {#if ikn === 'Stacked'}
            <StackedIcon size={size} color={color} />
        {:else if ikn === 'Stacked'}
            <StackedIcon size={size} color={color} />
        {:else if ikn === 'Grid'}
            <GridIcon size={size} color={color} />
        {:else if ikn === 'Grid'}
            <GridIcon size={size} color={color} />
        {:else if ikn === 'Inline'}
            <InlineIcon size={size} color={color} />
        {:else if ikn === 'Rows'}
            <RowsIcon size={size} color={color} />
        {:else}
            <div class="unknown-icon">
                {name}
            </div>
        {/if}

    {:else if icon_type === 'fa'}
        <i class={`fa-light fa-fw ${ikn}`} style="color: {color};"></i>

    {:else if icon_type === 'icons8'}
        {#if ikn === 'form'}
            <svg xmlns="http://www.w3.org/2000/svg" style="fill: {color};display: inline;position: relative;top: -0.1em;" x="0px" y="0px" width={size} height={size} viewBox="0 0 50 50">
                <path d="M 5 4 A 1.0001 1.0001 0 0 0 4 5 L 4 45 A 1.0001 1.0001 0 0 0 5 46 L 45 46 A 1.0001 1.0001 0 0 0 46 45 L 46 5 A 1.0001 1.0001 0 0 0 45 4 L 5 4 z M 6 6 L 44 6 L 44 44 L 6 44 L 6 6 z M 20 11 L 20 12 L 20 19 L 40 19 L 40 11 L 20 11 z M 22 13 L 38 13 L 38 17 L 22 17 L 22 13 z M 10 14 L 10 16 L 18 16 L 18 14 L 10 14 z M 20 23 L 20 24 L 20 31 L 40 31 L 40 23 L 20 23 z M 22 25 L 38 25 L 38 29 L 22 29 L 22 25 z M 10 26 L 10 28 L 18 28 L 18 26 L 10 26 z M 20 35 L 20 36 L 20 41 L 26 41 L 26 35 L 20 35 z M 22 37 L 24 37 L 24 39 L 22 39 L 22 37 z M 28 37 L 28 39 L 40 39 L 40 37 L 28 37 z"></path>
            </svg>
        {:else}
            <div class="unknown-icon">
                {name}
            </div>
        {/if}
    {/if}
</div>

<style>
    .icon-container {
        display: inline;
        /* width: 1em;
        height: 1em;
        color: blue; */
        /* outline: 1px solid red; */
    }

    .static-icon {
        color: var(--neutral-5);
    }

    i.fa-fw {
        /* outline: 1px solid red; */

    }

    .icons8 {
        display: inline-block;
        width: 1em;
        height: 1em;
    }

    .unknown-icon {
        background-color: red;
    }
</style>
