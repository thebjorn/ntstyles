<script lang="ts">
    import { hexToHsl } from '$lib/colorfns.js'

    let {
        color,
        annotation = '',
        name,
        bordered = false,
        text = 'white',
    } = $props();


</script>

<div class="color-square-container">
    <div class="color-square"  class:bordered style="background-color: {color};" style:color={text}>
        {annotation}
    </div>
    <span class="color-name">{name}</span>
    <span class="color-hex">{color}</span>
    <span class="color-hsl">{hexToHsl(color)}</span>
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
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .color-name, .color-hex, .color-hsl {
        font-size: var(--fs-sm);
        /* line-height: var(--lh-xs); */
        text-align: center;
    }
    
    .color-hsl {
        font-size: var(--fs-xxs);
        letter-spacing: .4px;

    }
</style>

