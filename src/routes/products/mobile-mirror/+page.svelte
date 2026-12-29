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
	<title>Mobile Mirror — CTRLpotato Real-Time AI Interview Assistant</title>
	<meta name="description" content="CTRLpotato Mobile Mirror — hide the desktop app and control everything from your phone. Answers mirror to your phone in real time during interviews." />
	<link rel="canonical" href="https://www.ctrlpotato.com/products/mobile-mirror" />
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

	.hero-visual {
		display: flex;
		justify-content: center;
		margin-bottom: 60px;
	}

	.phone-mockup {
		width: 300px;
		height: 600px;
		background: #141414;
		border-radius: 40px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
		overflow: hidden;
		position: relative;
	}

	.phone-screen {
		padding: 24px;
		font-size: 14px;
		color: #fff;
	}

	.phone-screen h3 {
		color: #ffcf21;
		margin: 0 0 16px 0;
		font-size: 18px;
	}

	.phone-answer {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		padding: 16px;
		margin-bottom: 16px;
	}

	.qr-code {
		position: absolute;
		bottom: 24px;
		left: 50%;
		transform: translateX(-50%);
		width: 80px;
		height: 80px;
		background: #fff;
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 10px;
		color: #141414;
		font-weight: 700;
	}

	.feature-section {
		margin-bottom: 60px;
	}

	.feature-section h2 {
		font-size: 24px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 12px 0;
	}

	.feature-section p {
		font-size: 15px;
		color: #565656;
		line-height: 1.6;
		margin: 0 0 24px 0;
	}

	.steps {
		display: flex;
		flex-direction: column;
		gap: 16px;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 32px;
	}

	.step {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}

	.step-number {
		flex-shrink: 0;
		width: 32px;
		height: 32px;
		background: #141414;
		color: #fff;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: 14px;
	}

	.step-content h4 {
		margin: 0 0 4px 0;
		font-size: 16px;
		color: #141414;
	}

	.step-content p {
		margin: 0;
		color: #565656;
		font-size: 14px;
		line-height: 1.5;
	}

	.comparison-table {
		width: 100%;
		border-collapse: collapse;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		overflow: hidden;
		margin-bottom: 40px;
	}

	.comparison-table th {
		background: #fafafa;
		text-align: left;
		padding: 16px 24px;
		font-size: 13px;
		font-weight: 700;
		color: #141414;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
	}

	.comparison-table td {
		padding: 16px 24px;
		font-size: 14px;
		color: #565656;
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
	}

	.comparison-table tr:last-child td {
		border-bottom: none;
	}

	.status-yes {
		color: #22c55e;
		font-weight: 600;
	}

	.status-no {
		color: #999;
		font-weight: 600;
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

		.phone-mockup {
			width: 260px;
			height: 520px;
		}

		.steps {
			padding: 24px;
		}

		.cta-box {
			padding: 40px 24px;
		}
	}
</style>

<div class="page-container">
	<div class="page-header">
		<h1>Mobile Mirror</h1>
		<p>
			Hide the desktop app completely and control everything from your phone. Answers appear
			in real time — nothing shows on your shared screen.
		</p>
	</div>

	<div class="hero-visual">
		<div class="phone-mockup">
			<div class="phone-screen">
				<h3>CTRLpotato</h3>
				<div class="phone-answer">
					<strong>Q:</strong> Implement a function to find the longest substring without repeating characters.
				</div>
				<div class="phone-answer">
					<strong>A:</strong> Use a sliding window with a hash set. Track the start index and max length as you iterate.
				</div>
				<div class="phone-answer">
					<strong>Time:</strong> O(n) • <strong>Space:</strong> O(min(m, n))
				</div>
				<div class="qr-code">SCAN QR</div>
			</div>
		</div>
	</div>

	<div class="feature-section">
		<h2>📱 Go Stealth with Mobile Mirror</h2>
		<p>
			CTRLpotato’s Mobile Mirror lets you use your phone as a second screen during interviews.
			The desktop app stays hidden — nothing appears on your shared screen, not even a
			taskbar icon or focus change.
		</p>
		<div class="feature-section">
			<p>
				<strong>Works with Zoom, HackerRank, LeetCode, CodeSignal, TestGorilla, and more.</strong>
				Whether you're in a live coding round or an online assessment, your phone becomes
				your private answer viewer.
			</p>
		</div>
	</div>

	<div class="feature-section">
		<h2>How Mobile Mirror Works</h2>
		<div class="steps">
			<div class="step">
				<div class="step-number">1</div>
				<div class="step-content">
					<h4>Scan the QR code</h4>
					<p>Open the desktop app and scan the QR code with your phone.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">2</div>
				<div class="step-content">
					<h4>Open the live viewer</h4>
					<p>A live viewer opens in your mobile browser — no app installation needed.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">3</div>
				<div class="step-content">
					<h4>Position your phone</h4>
					<p>Set your phone to stay awake and lean it against your laptop where you can see it.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">4</div>
				<div class="step-content">
					<h4>Use it during the interview</h4>
					<p>View answers on your phone, control the app remotely, or use keyboard shortcuts as usual. Answers update live.</p>
				</div>
			</div>
		</div>
	</div>

	<div class="feature-section">
		<h2>Desktop vs Mobile Mirror</h2>
		<table class="comparison-table">
			<thead>
				<tr>
					<th>Feature</th>
					<th>Desktop App</th>
					<th>Mobile Mirror</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Visible on shared screen</td>
					<td><span class="status-no">Yes — window visible</span></td>
					<td><span class="status-yes">No — fully hidden</span></td>
				</tr>
				<tr>
					<td>Task Manager / Activity Monitor</td>
					<td><span class="status-no">May appear</span></td>
					<td><span class="status-yes">Not applicable</span></td>
				</tr>
				<tr>
					<td>Answers displayed on</td>
					<td>Desktop screen</td>
					<td>Your phone</td>
				</tr>
				<tr>
					<td>Control method</td>
					<td>Keyboard shortcuts</td>
					<td>Phone + keyboard shortcuts</td>
				</tr>
				<tr>
					<td>Real-time updates</td>
					<td>Yes</td>
					<td>Yes</td>
				</tr>
				<tr>
					<td>Requires QR setup</td>
					<td>No</td>
					<td>Yes (one-time)</td>
				</tr>
			</tbody>
		</table>
	</div>

	<div class="cta-box">
		<h2>Try Mobile Mirror today</h2>
		<p>
			Download CTRLpotato and get 10 free Ask AI answers plus 20 minutes of live transcription.
			No credit card required.
		</p>
		<a href="/" class="cta-button">Download CTRLpotato<span class="btn-arrow">→</span></a>
	</div>
</div>
