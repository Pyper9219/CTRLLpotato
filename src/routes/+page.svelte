<script lang="ts">
	import { onMount } from 'svelte';

	let activeFeature = 0;
	let openFaq: number | null = null;
	let showModal: string | null = null;
	let pricingPlan: 'lite' | 'pro' = 'lite';

	const features = [
		{
			title: 'Switch Between Top-Tier AI Models',
			desc: 'Switch between Claude Opus 5.5, Sonnet 5.5, GPT-5.6 Sol, GPT-4.1, Gemini 3.1 Pro, Gemini 3.8 Flash, GPT OSS 120b and more. Pick the model that’s best suited for speed, reasoning, or creativity, right from the app.',
			media: '/video/ai-engine.svg',
			mediaLabel: 'AI Models dashboard'
		},
		{
			title: 'Invisible in Task Manager & Activity Monitor',
			desc: 'CTRLpotato runs completely hidden — no tray icon, no process name, no trace in Task Manager or Activity Monitor. Your interview assistance stays completely invisible to anyone watching your screen.',
			media: '/video/stealth.svg',
			mediaLabel: 'Stealth mode interface'
		},
		{
			title: 'Never Steals Focus',
			desc: 'CTRLpotato never interrupts your workflow. It runs silently in the background and only appears when you summon it with a keyboard shortcut — never stealing focus from your interview window.',
			media: '/video/focus.svg',
			mediaLabel: 'Focus protection interface'
		},
		{
			title: 'Advanced Keyboard Shortcuts',
			desc: 'Trigger screenshots, ask AI, read answers, and toggle mirror mode — all without taking your hands off the keyboard. Fully customizable hotkeys for every workflow.',
			media: '/video/shortcuts.svg',
			mediaLabel: 'Keyboard shortcuts cheat sheet'
		},
		{
			title: 'Code Answers in Your Language',
			desc: 'Get coding answers in your preferred programming language. CTRLpotato supports Python, JavaScript, Java, C++, Go, Rust, and 20+ more languages with syntax-aware formatting.',
			media: '/video/code.svg',
			mediaLabel: 'Multi-language code editor'
		}
	];

	const faqs = [
		{
			q: 'What is an AI interview assistant?',
			a: 'An AI interview assistant helps candidates understand and respond to questions during live interviews. CTRLpotato captures context from audio, selected text, and screenshots, then provides hints or structured answers in its desktop app. This category is also sometimes described as an AI interview helper or interview copilot.'
		},
		{
			q: 'Can interviewers detect CTRLpotato?',
			a: 'CTRLpotato keeps a compact, distraction-free window during calls and won’t interfere with your screen share. If you prefer, you can view answers on your phone as a second screen.'
		},
		{
			q: 'How does the mobile mirroring work?',
			a: 'When you prefer using your phone as a second screen: 1. Scan the QR code from the desktop app using your phone. 2. A live viewer opens in your mobile browser. 3. Set your phone to stay awake and lean it somewhere visible — like against your laptop. 4. CTRLpotato keeps running on your desktop — you can view answers on your phone, control the app remotely, or use keyboard shortcuts as usual. Answers update live on your phone.'
		},
		{
			q: 'Is it ethical to use during interviews?',
			a: 'Many candidates use AI tools. CTRLpotato is designed to help you stay organized and communicate more clearly, but you should only use it in interviews where external tools are allowed.'
		},
		{
			q: 'How does CTRLpotato handle multi-part questions or context?',
			a: 'CTRLpotato uses a context buffer — like a digital clipboard. Add audio, screenshots, and text snippets. Then, send it all at once with a single key to get a complete answer that considers everything.'
		},
		{
			q: 'Will AI answers sound like me?',
			a: 'Yes! CTRLpotato provides hints and full answers structured for you to adapt naturally. Uploading your resume lets the AI tailor responses to your specific experience and tone, making them sound authentic.'
		},
		{
			q: 'What platforms does it work on?',
			a: 'CTRLpotato runs on both macOS and Windows.'
		},
		{
			q: 'How much does CTRLpotato cost?',
			a: 'Sign up with Google for 10 free Ask AI answers and 20 minutes of listening. Lite is $29 per month. Pro is $69 monthly or $177 every three months. MAX is $149 per month. Sprint Pass is $39 for seven days. MAX Pass is $79 for seven days. Passes do not renew.'
		},
		{
			q: 'What happens when my 7-day pass expires?',
			a: 'Your pass ends after seven days. You keep your account and won’t be charged again. You can buy another pass or choose a subscription from your dashboard.'
		},
		{
			q: 'Can I cancel or get a refund?',
			a: 'Cancel anytime. You keep access until the end of your paid period. Passes end automatically. First paid purchase. Contact support within 7 days of your first payment. You may qualify for a refund if both apply: You used 10 or fewer paid AI answers. You had no extended transcription or Standard Autopilot sessions.'
		}
	];

	const scrollToSection = (id: string) => {
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: 'smooth' });
		}
	};

	const toggleFaq = (index: number) => {
		openFaq = openFaq === index ? null : index;
	};

	const openModal = (type: string) => {
		showModal = type;
	};

	const closeModal = () => {
		showModal = null;
	};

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

		// Smooth scroll for all anchor links
		document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
			anchor.addEventListener('click', (e) => {
				e.preventDefault();
				const targetId = anchor.getAttribute('href')?.slice(1);
				if (targetId) {
					scrollToSection(targetId);
				}
			});
		});
	});
</script>

<svelte:head>
	<title>AI Interview Assistant for Live Interviews | CTRLpotato</title>
	<meta name="description" content="Real-time AI interview assistant for live interviews and coding tests. Capture audio, screenshots, or text and get structured answers. 10 free uses." />
	<link rel="canonical" href="https://www.ctrlpotato.com/" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="AI Interview Assistant for Live Interviews | CTRLpotato" />
	<meta property="og:description" content="Real-time AI interview assistant for live interviews and coding tests. Get structured answers from audio, screenshots, or selected text." />
	<meta property="og:url" content="https://www.ctrlpotato.com/" />
	<meta property="og:image" content="https://www.ctrlpotato.com/images/og.svg" />
	<meta property="og:image:alt" content="CTRLpotato - real-time AI interview assistant" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="AI Interview Assistant for Live Interviews | CTRLpotato" />
	<meta name="twitter:description" content="Real-time AI interview assistant for live interviews and coding tests. Get structured answers from audio, screenshots, or selected text." />
	<meta name="twitter:image" content="https://www.ctrlpotato.com/images/og.svg" />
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

	/* Navigation */
	.primary-nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px 40px;
		background: #fff;
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.brand-link {
		display: flex;
		align-items: center;
		gap: 8px;
		text-decoration: none;
		color: #161616;
		font-weight: 700;
		font-size: 18px;
	}

	.brand {
		letter-spacing: -0.02em;
	}

	.nav-links {
		display: flex;
		gap: 24px;
	}

	.nav-link {
		text-decoration: none;
		color: #565656;
		font-size: 14px;
		font-weight: 500;
		transition: color 0.2s;
	}

	.nav-link:hover {
		color: #161616;
	}

	/* Hero */
	.hero {
		padding: 80px 40px;
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
	}

	.hero-category {
		display: inline-block;
		font-size: 12px;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #70601f;
		margin-bottom: 12px;
	}

	h1 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		margin: 0 0 16px 0;
		letter-spacing: -0.02em;
	}

	.headline-1 {
		color: #141414;
	}

	.headline-2 {
		color: #141414;
	}

	.highlight {
		background: #ffcf21;
		color: #161616;
		padding: 0 4px;
		border-radius: 4px;
	}

	.nowrap {
		white-space: nowrap;
	}

	.subheader {
		font-size: 17px;
		line-height: 1.6;
		color: #565656;
		margin: 0 0 32px 0;
	}

	.cta-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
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

	.btn-text {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	.btn-arrow {
		font-size: 1.2rem;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		background: rgba(255, 255, 255, 0.1);
		padding: 6px 10px;
		border-radius: 8px;
		font-size: 0.85rem;
		margin-left: 8px;
	}

	.chip-tooltip {
		display: none;
	}

	.chip:hover .chip-tooltip {
		display: inline;
	}

	.proof-strip {
		display: flex;
		align-items: center;
		gap: 16px;
		justify-content: center;
		flex-wrap: wrap;
		margin-top: 24px;
		font-size: 14px;
		color: #565656;
	}

	.proof-item {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.proof-divider {
		color: #c9c9c9;
	}

	.proof-emoji {
		width: 24px;
		height: 24px;
		border-radius: 6px;
	}

	/* Demo section */
	.app-showcase-section {
		padding: 80px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
	}

	.app-showcase-backdrop {
		display: flex;
		justify-content: center;
		margin-bottom: 40px;
	}

	.app-demo-video {
		max-width: 100%;
		height: auto;
		border-radius: 20px;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
	}

	.demo-value-props {
		max-width: 900px;
		margin: 0 auto;
	}

	.value-props-title {
		font-size: 24px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 24px 0;
		text-align: center;
	}

	.value-props-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 24px;
	}

	.value-prop {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}

	.value-prop-icon {
		font-size: 24px;
		flex-shrink: 0;
	}

	.value-prop-content strong {
		display: block;
		font-size: 15px;
		color: #141414;
		margin-bottom: 6px;
	}

	.value-prop-content p {
		margin: 0;
		font-size: 14px;
		color: #565656;
		line-height: 1.5;
	}

	.emoji-icon {
		width: 28px;
		height: 28px;
	}

	/* Workflow */
	.workflow-section {
		padding: 80px 40px;
		background: #fff;
	}

	.workflow-section h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 8px 0;
	}

	.workflow-section p {
		text-align: center;
		color: #565656;
		font-size: 15px;
		margin: 0 0 60px 0;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.workflow-grid {
		display: flex;
		flex-direction: column;
		gap: 60px;
		max-width: 1100px;
		margin: 0 auto;
	}

	.workflow-step {
		display: flex;
		align-items: center;
		gap: 40px;
		cursor: pointer;
		transition: opacity 0.2s;
	}

	.workflow-step:hover {
		opacity: 0.9;
	}

	.workflow-step:nth-child(even) {
		flex-direction: row-reverse;
	}

	.workflow-visual {
		flex: 1;
	}

	.workflow-visual img {
		width: 100%;
		height: auto;
		border-radius: 20px;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
	}

	.workflow-description {
		flex: 1;
	}

	.workflow-description h3 {
		font-size: 20px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 10px 0;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.workflow-description p {
		color: #565656;
		font-size: 15px;
		line-height: 1.6;
		margin: 0 0 10px 0;
	}

	.workflow-detail {
		font-size: 13px;
		color: #777;
		margin: 0;
		font-style: italic;
	}

	/* Interactive features */
	.interactive-features {
		padding: 80px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
	}

	.interactive-features h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 8px 0;
	}

	.interactive-features p {
		text-align: center;
		color: #565656;
		font-size: 15px;
		margin: 0 0 50px 0;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.feature-tabs {
		max-width: 900px;
		margin: 0 auto;
	}

	.feature-tabs ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.feature-tab {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 20px;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 12px;
		cursor: pointer;
		transition: all 0.2s;
		text-align: left;
		width: 100%;
	}

	.feature-tab:hover {
		border-color: #141414;
		transform: translateY(-1px);
	}

	.feature-tab.active {
		border-color: #141414;
		background: #fafafa;
	}

	.feature-tab-title {
		font-size: 16px;
		font-weight: 700;
		color: #141414;
		margin: 0;
	}

	.feature-tab-desc {
		font-size: 14px;
		color: #565656;
		margin: 4px 0 0 0;
		line-height: 1.5;
	}

	.feature-content {
		margin-top: 30px;
	}

	.feature-media {
		width: 100%;
		border-radius: 12px;
	}

	/* RTAI link section */
	.rtai-link-section {
		margin: 80px 0;
		padding: 60px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
		border-radius: 20px;
	}

	.rtai-link-container {
		display: flex;
		align-items: center;
		gap: 60px;
		max-width: 1000px;
		margin: 0 auto;
		flex-wrap: wrap;
	}

	.rtai-content {
		flex: 1;
		min-width: 300px;
	}

	.rtai-content h2 {
		font-size: 2.2rem;
		font-weight: 700;
		color: #141414;
		margin: 0 0 16px 0;
	}

	.rtai-content p {
		font-size: 1.1rem;
		line-height: 1.6;
		color: #666;
		margin: 0 0 28px 0;
	}

	.rtai-link-button {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 14px 28px;
		background: #141414;
		color: #fff;
		border-radius: 12px;
		text-decoration: none;
		font-weight: 600;
		font-size: 1rem;
		transition: all 0.2s ease;
		cursor: pointer;
	}

	.rtai-link-button:hover {
		transform: translateY(-2px);
	}

	.rtai-visual {
		flex: 0 0 300px;
		position: relative;
		height: 200px;
	}

	.visual-badge {
		position: absolute;
		background: white;
		border: 2px solid #141414;
		border-radius: 16px;
		padding: 16px;
		display: flex;
		align-items: center;
		gap: 12px;
		box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.1);
		transition: all 0.3s ease;
	}

	.visual-badge:hover {
		transform: translate(-2px, -2px);
		box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.15);
	}

	.visual-badge .badge-icon {
		font-size: 24px;
	}

	.visual-badge .badge-text {
		font-size: 13px;
		font-weight: 600;
		line-height: 1.3;
		color: #141414;
	}

	.visual-badge:first-child {
		top: 0;
		left: 0;
		z-index: 3;
	}

	.visual-badge.secondary {
		top: 50px;
		left: 120px;
		z-index: 2;
		background: #ffde59;
	}

	.visual-badge.tertiary {
		bottom: 1px;
		left: 60px;
		z-index: 1;
	}

	/* Proof section */
	.proof-section {
		padding: 80px 40px;
		background: #fff;
	}

	.proof-section h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 8px 0;
	}

	.proof-section p {
		text-align: center;
		color: #565656;
		font-size: 15px;
		margin: 0 0 50px 0;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.proof-bento-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 16px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.proof-card {
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 12px;
		overflow: hidden;
		background: #fff;
	}

	.proof-image-wrapper {
		position: relative;
	}

	.proof-image {
		width: 100%;
		height: auto;
		display: block;
	}

	.proof-platform-overlay {
		position: absolute;
		bottom: 12px;
		left: 12px;
		display: flex;
		align-items: center;
		gap: 6px;
		background: rgba(0, 0, 0, 0.7);
		color: #fff;
		padding: 6px 10px;
		border-radius: 6px;
		font-size: 12px;
	}

	.platform-badge {
		font-size: 14px;
	}

	.platform-logo {
		width: 16px;
		height: 16px;
	}

	/* Pricing section */
	#pricing {
		padding: 80px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
	}

	#pricing h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 8px 0;
	}

	#pricing p {
		text-align: center;
		color: #565656;
		font-size: 15px;
		margin: 0 0 50px 0;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.pricing-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 24px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.pricing-card {
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 16px;
		padding: 32px 24px;
		display: flex;
		flex-direction: column;
		transition: transform 0.2s, box-shadow 0.2s;
	}

	.pricing-card.featured {
		border-color: #ffcf21;
		box-shadow: 0 4px 20px rgba(255, 207, 33, 0.15);
	}

	.pricing-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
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

	.pricing-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
		margin-bottom: 32px;
		padding: 12px;
		background: #fafafa;
		border-radius: 12px;
		border: 1px solid rgba(0, 0, 0, 0.08);
	}

	.pricing-toggle label {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14px;
		font-weight: 600;
		color: #565656;
		cursor: pointer;
	}

	.pricing-toggle input[type="radio"] {
		display: none;
	}

	.pricing-toggle .toggle-pill {
		display: flex;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.12);
		border-radius: 8px;
		padding: 4px;
	}

	.pricing-toggle .toggle-option {
		padding: 8px 16px;
		font-size: 13px;
		font-weight: 600;
		color: #999;
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.pricing-toggle .toggle-option.active {
		background: #141414;
		color: #fff;
	}

	/* Modal */
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 1000;
		z-index: 1000;
	}

	.modal {
		background: #fff;
		border-radius: 20px;
		padding: 32px;
		max-width: 500px;
		width: 90%;
		max-height: 90vh;
		overflow-y: auto;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
		animation: slideUp 0.3s ease;
	}

	@keyframes slideUp {
		from { opacity: 0; transform: translateY(20px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.modal h2 {
		font-size: 20px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 12px 0;
	}

	.modal p {
		color: #565656;
		font-size: 14px;
		line-height: 1.6;
		margin: 0 0 20px 0;
	}

	.modal-close {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 10px 20px;
		background: #141414;
		color: #fff;
		border: none;
		border-radius: 8px;
		font-size: 14px;
		font-weight: 600;
		cursor: pointer;
		width: 100%;
		justify-content: center;
	}

	.modal-close:hover {
		opacity: 0.9;
	}

	/* Footnotes */
	.footnotes {
		margin-top: 40px;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
		font-size: 12px;
		color: #777;
		line-height: 1.6;
	}

	.footnotes div {
		margin-bottom: 12px;
	}

	/* Review library */
	.review-library {
		padding: 80px 40px;
		background: #fff;
		border-top: 1px solid rgba(0, 0, 0, 0.1);
	}

	.review-library-heading {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
		align-items: end;
		gap: 44px;
		margin-bottom: 30px;
		max-width: 1000px;
		margin-left: auto;
		margin-right: auto;
	}

	.review-library-kicker {
		display: block;
		margin-bottom: 12px;
		color: #70601f;
		font-size: 12px;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.review-library h2 {
		margin: 0;
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
	}

	.review-library-intro p {
		margin: 0 0 14px 0;
		color: #565656;
		font-size: 15px;
		line-height: 1.65;
	}

	.review-library-intro a {
		color: #111;
		font-size: 14px;
		font-weight: 800;
		text-decoration: underline;
		text-decoration-color: #ffcf21;
		text-decoration-thickness: 2px;
		text-underline-offset: 4px;
	}

	.review-library-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 12px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.review-library-card {
		display: flex;
		flex-direction: column;
		min-height: 220px;
		padding: 20px;
		border: 1.5px solid #181818;
		border-radius: 15px;
		background: #fff;
		color: #161616;
		text-decoration: none;
		transition: transform 0.18s ease, box-shadow 0.18s ease;
	}

	.review-library-card:hover {
		transform: translateY(-3px);
		box-shadow: 4px 5px 0 #181818;
	}

	.review-card-label {
		color: #777;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		margin-bottom: 10px;
	}

	.review-library-card h3 {
		margin: 10px 0 9px 0;
		font-size: 20px;
		line-height: 1.15;
	}

	.review-library-card p {
		margin: 0 0 18px 0;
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

	/* FAQ section */
	.faq-section {
		padding: 80px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
	}

	.faq-section h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 50px 0;
	}

	.faq-grid {
		max-width: 800px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.qa-item {
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 12px;
		overflow: hidden;
		background: #fff;
	}

	.qa-question {
		width: 100%;
		padding: 20px 24px;
		background: none;
		border: none;
		text-align: left;
		cursor: pointer;
		font-size: 16px;
		font-weight: 600;
		color: #141414;
		display: flex;
		justify-content: space-between;
		align-items: center;
		transition: background 0.2s;
	}

	.qa-question:hover {
		background: #fafafa;
	}

	.toggle {
		font-size: 20px;
		color: #777;
		transition: transform 0.2s ease;
	}

	.toggle.open {
		transform: rotate(45deg);
	}

	.qa-answer {
		padding: 0 24px 20px 24px;
		display: none;
		border-top: 1px solid rgba(0, 0, 0, 0.06);
	}

	.qa-answer.open {
		display: block;
		animation: fadeIn 0.3s ease;
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(-10px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.qa-answer p {
		margin: 0 0 12px 0;
		color: #565656;
		font-size: 14px;
		line-height: 1.6;
	}

	.qa-answer a {
		color: #4a6988;
		text-decoration: underline;
	}

	/* Final CTA */
	.final-cta {
		padding: 80px 40px;
		text-align: center;
		background: #fff;
	}

	.final-cta h2 {
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		margin: 0 0 16px 0;
	}

	.final-cta p {
		font-size: 17px;
		color: #565656;
		margin: 0 0 32px 0;
	}

	.cta-button.pulse {
		background: #ffcf21;
		color: #161616;
	}

	/* Partner callout */
	.partner-callout {
		padding: 60px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
	}

	.partner-callout-inner {
		max-width: 900px;
		margin: 0 auto;
		background: #fff;
		border-radius: 16px;
		padding: 40px;
		display: flex;
		gap: 40px;
		align-items: center;
		border: 1px solid rgba(0, 0, 0, 0.08);
	}

	.partner-callout-copy {
		flex: 1;
	}

	.partner-kicker {
		display: block;
		margin-bottom: 8px;
		color: #70601f;
		font-size: 12px;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.partner-callout-inner h2 {
		font-size: 24px;
		margin: 0 0 12px 0;
		color: #141414;
	}

	.partner-audience {
		margin: 0 0 12px 0;
		color: #565656;
		font-size: 15px;
	}

	.partner-benefits {
		margin: 0 0 20px 0;
		color: #565656;
		font-size: 15px;
	}

	.partner-benefits strong {
		color: #141414;
	}

	.partner-callout-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 14px 28px;
		background: #141414;
		color: #fff;
		border-radius: 12px;
		text-decoration: none;
		font-weight: 600;
		font-size: 1rem;
		transition: all 0.2s ease;
	}

	.partner-callout-link:hover {
		transform: translateY(-2px);
	}

	/* Footer */
	.marketing-footer {
		padding: 60px 40px 40px 40px;
		background: #fff;
		border-top: 1px solid rgba(0, 0, 0, 0.08);
	}

	.footer-shell {
		max-width: 1200px;
		margin: 0 auto;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 1fr;
		gap: 40px;
		margin-bottom: 40px;
	}

	.footer-brand a {
		display: flex;
		align-items: center;
		gap: 8px;
		text-decoration: none;
		color: #161616;
		font-weight: 700;
		font-size: 18px;
		margin-bottom: 16px;
		display: block;
	}

	.footer-brand p {
		color: #565656;
		font-size: 14px;
		line-height: 1.6;
		margin: 0;
	}

	.footer-grid h2 {
		font-size: 14px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: #141414;
		margin: 0 0 16px 0;
	}

	.footer-grid ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.footer-grid li {
		margin-bottom: 10px;
	}

	.footer-grid a {
		color: #565656;
		text-decoration: none;
		font-size: 14px;
		transition: color 0.2s;
	}

	.footer-grid a:hover {
		color: #141414;
	}

	.footer-bottom {
		border-top: 1px solid rgba(0, 0, 0, 0.08);
		padding-top: 24px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 16px;
	}

	.footer-identity {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		color: #565656;
	}

	.footer-identity a {
		color: #4a6988;
		text-decoration: none;
	}

	.legal-links {
		display: flex;
		gap: 20px;
		font-size: 13px;
	}

	.legal-links a {
		color: #565656;
		text-decoration: none;
	}

	.legal-links a:hover {
		color: #141414;
	}

	/* Responsive */
	@media (max-width: 768px) {
		.primary-nav {
			padding: 16px 20px;
			flex-wrap: wrap;
			gap: 12px;
		}

		.nav-links {
			gap: 16px;
			flex-wrap: wrap;
		}

		.nav-link {
			font-size: 13px;
		}

		.hero {
			padding: 60px 20px;
		}

		.app-showcase-section {
			padding: 60px 20px;
		}

		.workflow-section {
			padding: 60px 20px;
		}

		.interactive-features {
			padding: 60px 20px;
		}

		.rtai-link-section {
			padding: 40px 20px;
		}

		.rtai-link-container {
			flex-direction: column;
			text-align: center;
			gap: 40px;
		}

		.rtai-content {
			text-align: center;
		}

		.rtai-content h2 {
			font-size: 1.8rem;
		}

		.rtai-visual {
			flex: none;
			width: 100%;
			max-width: 300px;
			margin: 0 auto;
		}

		.proof-section {
			padding: 60px 20px;
		}

		#pricing {
			padding: 60px 20px;
		}

		.review-library {
			padding: 60px 20px;
		}

		.review-library-heading {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.review-library-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		@media (max-width: 680px) {
			.review-library-grid {
				grid-template-columns: 1fr;
			}
		}

		.faq-section {
			padding: 60px 20px;
		}

		.final-cta {
			padding: 60px 20px;
		}

		.partner-callout {
			padding: 40px 20px;
		}

		.partner-callout-inner {
			flex-direction: column;
			text-align: center;
			gap: 24px;
		}

		.marketing-footer {
			padding: 40px 20px;
		}

		.footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 30px;
		}

		.footer-bottom {
			flex-direction: column;
			text-align: center;
		}
	}
</style>

<header class="primary-nav" aria-label="Primary">
	<a href="/" class="brand-link" aria-label="CTRLpotato Home">
		<span class="brand">CTRLpotato</span>
	</a>
	<div class="nav-links">
		<a href="#how-it-works" class="nav-link">How it works</a>
		<a href="/answer-generator" class="nav-link">Answer generator</a>
		<a href="/reviews" class="nav-link">Reviews</a>
		<a href="#pricing" class="nav-link">Pricing</a>
		<a href="/mirror" class="nav-link">Mobile Mirror</a>
		<a href="/autopilot" class="nav-link">Autopilot</a>
	</div>
</header>

<section id="hero" class="hero">
	<span class="hero-category">Real-Time AI Interview Assistant</span>
	<h1>
		<span class="headline-1">The fastest way from</span>
		<span class="headline-2"><span class="nowrap">&quot;uhh...&quot;</span> to <span class="nowrap"><span class="highlight">you&#39;re hired</span></span></span>
	</h1>
	<p class="subheader">
		Get structured answers from audio, screenshots, or selected text during live interviews,
		coding screens, and online assessments.
	</p>
	<div class="cta-container">
		<button class="cta-button" onclick={() => scrollToSection('pricing')}>
			<span class="btn-text">Ace Your Next Interview<span class="chip">🎁 Free trial with Google</span></span>
			<span class="btn-arrow">→</span>
		</button>
		<div class="proof-strip">
			<span class="proof-item">8,000+ interview wins</span>
			<span class="proof-divider">·</span>
			<span class="proof-item">✓ Zoom, HackerRank, LeetCode + more</span>
			<span class="proof-divider">·</span>
			<span class="proof-item">Fully undetectable</span>
		</div>
	</div>
</section>

<section class="app-showcase-section">
	<div class="app-showcase-backdrop">
		<img class="app-demo-video" src="/video/app-demo-poster.svg" alt="CTRLpotato app demo showing real-time interview assistance" />
	</div>
	<div class="demo-value-props">
		<h3 class="value-props-title">Real-time help, <span class="highlight">just for you.</span></h3>
		<div class="value-props-grid">
			<div class="value-prop">
				<div class="value-prop-icon">🧠</div>
				<div class="value-prop-content">
					<strong>Capture questions with a single key</strong>
					<p>Record audio, highlight text, or snap precise screenshots.</p>
				</div>
			</div>
			<div class="value-prop">
				<div class="value-prop-icon">⚡</div>
				<div class="value-prop-content">
					<strong>Hit a key, get the answer</strong>
					<p>First a hint. Then the full story.</p>
				</div>
			</div>
			<div class="value-prop">
				<div class="value-prop-icon">📱</div>
				<div class="value-prop-content">
					<strong>Want a second-screen view?</strong>
					<p>Answers mirror to your phone. Stays on your side of the screen.</p>
				</div>
			</div>
		</div>
	</div>
</section>

<section id="how-it-works" class="workflow-section">
	<h2>See CTRLpotato's real-time AI interview assistant in action!</h2>
	<p>
		Deep dive into how CTRLpotato works — from online assessments to live coding rounds.
	</p>
	<div class="workflow-grid">
		<div class="workflow-step" onclick={() => openModal('assessment')}>
			<div class="workflow-visual">
				<img class="workflow-video" src="/video/assessment-poster.svg" alt="Online assessment workflow" />
			</div>
			<div class="workflow-description">
				<h3>📸 Ace Online Assessments</h3>
				<p>Screenshot the problem — full screen or just the part you need. Hit one key, get a detailed solution instantly.</p>
				<p class="workflow-detail">Works with LeetCode, HackerRank, CodeSignal, TestGorilla, and more.</p>
			</div>
		</div>
		<div class="workflow-step" onclick={() => openModal('mirror')}>
			<div class="workflow-description">
				<h3>📱 Go Stealth with Mobile Mirror</h3>
				<p>Hide the desktop app completely and control everything from your phone. Answers appear in real time — nothing shows on your shared screen.</p>
				<p class="workflow-detail">Scan a QR code to connect. Trigger screenshots, ask AI, and read answers — all from your phone.</p>
			</div>
			<div class="workflow-visual">
				<img class="workflow-video" src="/video/mirroring-poster.svg" alt="Mobile mirror feature" />
			</div>
		</div>
		<div class="workflow-step" onclick={() => openModal('customize')}>
			<div class="workflow-visual">
				<img class="workflow-video" src="/video/customize-poster.svg" alt="AI customization" />
			</div>
			<div class="workflow-description">
				<h3>Customize Your AI</h3>
				<p>Upload your resume, job description, or prep notes. Add custom instructions to steer how the AI answers — or replace the built-in prompt entirely.</p>
				<p class="workflow-detail">Better context in, better answers out. Tailored to your role, your stack, your style.</p>
			</div>
		</div>
	</div>
</section>

<section class="interactive-features">
	<h2>Built Ahead. Still Ahead.</h2>
	<p>CTRLpotato leads this category by building the features others are still trying to figure out.</p>
	<div class="feature-tabs">
		<ul>
			{#each features as feature, i}
				<li>
					<button class="feature-tab {activeFeature === i ? 'active' : ''}" onclick={() => { activeFeature = i; }}>
						<div>
							<h3 class="feature-tab-title">{feature.title}</h3>
							<p class="feature-tab-desc">{feature.desc}</p>
						</div>
					</button>
				</li>
			{/each}
		</ul>
	</div>
	<div class="feature-content">
		<img class="feature-media" src={features[activeFeature].media} alt={features[activeFeature].mediaLabel} />
	</div>
</section>

<section class="rtai-link-section">
	<div class="rtai-link-container">
		<div class="rtai-content">
			<h2>Curious how it works?</h2>
			<p>Deep dive into how CTRLpotato's real-time AI interview assistant works — from online assessments to live coding rounds.</p>
			<button class="rtai-link-button" onclick={() => scrollToSection('how-it-works')}>
				Explore Features<span class="link-arrow">→</span>
			</button>
		</div>
		<div class="rtai-visual" aria-hidden="true">
			<div class="visual-badge" aria-hidden="true">
				<span class="badge-icon">⚡</span>
				<span class="badge-text">2-second<br/>answers</span>
			</div>
			<div class="visual-badge secondary" aria-hidden="true">
				<span class="badge-icon">📱</span>
				<span class="badge-text">Phone<br/>mirroring</span>
			</div>
			<div class="visual-badge tertiary" aria-hidden="true">
				<span class="badge-icon">🥔</span>
				<span class="badge-text">Stays<br/>discreet</span>
			</div>
		</div>
	</div>
</section>

<section class="proof-section">
	<h2>Proof — not promises</h2>
	<p>200+ thank-you messages in the last 90 days. Here are a few.</p>
	<div class="proof-bento-grid">
		<div class="proof-card">
			<div class="proof-image-wrapper">
				<img src="/feedback/x-mirror.svg" alt="Redacted X message" class="proof-image" loading="lazy" />
				<div class="proof-platform-overlay"><span class="platform-badge">𝕏</span></div>
			</div>
		</div>
		<div class="proof-card">
			<div class="proof-image-wrapper">
				<img src="/feedback/reddit-3.svg" alt="Redacted Reddit message" class="proof-image" loading="lazy" />
				<div class="proof-platform-overlay"><img src="/feedback/reddit-logo.svg" alt="Reddit" class="platform-logo" /></div>
			</div>
		</div>
		<div class="proof-card">
			<div class="proof-image-wrapper">
				<img src="/feedback/reddit-4.svg" alt="Redacted Reddit message" class="proof-image" loading="lazy" />
				<div class="proof-platform-overlay"><img src="/feedback/reddit-logo.svg" alt="Reddit" class="platform-logo" /></div>
			</div>
		</div>
	</div>
</section>

<section id="pricing">
	<h2>Pricing</h2>
	<p>Start free. Pay when the interview gets real. Choose a subscription for your job search or a one-time pass for interview week.</p>
	<div class="pricing-toggle">
		<label class="pricing-toggle-label">
			<input type="radio" name="plan-type" value="lite" checked onchange={() => pricingPlan = 'lite'} />
			<div class="toggle-pill">
				<div class="toggle-option {pricingPlan === 'lite' ? 'active' : ''}">Lite</div>
				<div class="toggle-option {pricingPlan === 'pro' ? 'active' : ''}">Pro</div>
			</div>
		</label>
	</div>
	<div class="pricing-grid">
		{#if pricingPlan === 'lite'}
			<div class="pricing-card">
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
		{:else}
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
			<div class="pricing-card featured">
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
		{/if}
	</div>
	<div class="pricing-card">
		<h3 class="plan-name">7-day passes</h3>
		<div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 24px;">
			<div style="flex: 1; min-width: 200px; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 20px;">
				<h4 style="margin: 0 0 8px 0; font-size: 16px;">Sprint Pass</h4>
				<p style="margin: 0 0 12px 0; font-size: 13px; color: #565656;">One week of Pro — Hands-free interview help for one week.</p>
				<p style="margin: 0 0 16px 0; font-size: 18px; font-weight: 800; color: #141414;">$39 once</p>
				<ul class="plan-features" style="font-size: 12px;">
					<li>7 days of access. No renewal.</li>
					<li>Pro features, including Autopilot and Mobile Mirror</li>
					<li>1 hour of Advanced Autopilot</li>
					<li>180 premium Ask AI credits for the week</li>
				</ul>
				<button class="plan-cta" style="width: 100%;">Get Sprint Pass — $39 →</button>
			</div>
			<div style="flex: 1; min-width: 200px; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 20px;">
				<h4 style="margin: 0 0 8px 0; font-size: 16px;">MAX Pass</h4>
				<p style="margin: 0 0 12px 0; font-size: 13px; color: #565656;">One week of MAX — AI assistance that understands more than just the conversation.</p>
				<p style="margin: 0 0 16px 0; font-size: 18px; font-weight: 800; color: #141414;">$79 once</p>
				<ul class="plan-features" style="font-size: 12px;">
					<li>7 days of access. No renewal.</li>
					<li>Advanced Autopilot sees and understands your screen in real time</li>
					<li>Premium speech recognition in 32 languages</li>
					<li>2 hours of Advanced Autopilot for the week</li>
					<li>180 premium Ask AI credits for the week</li>
				</ul>
				<button class="plan-cta" style="width: 100%;">Get MAX Pass — $79 →</button>
			</div>
		</div>
		<p style="font-size: 13px; color: #565656; margin: 0 0 16px 0;">Passes do not renew.</p>
		<a href="/reviews" class="plan-cta secondary" style="display: inline-block;">See full feature comparison →</a>
	</div>
	<div class="footnotes">
		<div><strong>Refunds</strong> — Request a refund within 7 days. See eligibility.</div>
		<div><strong>Advanced time</strong> — Time counts while listening, even during silence.</div>
		<div><strong>Billing</strong> — Cancel subscriptions anytime. Passes end after 7 days.</div>
		<div><strong>Questions?</strong> <a href="mailto:hello@ctrlpotato.com">hello@ctrlpotato.com</a></div>
	</div>
</section>

<section class="review-library">
	<div class="review-library-heading">
		<div>
			<span class="review-library-kicker">Hands-on product research</span>
			<h2>AI interview assistant reviews with the evidence attached</h2>
		</div>
		<div class="review-library-intro">
			<p>We install competing desktop apps, rerun the same scenarios, and document what worked and what failed with screenshots and videos.</p>
			<button class="review-library-intro a" onclick={() => scrollToSection('review-library')}>
				Browse all reviews and methodology →
			</button>
		</div>
	</div>
	<div class="review-library-grid" id="review-library">
		<a href="/reviews/cluely" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Cluely</h3>
			<p>Coding, answer shape, focus, cursor, and shortcut tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/interview-coder" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Interview Coder</h3>
			<p>Screen-share, audio, coding, shortcut, and pricing tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/lockedin-ai" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>LockedIn AI</h3>
			<p>Audio, focus, hotkey, process, and live-answer tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/ultracode" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>ULTRACODE AI</h3>
			<p>macOS and Windows claim, architecture, and workflow audit.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/parakeet-ai" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Parakeet AI</h3>
			<p>Repeated accuracy, context, stealth, desktop-control, and live workflow tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
		<a href="/reviews/final-round-ai" class="review-library-card">
			<span class="review-card-label">Review &amp; alternative</span>
			<h3>Final Round AI</h3>
			<p>Live Copilot, Scan Code context, focus, Task Manager, answer-shape, and pricing tests.</p>
			<span class="review-card-link">Read the test →</span>
		</a>
	</div>
</section>

<section class="faq-section">
	<h2>Questions you're too afraid to ask</h2>
	<div class="faq-grid">
		{#each faqs as faq, i}
			<div class="qa-item">
				<button class="qa-question" onclick={() => toggleFaq(i)}>
					<h3>{faq.q}</h3>
					<span class="toggle {openFaq === i ? 'open' : ''}">{openFaq === i ? '−' : '+'}</span>
				</button>
				<div class="qa-answer {openFaq === i ? 'open' : ''}">
					<p>{faq.a}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<section class="final-cta">
	<h2>Stop bombing interviews you should be acing</h2>
	<p>Join the candidates already winning interviews with CTRLpotato.</p>
	<button class="cta-button pulse" onclick={() => scrollToSection('pricing')}>
		<span class="btn-text">🥔 Download CTRLpotato Now</span>
		<span class="btn-arrow">→</span>
	</button>
</section>

<section class="partner-callout">
	<div class="partner-callout-inner">
		<div class="partner-callout-copy">
			<span class="partner-kicker">For creators and communities</span>
			<h2>Help people prepare for interviews?</h2>
			<p class="partner-audience">Run a YouTube channel, newsletter, coaching business, or community focused on technical interviews?</p>
			<p class="partner-benefits">Approved partners receive custom referral links and <strong>30% lifetime commission.</strong> Audience-specific offers are available for selected partnerships.</p>
		</div>
		<a href="/partners" class="partner-callout-link">Explore Partner Program<span aria-hidden="true"> →</span></a>
	</div>
</section>

<footer class="marketing-footer">
	<div class="footer-shell">
		<div class="footer-grid">
			<div class="footer-brand">
				<a href="/" class="brand-link" aria-label="CTRLpotato home">
					<span class="brand">CTRLpotato</span>
				</a>
				<p>Real-time AI interview assistant for live interviews, coding screens, and online assessments.</p>
			</div>
			<div>
				<h2>Product</h2>
				<ul>
					<li><a href="#how-it-works" class="nav-link">How it works</a></li>
					<li><a href="#pricing" class="nav-link">Pricing</a></li>
					<li><a href="/answer-generator" class="nav-link">Answer generator</a></li>
				</ul>
			</div>
			<div>
				<h2>Research</h2>
				<ul>
					<li><a href="/reviews">Reviews</a></li>
					<li><a href="/reviews/methodology">Methodology</a></li>
					<li><a href="/hackerrank-assistant">HackerRank guide</a></li>
				</ul>
			</div>
			<div>
				<h2>Company</h2>
				<ul>
					<li><a href="/whats-new">What's new</a></li>
					<li><a href="/partners">Partners</a></li>
					<li><a href="mailto:hello@ctrlpotato.com">Contact</a></li>
				</ul>
			</div>
		</div>
		<div class="footer-bottom">
			<div class="footer-identity">
				<span>© 2026 CTRLpotato</span>
				<span>·</span>
				<span>Made with 🥔 by <a href="https://x.com/genkne" target="_blank" rel="noreferrer">@genkne</a></span>
			</div>
			<nav class="legal-links" aria-label="Legal">
				<a href="/terms">Terms</a>
				<a href="/privacy">Privacy</a>
			</nav>
		</div>
	</div>
</footer>

{#if showModal}
	<div class="modal-overlay" onclick={closeModal}>
		<div class="modal" onclick={(e) => e.stopPropagation()}>
			{#if showModal === 'assessment'}
				<h2>Ace Online Assessments</h2>
				<p>Screenshot any coding problem or assessment question — full screen or just the part you need. Hit one key and CTRLpotato generates a detailed solution instantly. Works seamlessly with LeetCode, HackerRank, CodeSignal, TestGorilla, and all major assessment platforms.</p>
				<p style="margin-top: 16px;"><strong>How it works:</strong></p>
				<ol style="margin: 0; padding-left: 20px; color: #565656; font-size: 14px;">
					<li>Highlight or screenshot the problem on your screen</li>
					<li>Hit your custom hotkey to send it to CTRLpotato</li>
					<li>Get a detailed solution with step-by-step explanation</li>
					<li>Copy and paste your answer with confidence</li>
				</ol>
			{:else if showModal === 'mirror'}
				<h2>Mobile Mirror</h2>
				<p>Use your phone as a private second screen during interviews. CTRLpotato runs on your desktop while answers appear on your phone — nothing shows on your shared screen.</p>
				<p style="margin-top: 16px;"><strong>How it works:</strong></p>
				<ol style="margin: 0; padding-left: 20px; color: #565656; font-size: 14px;">
					<li>Scan the QR code from the desktop app with your phone</li>
					<li>A live viewer opens in your mobile browser — no app installation needed</li>
					<li>Set your phone to stay awake and lean it against your laptop</li>
					<li>View answers on your phone, control the app remotely, or use keyboard shortcuts</li>
				</ol>
			{:else if showModal === 'customize'}
				<h2>Customize Your AI</h2>
				<p>Tailor CTRLpotato to your specific interview needs. Upload your resume, job description, or prep notes to give the AI context about your background and target role.</p>
				<p style="margin-top: 16px;"><strong>Customization options:</strong></p>
				<ol style="margin: 0; padding-left: 20px; color: #565656; font-size: 14px;">
					<li>Upload your resume — the AI tailors answers to your experience</li>
					<li>Add your job description for role-specific responses</li>
					<li>Add custom instructions to steer how the AI answers</li>
					<li>Replace built-in prompts entirely with your own</li>
					<li>Save multiple contexts for different interview types</li>
				</ol>
			{/if}
			<button class="modal-close" onclick={closeModal}>Got it</button>
		</div>
	</div>
{/if}