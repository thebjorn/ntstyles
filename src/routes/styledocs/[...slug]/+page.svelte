<script lang="ts">
    let {
        data
    } = $props()

    let file_path = $derived(`src/routes/docsrc/${data.meta.slug}.svx`)
    let cursor_url = $derived(`cursor://file/${data.workspace_root}/${file_path}`)
</script>
<svelte:head>
    <title>{data.meta.title}</title>
</svelte:head>

<data.Content />

<div class="edit-link">
    <a href={cursor_url} title="Edit {file_path} in Cursor">
        <i class="fa fa-pencil"></i> Edit this page
    </a>
</div>

<style lang="scss">
    .edit-link {
        margin-top: var(--m8);
        padding-top: var(--p4);
        border-top: 1px solid var(--neutral-border);
        font-size: var(--text-sm);

        a {
            color: var(--text-color-shy);
            text-decoration: none;

            &:hover {
                color: var(--link-color);
            }
        }
    }
</style>
