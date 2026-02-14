<script lang="ts">
	let { can_undo, can_redo, onundo, onredo, onreset, onexport }: {
		can_undo: boolean;
		can_redo: boolean;
		onundo: () => void;
		onredo: () => void;
		onreset: () => void;
		onexport: () => void;
	} = $props();

	let hovered_btn = $state('');
</script>

<div class="toolbar">
	<div class="toolbar-inner">
		<button class="tb-btn" disabled={!can_undo} onclick={onundo}
			onmouseenter={() => hovered_btn = 'undo'} onmouseleave={() => hovered_btn = ''}
			aria-label="Undo">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h10a8 8 0 0 1 8 8v2M3 10l6 6m-6-6 6-6"/></svg>
			{#if hovered_btn === 'undo'}<span class="tooltip">Undo (Ctrl+Z)</span>{/if}
		</button>

		<button class="tb-btn" disabled={!can_redo} onclick={onredo}
			onmouseenter={() => hovered_btn = 'redo'} onmouseleave={() => hovered_btn = ''}
			aria-label="Redo">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10H11a8 8 0 0 0-8 8v2m18-10-6 6m6-6-6-6"/></svg>
			{#if hovered_btn === 'redo'}<span class="tooltip">Redo (Ctrl+Shift+Z)</span>{/if}
		</button>

		<div class="tb-sep"></div>

		<button class="tb-btn" onclick={onreset}
			onmouseenter={() => hovered_btn = 'reset'} onmouseleave={() => hovered_btn = ''}
			aria-label="Reset to defaults">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15"/></svg>
			{#if hovered_btn === 'reset'}<span class="tooltip">Reset</span>{/if}
		</button>

		<div class="tb-sep"></div>

		<button class="tb-btn accent" onclick={onexport}
			onmouseenter={() => hovered_btn = 'export'} onmouseleave={() => hovered_btn = ''}
			aria-label="Export theme">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v1a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-1m-4-4-4 4m0 0-4-4m4 4V4"/></svg>
			{#if hovered_btn === 'export'}<span class="tooltip">Export CSS</span>{/if}
		</button>
	</div>
</div>

<style>
	.toolbar { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); z-index:10001; }
	.toolbar-inner { display:flex; align-items:center; gap:4px; background:#0c0c0c; border:1px solid #2a2a2a; border-radius:100px; padding:6px 8px; box-shadow:0 8px 32px rgba(0,0,0,.6); }

	.tb-btn { position:relative; width:36px; height:36px; border-radius:50%; background:none; border:none; color:#888; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all .15s; }
	.tb-btn svg { width:16px; height:16px; flex-shrink:0; }
	.tb-btn:hover:not(:disabled) { background:#1e1e1e; color:#fff; }
	.tb-btn:disabled { opacity:.25; cursor:not-allowed; }
	.tb-btn.accent { background:#2563eb; color:#fff; }
	.tb-btn.accent:hover { background:#1d4ed8; }

	.tb-sep { width:1px; height:20px; background:#2a2a2a; margin:0 2px; }

	.tooltip { position:absolute; bottom:calc(100% + 8px); left:50%; transform:translateX(-50%); background:#1e1e1e; color:#eee; font-size:11px; padding:4px 10px; border-radius:6px; white-space:nowrap; pointer-events:none; border:1px solid #333; }
</style>
