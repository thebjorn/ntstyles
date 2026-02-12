<script lang="ts">
    let {
        label = 'layer',
        value = '',
    } = $props()
</script>

<span class="tag"><strong>{label}</strong><span class="layer-name">{value}</span></span>


<style>
    .tag {
        display: inline-block;
        border-radius: 8px;
        overflow: clip;
        font-size: 14px;
        border: 1px solid var(--accent-solid);

        strong {
            background-color: var(--accent-solid);
            color: var(--on-accent-solid);
            font-weight: 600;
            padding: 4px 8px 4px;
        }

        .layer-name {
            padding: 4px 8px 4px;
        }
    }
</style>
