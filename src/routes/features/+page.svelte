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
	<title>Features — CTRLpotato Real-Time AI Interview Assistant</title>
	<meta name="description" content="CTRLpotato features: Mobile Mirror, real-time AI interview assistance, top-tier AI models, invisible operation, never steals focus, advanced keyboard shortcuts, code answers in your language." />
	<link rel="canonical" href="https://www.ctrlpotato.com/features" />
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
		max-width: 900px;
		margin: 0 auto;
		padding: 80px 20px;
	}

	.page-header {
		text-align: center;
		margin-bottom: 80px;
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

	.feature-section {
		margin-bottom: 80px;
	}

	.feature-section h2 {
		font-size: 24px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 12px 0;
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.feature-section p {
		font-size: 15px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 24px 0;
	}

	.feature-detail {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 24px 32px;
		margin-bottom: 40px;
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 24px;
		margin-top: 30px;
	}

	.feature-card {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 24px 32px;
	}

	.feature-card h3 {
		font-size: 17px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 10px 0;
	}

	.feature-card p {
		font-size: 13px;
		color: #565656;
		line-height: 1.5;
		margin: 0;
	}

	.cta-box {
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
		border-radius: 20px;
		padding: 60px 40px;
		text-align: center;
		border: 1px solid rgba(0, 0, 0, 0.08);
	}

	.cta-box h2 {
		font-size: 28px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 16px 0;
	}

	.cta-box p {
		font-size: 16px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 32px 0;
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

		.page-header h1 {
			font-size: 32px;
		}

		.feature-detail {
			padding: 20px 24px;
		}

		.feature-card {
			padding: 20px 24px;
		}

		.cta-box {
			padding: 40px 24px;
		}
	}
</style>

<div class="page-container">
	<div class="page-header">
		<h1>Features</h1>
		<p>
			Everything CTRLpotato is built to do — real-time AI interview assistance, Mobile Mirror
			for stealth operation, top-tier model selection, and more.
		</p>
	</div>

	<div class="feature-section">
		<h2>📱 Mobile Mirror — Interview on Your Phone</h2>
		<p>
			Hide the desktop app completely and control everything from your phone. Answers appear
			in real time — nothing shows on your shared screen.
		</p>
		<div class="feature-detail">
			<p>
				<strong>How it works:</strong> Scan a QR code from the desktop app. A live viewer
				opens in your mobile browser. Set your phone to stay awake and lean it somewhere
				visible — like against your laptop. CTRLpotato keeps running on your desktop — you
				can view answers on your phone, control the app remotely, or use keyboard shortcuts
				as usual. Answers update live on your phone.
			</p>
		</div>
	</div>

	<div class="feature-section">
		<h2>🧠 Real-Time Help, Just for You</h2>
		<p>
			Capture questions with a single key. Record audio, highlight text, or snap precise
			screenshots. Hit a key and get the answer — first a hint, then the full story.
		</p>
		<div class="feature-detail">
			<p>
				CTRLpotato stays on your side of the screen. Everything appears in your workspace,
				not in the shared view. It works with Zoom, HackerRank, LeetCode, CodeSignal,
				TestGorilla, and more.
			</p>
		</div>
	</div>

	<div class="feature-section">
		<h2>🤖 Switch Between Top-Tier AI Models</h2>
		<p>
			Pick the model that’s best suited for speed, reasoning, or creativity — right from the app.
		</p>
		<div class="feature-grid">
			<div class="feature-card">
				<h3>Claude Opus 5.5</h3>
				<p>Advanced reasoning for complex interview questions.</p>
			</div>
			<div class="feature-card">
				<h3>Sonnet 5.5</h3>
				<p>Balanced performance for coding and general questions.</p>
			</div>
			<div class="feature-card">
				<h3>GPT-5.6 Sol</h3>
				<p>OpenAI’s latest model for fast, accurate answers.</p>
			</div>
			<div class="feature-card">
				<h3>GPT-4.1</h3>
				<p>Reliable model for standard interview prep.</p>
			</div>
			<div class="feature-card">
				<h3>Gemini 3.1 Pro</h3>
				<p>Google’s flagship model for deep reasoning.</p>
			</div>
			<div class="feature-card">
				<h3>Gemini 3.8 Flash</h3>
				<p>Fast model for quick answers during timed interviews.</p>
			</div>
			<div class="feature-card">
				<h3>GPT OSS 120b</h3>
				<p>Open-weight model for privacy-focused users.</p>
			</div>
		</div>
	</div>

	<div class="feature-section">
		<h2>👻 Invisible in Task Manager &amp; Activity Monitor</h2>
		<p>
			CTRLpotato runs discreetly — it doesn’t show up in your taskbar or activity monitor
			during screen sharing.
		</p>
	</div>

	<div class="feature-section">
		<h2>🎯 Never Steals Focus</h2>
		<p>
			The assistant never interrupts your workflow. It stays in the background until you
			trigger it with a keyboard shortcut.
		</p>
	</div>

	<div class="feature-section">
		<h2>⌨️ Advanced Keyboard Shortcuts</h2>
		<p>
			Trigger screenshots, ask AI, and read answers — all without taking your hands off the
			keyboard.
		</p>
	</div>

	<div class="feature-section">
		<h2>💻 Code Answers in Your Language</h2>
		<p>
			Get coding answers in your preferred programming language. Tailored to your role, your
			stack, your style.
		</p>
	</div>

	<div class="cta-box">
		<h2>Ready to ace your next interview?</h2>
		<p>Join 8,000+ candidates already winning interviews with CTRLpotato.</p>
		<a href="/" class="cta-button">Download CTRLpotato<span class="btn-arrow">→</span></a>
	</div>
</div>
