<script lang="ts">
    let {
        colors,
        text = ['black', 'white'],
        names = [],
        text_switch = 9,
        show = true
    } = $props();

    let usage = $state([
        'App background',
        'Subtle background',
        'UI element background',
        'Hovered UI element background',
        'Active / Selected UI element background',
        'Subtle borders and separators',
        'UI element border and focus rings',
        'Hovered UI element border',
        'Solid backgrounds',
        'Hovered solid backgrounds',
        'Low-contrast text',
        'High-contrast text',
    ])
</script>

{#if show}
<table style="--text: {text[0]}; --inverse: {text[1]}">
    <colgroup class="background" span="2"></colgroup>
    <colgroup class="components" span="3"></colgroup>
    <colgroup class="borders" span="3"></colgroup>
    <colgroup class="solids" span="2"></colgroup>
    <colgroup class="text" span="2"></colgroup>
    
    <thead>

        <tr>
            <td colspan="2">background</td>
            <td colspan="3">components</td>
            <td colspan="3">borders</td>
            <td colspan="2">solids</td>
            <td colspan="2">text</td>
        </tr>
    </thead>

    <tbody>
        <tr>
            {#each colors as color, i}
                <td style="background-color: {color};"
                    class:inverse={i >= text_switch - 1}>
                    ({i + 1})<br>
                    {color}
                    <div class="usage">
                        {#if names[i]}
                            <i>{names[i]}</i><br>
                            {usage[i]}
                        {:else}
                            {usage[i]}
                        {/if}
                    </div>
                </td>
            {/each}
        </tr>
    </tbody>
</table>
{/if}

<style>
    table {
        /* border-collapse: separate; */
        border-spacing: var(--p1);
        border: none;
        
    }

    .inverse { color: var(--inverse); }

    td {
        width: 70px;
        height: 70px;
        font-size: 11px;
        text-align: center;
        vertical-align: top;
        padding: 4px;
    }

    thead td {
        height: 30px;
        border-bottom: 1px solid var(--gray-9);
    }

    td + td { border-left: 1px solid white; }

    colgroup {
        margin-right: 10px; 
        /* border-right: 1px solid var(--gray-9);  */
        border-right: 12px solid white;
    }

    .usage {
        border-top: 1px solid var(--gray-9);
    }
</style>

