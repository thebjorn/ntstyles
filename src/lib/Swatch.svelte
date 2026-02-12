<script lang="ts">
    let {
        color,
    } = $props();

    const variations = [
        "bg-subtle",
        "bg",
        "bg-hover",
        "bg-active",
        "line",
        "border",
        "border-hover",
        "solid",
        "solid-hover",
        "text",
        "text-contrast",
    ]
</script>

<table class="swatch {color} bordered">
    <caption class="{color}-name">{color} color</caption>

    <tbody>
        {#each variations as v}
            <tr>
                <td class="swatchbox swatch-{v}"
                    style="background-color: var(--{color}-{v});color: var(--on-{color}-{v});">
                    --{color}-{v}
                </td>
                <!-- <td class="name">
                    --{color}-{v}
                </td> -->
            </tr>
        {/each}
    </tbody>
</table>


<style>
    caption {
        color: black;
    }

    .swatch {
        display: inline-table;
        width: auto;
    }
    
    .swatchbox {
        padding: var(--p2);
        border-right: var(--border-width) solid var(--border-color);
        font-size: var(--fs-xs);
    }
</style>

