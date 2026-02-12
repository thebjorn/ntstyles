<script lang="ts">
    type DateStyle = Intl.DateTimeFormatOptions['dateStyle']

	function formatDate(date: string, dateStyle: DateStyle = 'medium', locales = 'no') {
		// Safari is mad about dashes in the date
		const dateToFormat = new Date(date.replaceAll('-', '/'))
		const dateFormatter = new Intl.DateTimeFormat(locales, { dateStyle })
		return dateFormatter.format(dateToFormat)
	}

	let {data} = $props()
	let Content = $derived(data.content)
    console.log("DATA", data)
</script>

<!-- SEO -->
<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
</svelte:head>

<article>
  <!-- Title -->
	<hgroup>
		<h1>{data.meta.title} {data.meta.path}</h1>
		<p>Published at {formatDate(data.meta.date)}</p>
	</hgroup>

  <!-- Tags -->
	<div class="tags">
		{#each data.meta.categories as category}
			<span class="surface-4">&num;{category}</span>
		{/each}
	</div>

  <!-- Post -->
	<div class="prose">
		<Content />
	</div>
</article>

<style>
	article {
		max-inline-size: var(--size-content-3);
		margin-inline: auto;
	}

	h1 {
		text-transform: capitalize;
	}

	h1 + p {
		margin-top: var(--size-2);
		color: var(--text-2);
	}

	.tags {
		display: flex;
		gap: var(--size-3);
		margin-top: var(--size-7);
	}

	.tags > * {
		padding: var(--size-2) var(--size-3);
		border-radius: var(--radius-round);
	}
</style>
