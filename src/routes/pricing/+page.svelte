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
	<title>Pricing — CTRLpotato Real-Time AI Interview Assistant</title>
	<meta name="description" content="CTRLpotato pricing: Free trial with 10 Ask AI answers and 20 minutes of listening. Lite $29/mo, Pro $59/mo ($177 quarterly), MAX $149/mo. 7-day passes: Sprint Pass $39, MAX Pass $79. No renewal." />
	<link rel="canonical" href="https://www.ctrlpotato.com/pricing" />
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
		margin-bottom: 60px;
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

	.pricing-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 24px;
		margin-bottom: 60px;
	}

	.pricing-card {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 32px 24px;
		display: flex;
		flex-direction: column;
	}

	.pricing-card.featured {
		border-color: #ffcf21;
		box-shadow: 0 4px 20px rgba(255, 207, 33, 0.15);
		position: relative;
	}

	.plan-name {
		font-size: 18px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 8px 0;
	}

	.plan-price {
		font-size: 32px;
		font-weight: 800;
		color: #141414;
		margin: 0 0 4px 0;
	}

	.plan-billing {
		font-size: 13px;
		color: #777;
		margin: 0 0 20px 0;
	}

	.plan-description {
		font-size: 14px;
		color: #565656;
		line-height: 1.5;
		margin: 0 0 24px 0;
	}

	.plan-features {
		list-style: none;
		padding: 0;
		margin: 0 0 24px 0;
		flex: 1;
	}

	.plan-features li {
		font-size: 13px;
		color: #565656;
		margin: 0 0 8px 0;
		display: flex;
		align-items: flex-start;
		gap: 8px;
	}

	.plan-features li::before {
		content: "✓";
		color: #22c55e;
		font-weight: 700;
		flex-shrink: 0;
	}

	.plan-features li.not-included {
		color: #999;
	}

	.plan-features li.not-included::before {
		content: "✗";
		color: #999;
	}

	.plan-cta {
		display: block;
		padding: 12px 20px;
		background: #141414;
		color: #fff;
		border: none;
		border-radius: 8px;
		font-size: 14px;
		font-weight: 600;
		cursor: pointer;
		text-decoration: none;
		text-align: center;
		transition: all 0.2s;
	}

	.plan-cta:hover {
		opacity: 0.9;
	}

	.plan-cta.secondary {
		background: transparent;
		color: #141414;
		border: 1px solid #141414;
	}

	/* 7-day passes section */
	.passes-section {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 40px;
		margin-bottom: 60px;
	}

	.passes-section h2 {
		font-size: 24px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 8px 0;
	}

	.passes-section p {
		font-size: 15px;
		color: #565656;
		margin: 0 0 24px 0;
	}

	.passes-grid {
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
		margin-bottom: 20px;
	}

	.pass-card {
		flex: 1;
		min-width: 200px;
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 12px;
		padding: 20px;
		background: #fafafa;
	}

	.pass-card h4 {
		margin: 0 0 8px 0;
		font-size: 16px;
		color: #141414;
	}

	.pass-card p {
		font-size: 13px;
		color: #565656;
		margin: 0 0 12px 0;
	}

	.pass-price {
		font-size: 18px;
		font-weight: 800;
		color: #141414;
		margin: 0 0 16px 0;
	}

	.pass-card ul {
		list-style: none;
		padding: 0;
		margin: 0 0 16px 0;
		font-size: 12px;
		color: #565656;
	}

	.pass-card ul li {
		margin-bottom: 6px;
		display: flex;
		align-items: flex-start;
		gap: 6px;
	}

	.pass-card ul li::before {
		content: "•";
		color: #ffcf21;
		font-weight: 700;
		flex-shrink: 0;
	}

	.footnotes {
		max-width: 800px;
		margin: 0 auto 60px auto;
		font-size: 12px;
		color: #777;
		line-height: 1.6;
	}

	.footnotes div {
		margin-bottom: 12px;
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

		.passes-section {
			padding: 30px 20px;
		}

		.pass-card {
			min-width: 100%;
		}

		.cta-box {
			padding: 40px 24px;
		}
	}
</style>

<div class="page-container">
	<div class="page-header">
		<h1>Pricing</h1>
		<p>
			Start free. Pay when the interview gets real. Choose a subscription for your job search
			or a one-time pass for interview week.
		</p>
	</div>

	<div class="pricing-grid">
		<div class="pricing-card">
			<h3 class="plan-name">Free</h3>
			<p class="plan-description">
				Try CTRLpotato for free — 10 Ask AI answers and 20 minutes of listening. No credit card needed.
			</p>
			<ul class="plan-features">
				<li>10 Ask AI answers</li>
				<li>20 minutes of live transcription</li>
				<li class="not-included">Autopilot</li>
				<li class="not-included">Mobile Mirror</li>
				<li class="not-included">Premium AI models</li>
			</ul>
			<button class="plan-cta secondary">Start free trial with Google →</button>
		</div>

		<div class="pricing-card featured">
			<h3 class="plan-name">Lite</h3>
			<p class="plan-price">$29</p>
			<p class="plan-billing">/mo Billed monthly. Cancel anytime.</p>
			<p class="plan-description">Get help on demand while you prepare.</p>
			<ul class="plan-features">
				<li>Ask AI about a screenshot, text or audio</li>
				<li>Ask AI on standard models without spending premium credits</li>
				<li>30 hours of live transcription per month</li>
				<li>Personalize answers with your resume and review session debriefs</li>
				<li class="not-included">Autopilot</li>
				<li class="not-included">Mobile Mirror</li>
				<li class="not-included">Premium AI models</li>
			</ul>
			<button class="plan-cta">Start Lite — $29/mo →</button>
		</div>

		<div class="pricing-card">
			<h3 class="plan-name">Pro</h3>
			<p class="plan-price">$59</p>
			<p class="plan-billing">/mo $69 — $177 billed quarterly. Cancel anytime.</p>
			<p class="plan-description">Get hands-free answers as questions come up.</p>
			<ul class="plan-features">
				<li>Everything in Lite, plus automatic answers and follow-ups</li>
				<li>2 hours of Advanced Autopilot for full answers and code each month</li>
				<li>180 monthly credits for premium Ask AI models</li>
				<li>Read answers and control the app from your phone</li>
				<li>60 hours per month for Standard Autopilot and live transcription combined</li>
			</ul>
			<button class="plan-cta">Start Pro — $59/mo →</button>
		</div>

		<div class="pricing-card">
			<h3 class="plan-name">MAX</h3>
			<p class="plan-price">$149</p>
			<p class="plan-billing">/mo Billed monthly. Cancel anytime.</p>
			<p class="plan-description">AI assistance that understands more than just the conversation.</p>
			<ul class="plan-features">
				<li>Advanced Autopilot sees and understands your screen in real time</li>
				<li>Get live feedback on factual or technical mistakes</li>
				<li>Follow accents and noisy conversations more accurately in 32 languages</li>
				<li>4 hours of faster Advanced Autopilot per month</li>
				<li>430 monthly credits for premium Ask AI models</li>
			</ul>
			<button class="plan-cta">Start MAX — $149/mo →</button>
		</div>
	</div>

	<div class="passes-section">
		<h2>7-day passes</h2>
		<p>One week of access. No renewal. Passes do not renew.</p>
		<div class="passes-grid">
			<div class="pass-card">
				<h4>Sprint Pass</h4>
				<p>One week of Pro — Hands-free interview help for one week.</p>
				<p class="pass-price">$39 once</p>
				<ul>
					<li>7 days of access. No renewal.</li>
					<li>Pro features, including Autopilot and Mobile Mirror</li>
					<li>1 hour of Advanced Autopilot</li>
					<li>180 premium Ask AI credits for the week</li>
				</ul>
				<button class="plan-cta" style="width: 100%;">Get Sprint Pass — $39 →</button>
			</div>
			<div class="pass-card">
				<h4>MAX Pass</h4>
				<p>One week of MAX — AI assistance that understands more than just the conversation.</p>
				<p class="pass-price">$79 once</p>
				<ul>
					<li>7 days of access. No renewal.</li>
					<li>Advanced Autopilot sees and understands your screen in real time</li>
					<li>Premium speech recognition in 32 languages</li>
					<li>2 hours of Advanced Autopilot for the week</li>
					<li>180 premium Ask AI credits for the week</li>
				</ul>
				<button class="plan-cta" style="width: 100%;">Get MAX Pass — $79 →</button>
			</div>
		</div>
	</div>

	<div class="footnotes">
		<div><strong>Refunds</strong> — Request a refund within 7 days. See eligibility.</div>
		<div><strong>Advanced time</strong> — Time counts while listening, even during silence.</div>
		<div><strong>Billing</strong> — Cancel subscriptions anytime. Passes end after 7 days.</div>
		<div><strong>Questions?</strong> <a href="mailto:hello@ctrlpotato.com">hello@ctrlpotato.com</a></div>
	</div>

	<div class="cta-box">
		<h2>Ready to ace your next interview?</h2>
		<p>Join 8,000+ candidates already winning interviews with CTRLpotato.</p>
		<a href="/" class="cta-button">Download CTRLpotato<span class="btn-arrow">→</span></a>
	</div>
</div>
