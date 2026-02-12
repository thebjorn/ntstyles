<!--
@component CodeExample
A component that shows both the implementation and the code example to avoid duplication.

@prop {string} title - Optional title for the example
@prop {string} code - The code to display in the example
@prop {string} language - The language for syntax highlighting (default: html)
@prop {boolean} bordered - Whether to add a border around the implementation
@prop {string} className - Additional classes for the implementation container
@prop {any} children - The implementation content
-->

<script lang="ts">
    import Prism from 'prismjs'
    import beautify from 'js-beautify'
    // const Prism = import('prismjs')
    import SplitPanel from './SplitPanel.svelte';
    // const SplitPanel = import('./SplitPanel.svelte')
    import { dedent } from './dedent.ts'

    let {
        class: className = '',
        style = '',
        code = '',
        language = 'html',
        bordered = false,
        divider = 50,
        children
    } = $props();

    
    let impl, src, splitpanel;
    const unsvelte = (code: string) => {
        return code
            .replace(/\s?s-[a-zA-Z0-9]{12}/g, '')       // remove svelte class names
            .replace(/<br.*?>/g, '<br>\n')              // add newlines after <br> tags (and remove svelte class names)
            .replace(/class=""/g, '')                   // remove empty class attribute
            .replace(/\<!--.*?-->/g, '')                // remove hydration comments
            .replace(/\>/g, '>\n')                      // add newlines after > tags (don't inline tags, step 1)
            .replace(/\<\//g, '\n</')                   // add newlines before </ tags (don't inline tags, step 2)
            .replace(/\n\s+\<\/i>/g, '</i>')            // remove newlines before </i> tags
            .replace(/\n+/g, '\n')                      // remove multiple newlines
            .replace(/\<hr(.*?)>/g, '\n$&\n')           // add newlines before and after <hr> tags
    }
    let _code = $state(code)
    let htmlcode = $derived(
        Prism.highlight(
            beautify[language](
                code ? dedent`${_code}` : unsvelte(_code), 
                {max_line_length: 20 }
            ), 
            Prism.languages[language]
        )
    )

    // setTimeout(() => {
    //     src?.classList.remove('initial')
    //     impl?.classList.remove('initial')
    //     splitpanel?.reset()
    // }, 1000)

    $effect(() => {
        _code = code || (impl?.innerHTML ?? '')
    })
</script>

<div class="code-sample {className}" style={style}>
    <pre bind:this={src} class="sample-src relative line-numbers bordered p1" style="max-width: {divider}%;"
        ><span class="title">code</span><code class="language-{language}">{@html htmlcode}</code></pre>
    <div class="sample-result bordered relative"  style="max-width: {100 - divider}%;">
        <span class="title">result</span>
        <!-- <div class="sample-code implementation" bind:this={impl} class:bordered style="min-width: {100 - divider}%;width: {100 - divider}%;"> -->
        <div class="sample-code implementation" bind:this={impl} class:bordered>
            {@render children?.()}
        </div>
    </div>
</div>


<!-- <div class="code-example {className}" style={style}>
    <div class="the-example">
        <pre bind:this={src} class="line-numbers bordered p1 h-full" style="min-width: {divider}%;"
            ><code class="language-{language}">{@html htmlcode}</code></pre>
        <div class="implementation" bind:this={impl} class:bordered style="min-height: 100%; min-width: {100 - divider}%;">
            {@render children?.()}
        </div>
    </div>
</div> -->


<!-- {#await SplitPanel} -->
        <!-- <div class="loading"></div>
    {:then {default: SplitPanel}} -->
        <!-- <SplitPanel initial={divider} bind:this={splitpanel}>
            {#snippet source()}
                <pre bind:this={src} class="line-numbers bordered p1 h-full initial"
                    ><code class="language-{language}">{@html htmlcode}</code></pre>
            {/snippet}
            {#snippet implementation()}
                <div class="implementation initial" bind:this={impl} class:bordered>
                    {@render children?.()}
                </div>
            {/snippet}
        </SplitPanel> -->
    <!-- {/await} -->
<!-- </div> -->

<style lang="scss">
    // .initial {
    //     max-width: 45%;
    // }

    // .the-example {
    //     display: flex;
    //     flex-direction: row;
    //     gap: var(--p4);
    //     align-items: stretch;
    //     justify-content: space-between;
    // }

    // .code-example {
    //     margin-block: var(--p3);
    // }

    .code-sample {
        display: flex;
        flex-direction: row;
        gap: var(--p3);
        max-width: 100%;
        overflow-x: auto;

        @media (max-width: 600px) {
            flex-direction: column;

            .sample-src, .sample-result {
                width: 100% !important;
                max-width: 100% !important;
            }
        }

        .title {
            position: absolute;
            top: 0px;
            right: 0;
            padding-inline: 0.5ch;
            border: var(--border);
            border-top: none;
            border-right: none;
            background-color: var(--border-color);
            color: var(--on-border-color);
            font-size: var(--fs-sm);

        }
    }

    .sample-src, .sample-result { flex: 1; }

    pre {
        margin: 0;
        background-color: var(--gray-1);
        line-height: 1.2;
        overflow-x: auto;
    }

    // .loading {
    //     display: flex;
    //     justify-content: center;
    //     align-items: center;
    //     height: 200px;
    //     width: 100%;
    // }
</style> 