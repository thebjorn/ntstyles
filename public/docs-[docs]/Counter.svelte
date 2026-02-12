<script lang="ts">
	let count = $state(0)
</script>

<button onclick={() => count++}>
	{count}
</button>

<style>
	button {
		background-color: var(--blue-9);
        color: var(--on-blue-9);
	}
</style>
