<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>CTRLpotato — Real-Time AI Interview Assistant</title>
	<meta name="description" content="Real-time AI interview assistant for live interviews and coding tests. Capture audio, screenshots, or text and get structured answers. 10 free uses." />
</svelte:head>

<nav class="primary-nav" aria-label="Primary">
	<a href="/" class="brand-link" aria-label="CTRLpotato Home">
		<span class="brand">CTRLpotato</span>
	</a>
	<a href="#how-it-works" class="nav-link">How it works</a>
	<a href="/answer-generator" class="nav-link">Answer generator</a>
	<a href="/reviews" class="nav-link">Reviews</a>
	<a href="/pricing" class="nav-link">Pricing</a>
	<a href="/mirror" class="nav-link">Mobile Mirror</a>
	<a href="/autopilot" class="nav-link">Autopilot</a>
</nav>

{@render children()}
