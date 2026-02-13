<script lang="ts">
    import DocumentationStatus from "./DocumentationStatus.svelte";
    import Src from "./Src.svelte";
    import DocIcon from "./DocIcon.svelte";

    let {
        title,
        icon,
        done,
        loc,
        published,
        date,
        src,
    } = $props()
    // let is_icons8 = $derived(icon.includes('icons8'))
    let i8h = 40
</script>

<header class="space-y-1">
    <p class="loc fs-sm fw5">{loc}</p>
    <h1 class="my0 fw4">
        <!-- <DocIcon name={icon} width={i8h} height={i8h} color="var(--red-11)" /> -->
        <DocIcon name={icon} size={i8h} color="dodgerblue" />
        {title}
    </h1>
    {#if src && src.length > 0}
        <Src src={src} />
    {/if}
</header>

<DocumentationStatus {done} />

<style lang="scss">
    header {
        //  mb7 mt5
    }

    h1 {
        color: var(--neutral-12);
        letter-spacing: var(--font-letterspacing-0);
        // outline: 1px solid blue;

        // >i {
        //     color: var(--neutral-11) !important;
        // }
    }

    .loc {
        color: var(--primary-8);
    }
</style>