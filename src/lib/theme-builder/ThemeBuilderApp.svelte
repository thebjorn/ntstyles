<script lang="ts">
	import type { ThemeConfig } from './types';
	import { make_default } from './theme-data';
	import { generate_css_file } from './css-generator';
	import SidebarPanel from './SidebarPanel.svelte';
	import PreviewPanel from './PreviewPanel.svelte';
	import ExportPanel from './ExportPanel.svelte';
	import FloatingToolbar from './FloatingToolbar.svelte';

	let theme = $state<ThemeConfig>(make_default());
	let history = $state<string[]>([JSON.stringify(make_default())]);
	let history_index = $state(0);

	const can_undo = $derived(history_index > 0);
	const can_redo = $derived(history_index < history.length - 1);

	function push_history() {
		const snap = JSON.stringify(theme);
		if (snap === history[history_index]) return;
		history = [...history.slice(0, history_index + 1), snap];
		history_index = history.length - 1;
	}

	function undo() {
		if (history_index > 0) {
			history_index--;
			theme = JSON.parse(history[history_index]);
		}
	}

	function redo() {
		if (history_index < history.length - 1) {
			history_index++;
			theme = JSON.parse(history[history_index]);
		}
	}

	function reset() {
		theme = make_default();
		push_history();
	}

	function handle_change() {
		push_history();
	}

	function import_theme(json: string) {
		try {
			const parsed = JSON.parse(json);
			theme = parsed;
			push_history();
		} catch {
			// ignore invalid JSON
		}
	}

	function export_theme() {
		const content = generate_css_file(theme);
		const blob = new Blob([content], { type: 'text/css' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `ntstyles-theme-${theme.name.toLowerCase().replace(/\s+/g, '-')}.css`;
		a.click();
		URL.revokeObjectURL(url);
	}

	// ── Light / Dark preview mode ──
	let preview_mode = $state<'light' | 'dark'>('light');

	function toggle_preview_mode() {
		preview_mode = preview_mode === 'light' ? 'dark' : 'light';
	}

	function handle_keydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
			e.preventDefault();
			if (e.shiftKey) redo(); else undo();
		}
	}

	function close_builder() {
		window.history.back();
	}

	// ── Resizable panels ──
	let left_width = $state(480);
	let right_width = $state(360);
	let dragging = $state<'left' | 'right' | null>(null);
	let drag_start_x = 0;
	let drag_start_width = 0;

	const MIN_PANEL = 280;
	const MAX_PANEL = 720;

	function start_drag(side: 'left' | 'right', e: MouseEvent) {
		dragging = side;
		drag_start_x = e.clientX;
		drag_start_width = side === 'left' ? left_width : right_width;
		e.preventDefault();
	}

	function on_drag(e: MouseEvent) {
		if (!dragging) return;
		const delta = e.clientX - drag_start_x;
		if (dragging === 'left') {
			left_width = Math.min(MAX_PANEL, Math.max(MIN_PANEL, drag_start_width + delta));
		} else {
			right_width = Math.min(MAX_PANEL, Math.max(MIN_PANEL, drag_start_width - delta));
		}
	}

	function stop_drag() {
		dragging = null;
	}
</script>

<svelte:window onkeydown={handle_keydown} />

<!-- svelte:body used to capture drag events globally -->
{#if dragging}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<!-- invisible overlay to capture mouse while dragging -->
	<div class="drag-overlay"
		onmousemove={on_drag}
		onmouseup={stop_drag}
		role="presentation"
	></div>
{/if}

<div class="theme-builder-overlay">
	<div class="tb-app">
		<aside class="panel-left" style="width:{left_width}px;">
			<SidebarPanel bind:theme onchange={handle_change} />
		</aside>

		<!-- Left resize handle -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="resize-handle"
			class:active={dragging === 'left'}
			onmousedown={(e) => start_drag('left', e)}
			role="separator"
			aria-orientation="vertical"
			aria-label="Resize settings panel"
		>
			<div class="handle-line"></div>
		</div>

		<main class="panel-center">
			<div class="mode-toggle-bar">
				<button class="mode-btn" class:active={preview_mode === 'light'} onclick={() => preview_mode = 'light'}>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
					Light
				</button>
				<button class="mode-btn" class:active={preview_mode === 'dark'} onclick={() => preview_mode = 'dark'}>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
					Dark
				</button>
			</div>
			<PreviewPanel {theme} mode={preview_mode} />
		</main>

		<!-- Right resize handle -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="resize-handle"
			class:active={dragging === 'right'}
			onmousedown={(e) => start_drag('right', e)}
			role="separator"
			aria-orientation="vertical"
			aria-label="Resize export panel"
		>
			<div class="handle-line"></div>
		</div>

		<aside class="panel-right" style="width:{right_width}px;">
			<button class="close-btn" onclick={close_builder} aria-label="Close theme builder" title="Back to docs">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
			</button>
			<ExportPanel {theme} onimport={import_theme} />
		</aside>

		<FloatingToolbar {can_undo} {can_redo} onundo={undo} onredo={redo} onreset={reset} onexport={export_theme} />
	</div>
</div>

<style>
	/* Override ntstyles reset which sets svg { display: block } and collapses SVG width in flex */
	.theme-builder-overlay :global(svg) {
		flex-shrink: 0;
	}

	/*
	 * Hide parent layout chrome when theme builder is active.
	 * The overlay is trapped inside .center-wrapper's stacking context
	 * (created by position: sticky), so the parent's TOC bleeds through.
	 * Using :has() to hide the parent shell and break the stacking context.
	 * NOTE: No direct-child selectors from body — SvelteKit wraps in a <div>.
	 */
	:global(body:has(.theme-builder-overlay) #appshell-header) {
		display: none !important;
	}
	:global(body:has(.theme-builder-overlay) .appshell > .left-wrapper) {
		display: none !important;
	}
	:global(body:has(.theme-builder-overlay) .appshell > .right-wrapper) {
		display: none !important;
	}
	/* Break the sticky stacking context so the fixed overlay can escape */
	:global(body:has(.theme-builder-overlay) .appshell > .center-wrapper) {
		position: static !important;
		overflow: visible !important;
		height: auto !important;
	}
	:global(body:has(.theme-builder-overlay) .appshell) {
		display: block !important;
	}
	:global(body:has(.theme-builder-overlay) .main-container) {
		padding: 0 !important;
		min-height: 0 !important;
	}

	/* Full-screen overlay */
	.theme-builder-overlay {
		position: fixed;
		inset: 0;
		z-index: 10000;
		background: #0a0a0a;
	}

	.tb-app {
		display: flex;
		height: 100vh;
		color: #e0e0e0;
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	.close-btn {
		position: absolute;
		top: 8px;
		right: 8px;
		z-index: 10;
		width: 32px;
		height: 32px;
		border-radius: 8px;
		background: #1a1a1a;
		border: 1px solid #333;
		color: #888;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all .15s;
	}
	.close-btn:hover { color: #fff; background: #2a2a2a; border-color: #555; }
	.close-btn svg { width: 18px; height: 18px; flex-shrink: 0; }

	/* ── Panels ── */

	.panel-left {
		flex-shrink: 0;
		background: #0f0f0f;
		overflow-y: auto;
	}

	.panel-center {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.mode-toggle-bar {
		display: flex;
		gap: 2px;
		padding: 6px 12px;
		background: #111;
		border-bottom: 1px solid #1e1e1e;
		flex-shrink: 0;
	}
	.mode-btn {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 5px 12px;
		border-radius: 6px;
		background: none;
		border: 1px solid transparent;
		color: #777;
		font-size: 11px;
		font-weight: 500;
		cursor: pointer;
		font-family: inherit;
		transition: all .15s;
	}
	.mode-btn:hover { color: #bbb; background: #1a1a1a; }
	.mode-btn.active { color: #e0e0e0; background: #1e1e1e; border-color: #333; }
	.mode-btn svg { flex-shrink: 0; }

	.panel-right {
		position: relative;
		flex-shrink: 0;
		background: #0f0f0f;
		overflow-y: auto;
	}

	/* ── Resize handles ── */

	.resize-handle {
		width: 8px;
		flex-shrink: 0;
		cursor: col-resize;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #0a0a0a;
		transition: background .15s;
		position: relative;
		z-index: 2;
	}
	.resize-handle:hover,
	.resize-handle.active {
		background: #1a1a1a;
	}
	.resize-handle:hover .handle-line,
	.resize-handle.active .handle-line {
		background: #3b82f6;
	}

	.handle-line {
		width: 2px;
		height: 40px;
		border-radius: 1px;
		background: #2a2a2a;
		transition: background .15s, height .15s;
	}
	.resize-handle:hover .handle-line,
	.resize-handle.active .handle-line {
		height: 60px;
	}

	/* Drag overlay captures mouse events globally */
	.drag-overlay {
		position: fixed;
		inset: 0;
		z-index: 10003;
		cursor: col-resize;
	}

	/* Custom scrollbar for dark panels */
	.panel-left::-webkit-scrollbar,
	.panel-right::-webkit-scrollbar {
		width: 6px;
	}
	.panel-left::-webkit-scrollbar-track,
	.panel-right::-webkit-scrollbar-track {
		background: transparent;
	}
	.panel-left::-webkit-scrollbar-thumb,
	.panel-right::-webkit-scrollbar-thumb {
		background: #2a2a2a;
		border-radius: 3px;
	}
	.panel-left::-webkit-scrollbar-thumb:hover,
	.panel-right::-webkit-scrollbar-thumb:hover {
		background: #444;
	}

	/* Responsive: hide right panel on smaller screens */
	@media (max-width: 1100px) {
		.panel-right { display: none; }
		.resize-handle + .panel-right { display: none; }
		/* hide the right resize handle too */
		.panel-center ~ .resize-handle { display: none; }
	}
	@media (max-width: 800px) {
		.panel-left { width: 260px !important; }
	}
</style>
