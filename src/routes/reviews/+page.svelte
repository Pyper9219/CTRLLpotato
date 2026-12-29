<script lang="ts">
	import { onMount } from 'svelte';

	onMount(() => {
		if (!document.fonts || typeof document.fonts.load !== 'function') {
			return;
		}
		document.fonts.load('800 1em "Satoshi Variable"').then(() => {
			document.documentElement.classList.remove('ctrlpotato-fonts-loading');
		});
		setTimeout(() => {
			document.documentElement.classList.remove('ctrlpotato-fonts-loading');
		}, 3000);
	});
</script>

<svelte:head>
	<title>Reviews — AI Interview Assistant Comparisons | CTRLpotato</title>
	<meta name="description" content="Hands-on CTRLpotato reviews and comparisons: Cluely, Interview Coder, LockedIn AI, ULTRACODE AI, Parakeet AI, Final Round AI. Methodology, evidence, and test results." />
	<link rel="canonical" href="https://www.ctrlpotato.com/reviews" />
</svelte:head>

<style>
	html.ctrlpotato-fonts-loading body {
		visibility: hidden;
	}
	body {
		font-family:
			"Inter Variable",
			-apple-system,
			BlinkMacSystemFont,
			"Segoe UI",
			Roboto,
			Oxygen-Sans,
			Ubuntu,
			Cantarell,
			"Helvetica Neue",
			sans-serif;
		margin: 0;
		background: #fafafa;
		color: #161616;
	}

	.page-container {
		max-width: 1000px;
		margin: 0 auto;
		padding: 80px 20px;
	}

	.page-header {
		margin-bottom: 50px;
	}

	.page-header h1 {
		font-size: clamp(32px, 5vw, 56px);
		line-height: 1.1;
		margin: 0 0 16px 0;
		letter-spacing: -0.02em;
	}

	.page-header p {
		font-size: 18px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 14px 0;
	}

	.method-link {
		color: #111;
		font-size: 14px;
		font-weight: 800;
		text-decoration: underline;
		text-decoration-color: #ffcf21;
		text-decoration-thickness: 2px;
		text-underline-offset: 4px;
	}

	.review-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: 16px;
	}

	.review-card {
		display: flex;
		flex-direction: column;
		min-height: 240px;
		padding: 24px;
		border: 1.5px solid #181818;
		border-radius: 15px;
		background: #fff;
		color: #161616;
		text-decoration: none;
		transition: transform 0.18s ease, box-shadow 0.18s ease;
	}

	.review-card:hover {
		transform: translateY(-3px);
		box-shadow: 4px 5px 0 #181818;
	}

	.review-card-label {
		color: #777;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		margin-bottom: 12px;
	}

	.review-card h3 {
		margin: 0 0 10px 0;
		font-size: 20px;
		line-height: 1.15;
	}

	.review-card p {
		margin: 0 0 20px 0;
		color: #555;
		font-size: 13px;
		line-height: 1.55;
	}

	.review-card-link {
		margin-top: auto;
		padding-top: 18px;
		font-size: 13px;
		font-weight: 800;
		color: #111;
		text-decoration: none;
	}

	.methodology {
		margin-top: 80px;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 20px;
		padding: 48px 40px;
	}

	.methodology h2 {
		font-size: 24px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 16px 0;
	}

	.methodology p {
		font-size: 15px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 24px 0;
	}

	.cta-box {
		margin-top: 60px;
		text-align: center;
	}

	.cta-box p {
		color: #565656;
		margin-bottom: 20px;
	}

	.cta-button {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 14px 28px;
		background: #141414;
		color: #fff;
		border: none;
		border-radius: 12px;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		text-decoration: none;
		transition: all 0.2s ease;
	}

	.cta-button:hover {
		transform: translateY(-2px);
	}

	.btn-arrow {
		font-size: 1.2rem;
	}

	@media (max-width: 768px) {
		.page-container {
			padding: 60px 16px;
		}

		.methodology {
			padding: 32px 24px;
		}

		.review-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		@media (max-width: 640px) {
			.review-grid {
				grid-template-columns: 1fr;
			}
		}
	}
</style>

<div class="page-container">
	<div class="page-header">
		<h1>Reviews</h1>
		<p>
			Hands-on AI interview assistant reviews with the evidence attached. We install competing
			desktop apps, rerun the same scenarios, and document what worked and what failed with
			screenshots and videos.
		</p>
		<a href="/reviews/methodology" class="method-link">Browse all reviews and methodology →</a>
	</div>

	<div class="review-grid">
		<a href="/reviews/cluely" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Cluely</h3>
			<p>Coding, answer shape, focus, cursor, and shortcut tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/interview-coder" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Interview Coder</h3>
			<p>Screen-share, audio, coding, shortcut, and pricing tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/lockedin-ai" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>LockedIn AI</h3>
			<p>Audio, focus, hotkey, process, and live-answer tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/ultracode" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>ULTRACODE AI</h3>
			<p>macOS and Windows claim, architecture, and workflow audit.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/parakeet-ai" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Parakeet AI</h3>
			<p>Repeated accuracy, context, stealth, desktop-control, and live workflow tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/final-round-ai" class="review-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Final Round AI</h3>
			<p>Live Copilot, Scan Code context, focus, Task Manager, answer-shape, and pricing tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
	</div>

	<div class="methodology">
		<h2>Review Methodology</h2>
		<p>
			We install competing desktop apps, rerun the same scenarios, and document what worked
			and what failed with screenshots and videos. Every review covers platform support,
			stealth/detection, focus behavior, keyboard shortcuts, answer quality, and pricing.
		</p>
		<p>
			Want the full methodology? <a href="/reviews/methodology" style="color: #4a6988; text-decoration: underline;">Read our testing approach →</a>
		</p>
	</div>

	<div class="cta-box">
		<p>Ready to ace your next interview?</p>
		<a href="/" class="cta-button">Download CTRLpotato<span class="btn-arrow">→</span></a>
	</div>
</div>
