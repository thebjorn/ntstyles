<!--
@component Themed
Switch to another theme while rendering children.

@prop {string} theme
@prop {boolean} dark
@prop {string} className
@prop {string} style
@prop {any} children
-->
<script lang="ts">
    let {
        class: className = '',
        style = '',
        theme,
        dark = false,
        children
    }: { theme: string, dark: boolean, children: any } = $props()
</script>

<strong>{theme} {dark ? 'dark' : 'light'}</strong>
<div class="{className} bordered theme {dark ? 'dark' : 'light'}" data-theme={theme} {style}>
    {@render children?.()}
</div>
