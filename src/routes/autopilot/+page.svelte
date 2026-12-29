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
	<title>Advanced Autopilot — CTRLpotato Real-Time AI Interview Assistant</title>
	<meta name="description" content="CTRLpotato Advanced Autopilot — real-time screen understanding, live feedback on factual and technical mistakes, 32-language speech recognition, faster answers during live interviews." />
	<link rel="canonical" href="https://www.ctrlpotato.com/autopilot" />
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
		margin-bottom: 60px;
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
		<h1>Advanced Autopilot</h1>
		<p>
			AI assistance that understands more than just the conversation — real-time screen
			understanding, live feedback on factual and technical mistakes, and premium speech
			recognition in 32 languages.
		</p>
	</div>

	<div class="feature-section">
		<h2>👁️ Advanced Autopilot — Sees Your Screen in Real Time</h2>
		<p>
			Advanced Autopilot sees and understands your screen as you interview. It provides live
			feedback on factual or technical mistakes, follows accents and noisy conversations more
			accurately in 32 languages, and delivers faster answers when you need them most.
		</p>
		<div class="feature-detail">
			<p>
				<strong>What it does:</strong> Monitors your shared screen during live interviews,
				detects questions as they appear, and generates answers automatically — no manual
				trigger needed. Gets live feedback on factual or technical mistakes before you
				submit your answer.
			</p>
		</div>
	</div>

	<div class="feature-section">
		<h2>🌍 32-Language Speech Recognition</h2>
		<p>
			Follow accents and noisy conversations more accurately in 32 languages. Premium speech
			recognition ensures every word is captured correctly, even in challenging audio
			environments.
		</p>
	</div>

	<div class="feature-section">
		<h2>⚡ Faster Answers</h2>
		<p>
			4 hours of faster Advanced Autopilot per month (MAX plan). Get answers quicker during
			timed interviews when every second counts.
		</p>
	</div>

	<div class="feature-section">
		<h2>📊 Advanced Autopilot vs Standard Autopilot</h2>
		<table class="comparison-table">
			<thead>
				<tr>
					<th>Feature</th>
					<th>Standard Autopilot</th>
					<th>Advanced Autopilot</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td>Screen understanding</td>
					<td><span class="status-no">No</span></td>
					<td><span class="status-yes">Yes — sees your screen in real time</span></td>
				</tr>
				<tr>
					<td>Live mistake feedback</td>
					<td><span class="status-no">No</span></td>
					<td><span class="status-yes">Yes — factual &amp; technical errors</span></td>
				</tr>
				<tr>
					<td>Languages supported</td>
					<td>Standard set</td>
					<td>32 languages with premium recognition</td>
				</tr>
				<tr>
					<td>Answer speed</td>
					<td>Standard</td>
					<td>Faster (4 hours/month on MAX)</td>
				</tr>
				<tr>
					<td>Available in plans</td>
					<td>Pro (60 hrs/month combined)</td>
					<td>MAX (4 hours faster/month)</td>
				</tr>
			</tbody>
		</table>
	</div>

	<div class="feature-section">
		<h2>💰 Plans That Include Advanced Autopilot</h2>
		<div class="feature-grid">
			<div class="feature-card">
				<h3>Pro</h3>
				<p>$59/mo or $177 quarterly</p>
				<p>2 hours of Advanced Autopilot for full answers and code each month</p>
				<p>60 hours per month for Standard Autopilot and live transcription combined</p>
			</div>
			<div class="feature-card">
				<h3>MAX</h3>
				<p>$149/mo</p>
				<p>4 hours of faster Advanced Autopilot per month</p>
				<p>430 monthly credits for premium Ask AI models</p>
				<p>Advanced Autopilot sees and understands your screen in real time</p>
			</div>
			<div class="feature-card">
				<h3>Sprint Pass (7 days)</h3>
				<p>$39 once</p>
				<p>1 hour of Advanced Autopilot</p>
				<p>180 premium Ask AI credits for the week</p>
			</div>
			<div class="feature-card">
				<h3>MAX Pass (7 days)</h3>
				<p>$79 once</p>
				<p>2 hours of Advanced Autopilot for the week</p>
				<p>180 premium Ask AI credits for the week</p>
			</div>
		</div>
	</div>

	<div class="cta-box">
		<h2>Ready for Advanced Autopilot?</h2>
		<p>Get real-time screen understanding and live feedback during your interviews.</p>
		<a href="/pricing" class="cta-button">View Pricing<span class="btn-arrow">→</span></a>
	</div>
</div>
