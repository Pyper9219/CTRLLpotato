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
	<title>Answer Generator — CTRLpotato Real-Time AI Interview Assistant</title>
	<meta name="description" content="CTRLpotato Answer Generator — tell us about yourself and get personalized interview answers. Free tool for interview preparation." />
	<link rel="canonical" href="https://www.ctrlpotato.com/answer-generator" />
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
		max-width: 700px;
		margin: 0 auto;
		padding: 80px 20px;
	}

	.page-header {
		text-align: center;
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
		margin: 0;
	}

	.generator-card {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 20px;
		padding: 40px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
	}

	.form-group {
		margin-bottom: 24px;
	}

	.form-group label {
		display: block;
		font-size: 14px;
		font-weight: 600;
		color: #141414;
		margin-bottom: 8px;
	}

	.form-group input,
	.form-group textarea,
	.form-group select {
		width: 100%;
		padding: 12px 16px;
		border: 1px solid rgba(0, 0, 0, 0.15);
		border-radius: 10px;
		font-size: 14px;
		font-family: inherit;
		background: #fff;
		color: #161616;
		box-sizing: border-box;
	}

	.form-group input:focus,
	.form-group textarea:focus,
	.form-group select:focus {
		outline: none;
		border-color: #141414;
		ring: 2px;
	}

	.form-group textarea {
		height: 120px;
		resize: vertical;
	}

	.generate-button {
		width: 100%;
		padding: 14px 24px;
		background: #141414;
		color: #fff;
		border: none;
		border-radius: 10px;
		font-size: 16px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.generate-button:hover {
		background: #000;
	}

	.generate-button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.result-card {
		margin-top: 30px;
		padding: 24px;
		background: #fafafa;
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 12px;
	}

	.result-card h3 {
		font-size: 18px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 12px 0;
	}

	.result-card p {
		font-size: 14px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 12px 0;
		white-space: pre-wrap;
	}

	.empty-state {
		text-align: center;
		color: #999;
		font-size: 14px;
		padding: 40px 20px;
	}

	.cta-box {
		margin-top: 40px;
		text-align: center;
	}

	.cta-box p {
		color: #565656;
		margin-bottom: 20px;
	}

	.cta-button.secondary {
		background: transparent;
		color: #141414;
		border: 1px solid #141414;
	}

	@media (max-width: 768px) {
		.page-container {
			padding: 60px 16px;
		}

		.generator-card {
			padding: 24px;
		}
	}
</style>

<div class="page-container">
	<div class="page-header">
		<h1>Answer Generator</h1>
		<p>
			Tell us about yourself and get personalized interview answers. Free tool — no account required.
		</p>
	</div>

	<div class="generator-card">
		<form on:submit|preventDefault>
			<div class="form-group">
				<label for="role">What role are you interviewing for?</label>
				<input type="text" id="role" placeholder="e.g. Software Engineer, Product Manager" />
			</div>
			<div class="form-group">
				<label for="experience">Years of experience</label>
				<select id="experience">
					<option value="0-2">0–2 years</option>
					<option value="3-5">3–5 years</option>
					<option value="6-10">6–10 years</option>
					<option value="10+">10+ years</option>
				</select>
			</div>
			<div class="form-group">
				<label for="company">Target company (optional)</label>
				<input type="text" id="company" placeholder="e.g. Google, Stripe, startup" />
			</div>
			<div class="form-group">
				<label for="question">Paste the interview question</label>
				<textarea id="question" placeholder="Paste the coding or behavioral question here..."></textarea>
			</div>
			<button type="submit" class="generate-button">Generate Answer</button>
		</form>

		<div class="result-card">
			<h3>Your Personalized Answer</h3>
			<p class="empty-state">Generate an answer to see it here.</p>
		</div>
	</div>

	<div class="cta-box">
		<p>Want real-time help during live interviews?</p>
		<a href="/" class="cta-button secondary">Download CTRLpotato<span class="btn-arrow">→</span></a>
	</div>
</div>
