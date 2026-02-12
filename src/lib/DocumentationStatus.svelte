<script lang="ts">
    let {done = 0} = $props()
</script>

<div style="position:absolute;top:.5em;right:1em;">
    {done}% done <meter value={done} max={100}></meter>
</div>
