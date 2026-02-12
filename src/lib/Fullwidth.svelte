<script lang="ts">
    let {
        class: className = '',
        style = '',
        debug = false,
        children,
    } = $props();

    let height = $state();
    $inspect(height);
</script>

{#if debug} {height}px {/if}
<div class="{className}" style="{style};height:{height}px;">
    <div style="position: absolute; left: 1rem; right: 1rem;">
        <div bind:clientHeight={height} style="margin-inline: auto;width: fit-content;">
            {@render children()}
        </div>
    </div>    
</div>
