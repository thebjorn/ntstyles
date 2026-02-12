<script lang="ts">
    let {
        color,
    } = $props();
</script>

<div class="color-sample">
    <div class="color-swatch" style="background-color: var(--{color}-9);">
        
    </div>
    <span class="color-name">{color}</span>
</div>

<style>
    .color-sample {
        display: inline-block;
        margin-right: var(--p2);
        margin-bottom: var(--p2);
    }

    .color-swatch {
        --size: var(--size-20);
        padding: var(--p2);
        width: var(--size);
        aspect-ratio: 4 / 3;
        border-radius: var(--radius-2);
    }
    
    .color-name {
        font-size: var(--fs-sm);
        line-height: var(--lh-xs);
        text-transform: capitalize;
    }
</style>

