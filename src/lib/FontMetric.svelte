<script lang="ts">
    let {
        font_family,
        font_size = '1000%',
        ascent = 0,
        cap_height = 0,
        x_height = 0,
        baseline = 0,
        descent = 0,
        text,
    } = $props()

    let words = $derived(text.split(' '))
    let width = $state(900);

    let lines = $derived({
        ascent,
        cap_height,
        x_height,
        baseline,
        descent
    })

    // let blink = $state(false)
    // $effect(() => {
    //     let timer = setInterval(() => {
    //         blink = !blink
    //     }, 1000)
    //
    //     return () => clearInterval(timer)
    // })

    let show_ascent = $state(true)
    let show_cap_height = $state(true)
    let show_x_height = $state(true)
    let show_baseline = $state(true)
    let show_descent = $state(true)
    let show_word_box = $state(true)

</script>


<div class="box {font_family}" bind:clientWidth={width}
     class:show-ascent={show_ascent} 
     class:show-cap_height={show_cap_height} 
     class:show-x_height={show_x_height} 
     class:show-baseline={show_baseline} 
     class:show-descent={show_descent}
     class:show-word-box={show_word_box}
     style={`font-size: ${font_size};font-family: ${font_family}`}>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 250">

        {#each Object.entries(lines) as [name, line]}
            <line class={name} x1="0" y1={line} x2={width} y2={line} stroke="blue" stroke-width="1" />
        {/each}


    </svg>

    <div class="line">
        {#each words as word}
            <span class="word">{word}</span>
        {/each}
    </div>

    <div class="controls">
        <label style="top: {ascent - 11}px;"><input type="checkbox" bind:checked={show_ascent}> <span class="name">ascent</span> <span class="value">{ascent}</span></label>
        <label style="top: {cap_height + 9}px;"><input type="checkbox" bind:checked={show_cap_height}> <span class="name">cap-height</span> <span class="value">{cap_height}</span></label>
        <label style="top: {x_height}px;"><input type="checkbox" bind:checked={show_x_height}> <span class="name">x-height</span> <span class="value">{x_height}</span></label>
        <label style="top: {baseline}px;"><input type="checkbox" bind:checked={show_baseline}> <span class="name">baseline</span> <span class="value">{baseline}</span></label>
        <label style="top: {descent}px;"><input type="checkbox" bind:checked={show_descent}> <span class="name">descent</span> <span class="value">{descent}</span></label>
        <label style="top: 0;"><input style="accent-color:red" type="checkbox" bind:checked={show_word_box}> <span class="name">word box</span></label>
    </div>
</div>

<style lang="scss">
    .controls {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        font-family: verdana, sans-serif;
        font-size: 11px;

        label {
            position: absolute;
            display: flex;
            justify-content: space-between;
            right: 6px;
            width: 109px;
            margin-top: calc(-1 * (4px + .5em));
            background-color: white;
            border: 1px solid #999;
            padding: 2px 0 3px 0;

            .name { flex: 1; }

            .value {
                color: #666;
                
            }
        }
    }

    .show-word-box .word {
        outline: 3px solid red;
    }

    .box {
        position: relative;
        width: 100%;
        height: 250px;
        margin-block: 20px;
        background-color: lightyellow;

        svg {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 100%;

            line {
                opacity: 0;
            }
        }

        .line {
            // background-image: url('/img/font-metrics.svg');
            // border: 1px dashed #00f;

           
            .word + .word {
                margin-left: 1rem;
            }
        }
    }

    .show-ascent svg line.ascent {
        opacity: 1;
    }

    .show-cap_height svg line.cap_height {
        opacity: 1;
    }

    .show-x_height svg line.x_height {
        opacity: 1;
    }

    .show-baseline svg line.baseline {
        opacity: 1;
    }
    
    .show-descent svg line.descent {
        opacity: 1;
    }

    .blink svg line {
        opacity: 0;
    }
</style>
