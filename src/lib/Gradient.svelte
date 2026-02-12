<script>
    import { hexToHsl } from '$lib/colorfns.js'

    let { 
        name, 
        start, 
        end,
        bordered = false,
    } = $props();
</script>


<div class="color-square-container">
    <div class="color-square"  class:bordered style="background: linear-gradient(to right, {start}, {end});"></div>
    <span class="color-name">{name}</span>
    <!-- <span class="color-hex">{color}</span> -->
    <!-- <span class="color-hsl">{hexToHsl(color)}</span> -->
</div>

<style>

    .color-square-container {
        display: inline flex;
        flex-direction: column;
        align-items: center;
        margin-inline: var(--p1);
    }

    .color-square {
        width: var(--size-20);
        aspect-ratio: 1 / 1;
        border-radius: var(--radius-2);
    }
    
    .color-name {
        font-size: var(--fs-sm);
        /* line-height: var(--lh-xs); */
        text-align: center;
    }
</style>