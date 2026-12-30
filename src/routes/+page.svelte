<script lang="ts">
	import { onMount } from 'svelte';

	let activeFeature = 0;
	let openFaq: number | null = null;
	let showModal: string | null = null;
	let pricingPlan: 'lite' | 'pro' = 'lite';

	const features = [
		{
			title: '1. Switch Between Top-Tier AI Models',
			desc: 'Switch between Claude Opus 5.5, Sonnet 4.6, GPT-5.6 Sol, GPT-4.1, Gemini 3.1 Pro, Gemini 3.8 Flash, GPT OSS 120b and more. Pick the model that\'s best suited for speed, reasoning, or creativity, right from the app.',
			media: '/video/ai-engine.mp4',
			mediaLabel: 'Video for 1. Switch Between Top-Tier AI Models'
		},
		{
			title: '2. Invisible in Task Manager & Activity Monitor',
			desc: 'CTRLpotato runs completely hidden — no tray icon, no process name, no trace in Task Manager or Activity Monitor. Your interview assistance stays completely invisible to anyone watching your screen.',
			media: '/video/stealth.mp4',
			mediaLabel: 'Video for 2. Invisible in Task Manager & Activity Monitor'
		},
		{
			title: '3. Never Steals Focus',
			desc: 'CTRLpotato never interrupts your workflow. It runs silently in the background and only appears when you summon it with a keyboard shortcut — never stealing focus from your interview window.',
			media: '/video/focus.mp4',
			mediaLabel: 'Video for 3. Never Steals Focus'
		},
		{
			title: '4. Advanced Keyboard Shortcuts',
			desc: 'Trigger screenshots, ask AI, read answers, and toggle mirror mode — all without taking your hands off the keyboard. Fully customizable hotkeys for every workflow.',
			media: '/video/shortcuts.mp4',
			mediaLabel: 'Video for 4. Advanced Keyboard Shortcuts'
		},
		{
			title: '5. Code Answers in Your Language',
			desc: 'Get coding answers in your preferred programming language. CTRLpotato supports Python, JavaScript, Java, C++, Go, Rust, and 20+ more languages with syntax-aware formatting.',
			media: '/video/code.mp4',
			mediaLabel: 'Video for 5. Code Answers in Your Language'
		}
	];

	const faqs = [
		{
			q: 'What is an AI interview assistant?',
			a: 'An AI interview assistant helps candidates understand and respond to questions during live interviews. CTRLpotato captures context from audio, selected text, and screenshots, then provides hints or structured answers in its desktop app. This category is also sometimes described as an AI interview helper or interview copilot.'
		},
		{
			q: 'Can interviewers detect CTRLpotato?',
			a: 'CTRLpotato keeps a compact, distraction-free window during calls and won\'t interfere with your screen share. If you prefer, you can view answers on your phone as a second screen.'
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
			q: 'What happens when my Sprint Pass expires?',
			a: 'It does not renew. After 7 days, your account automatically drops back to Free unless you start a subscription. You keep your account and can buy another pass after expiry, or switch to Pro if interviews keep coming.'
		},
		{
			q: 'Can I cancel or get a refund? (Refunds &amp; Cancellation)',
			a: 'You can cancel anytime — your access stays active until the end of your billing period. If it\'s your first paid purchase and you contact us within 7 days, we may offer a refund if the account has used 10 or fewer paid AI responses and has not used extended transcription or Live Coach sessions. If usage is higher, we can\'t offer a refund — but you can cancel to stop future renewals. Renewals and partial periods are not refundable, except where required by law.'
		},
		{
			q: 'How does CTRLpotato compare with Cluely, Interview Coder, LockedIn AI, ULTRACODE, Parakeet AI, and Final Round AI?',
			a: 'See our detailed comparison: <a href="/compare/cluely" class="comparison-link">CTRLpotato vs Cluely</a> or <a href="/compare/interview-coder" class="comparison-link">CTRLpotato vs Interview Coder</a>, or <a href="/compare/lockedin-ai" class="comparison-link">CTRLpotato vs LockedIn AI</a>, or <a href="/compare/ultracode" class="comparison-link">CTRLpotato vs ULTRACODE</a>, or <a href="/compare/parakeet-ai" class="comparison-link">CTRLpotato vs Parakeet AI</a>, or <a href="/compare/final-round-ai" class="comparison-link">CTRLpotato vs Final Round AI</a>. Or browse the <a href="/compare" class="comparison-link">complete review library and methodology</a>.'
		},
		{
			q: 'Still have questions?',
			a: 'Feel free to reach out: <a href="/cdn-cgi/l/email-protection#cda5a8a1a1a28daeb9bfa1bda2b9acb9a2e3aea2a0"><span class="__cf_email__" data-cfemail="4e262b2222210e2d3a3c223e213a2f3a21602d2123">[email&#160;protected]</span></a>'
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
	<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="AI Interview Assistant for Live Interviews | CTRLpotato" />
	<meta property="og:description" content="Real-time AI interview assistant for live interviews and coding tests. Capture audio, screenshots, or text and get structured answers. 10 free uses." />
	<meta property="og:url" content="https://www.ctrlpotato.com/" />
	<meta property="og:image" content="https://www.ctrlpotato.com/images/og.jpg" />
	<meta property="og:image:alt" content="CTRLpotato - real-time AI interview assistant" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="AI Interview Assistant for Live Interviews | CTRLpotato" />
	<meta name="twitter:description" content="Real-time AI interview assistant for live interviews and coding tests. Get structured answers from audio, screenshots, or selected text." />
	<meta name="twitter:image" content="https://www.ctrlpotato.com/images/og.jpg" />
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
	<meta name="theme-color" content="#fafafa" />
	<link rel="preload" href="/fonts/Satoshi-Variable-western.woff2" as="font" type="font/woff2" crossorigin />
	<link rel="preload" href="/fonts/Inter-Variable-latin.woff2" as="font" type="font/woff2" crossorigin />
	<link rel="preload" href="/video/app-demo-trimmed-poster.webp" as="image" type="image/webp" fetchpriority="high" />
	<link rel="icon" type="image/x-icon" href="/favicon.ico" />
	<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="apple-touch-icon-precomposed" sizes="180x180" href="/apple-touch-icon-precomposed.png" />

	<!-- Font loading script -->
	<script>
		(function () {
			var root = document.documentElement;
			var revealed = false;
			var timeout;
			var reveal = function () {
				if (revealed) return;
				revealed = true;
				if (timeout) window.clearTimeout(timeout);
				root.classList.remove("ctrlpotato-fonts-loading");
			};

			root.classList.add("ctrlpotato-fonts-loading");
			timeout = window.setTimeout(reveal, 3000);

			if (!document.fonts || typeof document.fonts.load !== "function") {
				reveal();
				return;
			}

			document.fonts
				.load('800 1em "Satoshi Variable"')
				.then(reveal, reveal);
		})();
	</script>

	<!-- Auth callback handling -->
	<script>
		(function () {
			try {
				var path = window.location.pathname || "";
				var search = window.location.search || "";
				var hash = window.location.hash || "";
				if (
					path === "/auth/callback" &&
					hash &&
					(hash.indexOf("access_token=") !== -1 ||
						hash.indexOf("refresh_token=") !== -1)
				) {
					var key = "__ctrlpotato_auth_callback_hash_v1";
					sessionStorage.setItem(
						key,
						JSON.stringify({ hash: hash.slice(1), ts: Date.now() }),
					);
					var cleanUrl = window.location.pathname + window.location.search;
					window.history.replaceState({}, "", cleanUrl);
				}

				if (path === "/success" && /[?&]session_id=/.test(search)) {
					var successKey = "__ctrlpotato_success_checkout_params_v1";
					sessionStorage.setItem(
						successKey,
						JSON.stringify({ search: search.slice(1), ts: Date.now() }),
					);
					var params = new URLSearchParams(search);
					params.delete("session_id");
					var cleanSearch = params.toString();
					var successCleanUrl =
						window.location.pathname + (cleanSearch ? "?" + cleanSearch : "");
					window.history.replaceState({}, "", successCleanUrl);
				}
			} catch (_) {}
		})();
	</script>

	<!-- Sensitive input page detection & Stripe -->
	<script>
		window.__ctrlpotatoIsSensitiveInputPage = function () {
			return (
				(window.location.pathname || "") ===
				"/tools/tell-me-about-yourself-generator"
			);
		};

		window.__ctrlpotatoAfterInitialLoad = function (callback) {
			var called = false;
			var run = function () {
				if (called) return;
				called = true;
				if ("requestIdleCallback" in window) {
					window.requestIdleCallback(callback, { timeout: 1500 });
					return;
				}
				window.setTimeout(callback, 0);
			};

			if (document.readyState === "complete") {
				run();
				return;
			}

			window.addEventListener("load", run, { once: true });
		};

		window.__ctrlpotatoAfterInitialLoad(function () {
			if (window.__ctrlpotatoIsSensitiveInputPage()) {
				return;
			}
			if (document.querySelector('script[src*="js.stripe.com/clover"]')) {
				return;
			}
			var script = document.createElement("script");
			script.async = true;
			script.src = "https://js.stripe.com/clover/stripe.js";
			document.head.appendChild(script);
		});
	</script>

	<!-- Microsoft Ads UET tag -->
	<script>
		(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				if (window.__ctrlpotatoIsSensitiveInputPage()) {
					return;
				}

				var path = window.location.pathname || "";
				var search = window.location.search || "";
				if (path === "/dashboard" && /[?&]portal_ref=/.test(search)) {
					return;
				}

				(function (w, d, t, u, o) {
					w[u] = w[u] || [];
					o.ts = new Date().getTime();
					window.__ctrlpotatoAfterInitialLoad(function () {
						var n = d.createElement(t);
						n.src =
							"https://bat.bing.net/bat.js?ti=" +
							o.ti +
							("uetq" != u ? "&q=" + u : "");
						n.async = 1;
						n.onload = n.onreadystatechange = function () {
							var s = this.readyState;
							(s && "loaded" !== s && "complete" !== s) ||
								((o.q = w[u]),
								(w[u] = new UET(o)),
								w[u].push("pageLoad"),
								(n.onload = n.onreadystatechange = null));
						};
						var i = d.getElementsByTagName(t)[0];
						i.parentNode.insertBefore(n, i);
					});
				})(window, document, "script", "uetq", {
					ti: "343252504",
					enableAutoSpaTracking: true,
				});
			} catch (_) {}
		})();
	</script>

	<!-- UET conversion functions -->
	<script>
		function uet_report_conversion() {
			window.uetq = window.uetq || [];
			window.uetq.push("event", "signup_completed", {});
		}

		function uet_report_purchase_conversion(eventData) {
			window.uetq = window.uetq || [];
			window.uetq.push("event", "purchase", eventData || {});
		}
	</script>

	<!-- Umami analytics -->
	<script>
		window.__ctrlpotatoUmamiQueue = window.__ctrlpotatoUmamiQueue || [];
		window.__ctrlpotatoUmamiTrack = function () {
			var args = Array.prototype.slice.call(arguments);
			if (window.umami && typeof window.umami.track === "function") {
				try {
					return window.umami.track.apply(window.umami, args);
				} catch (_) {}
			}
			window.__ctrlpotatoUmamiQueue.push({ method: "track", args: args });
		};
		window.__ctrlpotatoUmamiIdentify = function () {
			var args = Array.prototype.slice.call(arguments);
			if (window.umami && typeof window.umami.identify === "function") {
				try {
					return window.umami.identify.apply(window.umami, args);
				} catch (_) {}
			}
			window.__ctrlpotatoUmamiQueue.push({ method: "identify", args: args });
		};
		window.__ctrlpotatoFlushUmamiQueue = function () {
			if (!window.umami) return;
			var queue = window.__ctrlpotatoUmamiQueue.splice(0);
			queue.forEach(function (entry) {
				var method = window.umami && window.umami[entry.method];
				if (typeof method === "function") {
					try {
						method.apply(window.umami, entry.args);
						return;
					} catch (_) {}
				}
				window.__ctrlpotatoUmamiQueue.push(entry);
			});
		};

		window.__ctrlpotatoAfterInitialLoad(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				var existingScript = document.querySelector(
					'script[data-website-id="56f42d5c-a541-4450-a742-dfe85ad9ee74"]',
				);
				if (existingScript) {
					if (window.umami) {
						window.__ctrlpotatoFlushUmamiQueue();
					} else {
						existingScript.addEventListener(
							"load",
							window.__ctrlpotatoFlushUmamiQueue,
							{ once: true },
						);
					}
					return;
				}
				var script = document.createElement("script");
				script.defer = true;
				script.src = "https://cloud.umami.is/script.js";
				script.setAttribute(
					"data-website-id",
					"56f42d5c-a541-4450-a742-dfe85ad9ee74",
				);
				script.setAttribute("data-exclude-hash", "true");
				script.addEventListener("load", window.__ctrlpotatoFlushUmamiQueue, {
					once: true,
				});
				document.head.appendChild(script);
			} catch (_) {}
		});
	</script>

	<!-- TikTok Pixel base code -->
	<script>
		(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				if (window.__ctrlpotatoIsSensitiveInputPage()) {
					return;
				}
				if (window.ttq) {
					return;
				}
				!(function (w, d, t) {
					w.TiktokAnalyticsObject = t;
					var ttq = (w[t] = w[t] || []);
					ttq.methods = [
						"page",
						"track",
						"identify",
						"instances",
						"debug",
						"on",
						"off",
						"once",
						"ready",
						"alias",
						"group",
						"enableCookie",
						"disableCookie",
						"holdConsent",
						"revokeConsent",
						"grantConsent",
					];
					ttq.setAndDefer = function (target, method) {
						target[method] = function () {
							target.push(
								[method].concat(Array.prototype.slice.call(arguments, 0)),
							);
						};
					};
					for (var i = 0; i < ttq.methods.length; i++) {
						ttq.setAndDefer(ttq, ttq.methods[i]);
					}
					ttq.instance = function (id) {
						var instance = ttq._i[id] || [];
						for (var n = 0; n < ttq.methods.length; n++) {
							ttq.setAndDefer(instance, ttq.methods[n]);
						}
						return instance;
					};
					ttq.load = function (id, options) {
						var src = "https://analytics.tiktok.com/i18n/pixel/events.js";
						ttq._i = ttq._i || {};
						ttq._i[id] = [];
						ttq._i[id]._u = src;
						ttq._t = ttq._t || {};
						ttq._t[id] = +new Date();
						ttq._o = ttq._o || {};
						ttq._o[id] = options || {};
						window.__ctrlpotatoAfterInitialLoad(function () {
							var script = d.createElement("script");
							script.type = "text/javascript";
							script.async = true;
							script.src = src + "?sdkid=" + id + "&lib=" + t;
							var firstScript = d.getElementsByTagName("script")[0];
							firstScript.parentNode.insertBefore(script, firstScript);
						});
					};

					ttq.load("D87G86BC77UA4I5TG060");
					ttq.page();
				})(window, document, "ttq");
			} catch (_) {}
		})();
	</script>

	<!-- Reddit Pixel base code -->
	<script>
		(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				if (window.__ctrlpotatoIsSensitiveInputPage()) {
					return;
				}
				if (window.__ctrlpotatoRedditPixelInitialized) {
					return;
				}
				window.__ctrlpotatoRedditPixelInitialized = true;

				!(function (w, d) {
					if (!w.rdt) {
						var p = (w.rdt = function () {
							p.sendEvent
								? p.sendEvent.apply(p, arguments)
								: p.callQueue.push(arguments);
						});
						p.callQueue = [];
						window.__ctrlpotatoAfterInitialLoad(function () {
							var t = d.createElement("script");
							t.src = "https://www.redditstatic.com/ads/pixel.js";
							t.async = true;
							var s = d.getElementsByTagName("script")[0];
							s.parentNode.insertBefore(t, s);
						});
					}
				})(window, document);

				window.rdt("init", "a2_j3m07xfe2d4p");
				window.rdt("track", "PageVisit");
			} catch (_) {}
		})();
	</script>

	<!-- Meta Pixel base code -->
	<script>
		(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				if (window.__ctrlpotatoIsSensitiveInputPage()) {
					return;
				}
				var pixelId = "26985410731110002".trim();
				if (!pixelId || window.__ctrlpotatoMetaPixelInitialized) {
					return;
				}
				window.__ctrlpotatoMetaPixelInitialized = true;
				!(function (f, b, e, v, n, t, s) {
					if (f.fbq) return;
					n = f.fbq = function () {
						n.callMethod
							? n.callMethod.apply(n, arguments)
							: n.queue.push(arguments);
					};
					if (!f._fbq) f._fbq = n;
					n.push = n;
					n.loaded = true;
					n.version = "2.0";
					n.queue = [];
					window.__ctrlpotatoAfterInitialLoad(function () {
						t = b.createElement(e);
						t.async = true;
						t.src = v;
						s = b.getElementsByTagName(e)[0];
						s.parentNode.insertBefore(t, s);
					});
				})(
					window,
					document,
					"script",
					"https://connect.facebook.net/en_US/fbevents.js",
				);
				window.fbq("init", pixelId);
				window.fbq("track", "PageView");
			} catch (_) {}
		})();
	</script>

	<!-- Twitter conversion tracking base code -->
	<script>
		(function () {
			try {
				var host = window.location.hostname;
				if (host !== "www.ctrlpotato.com" && host !== "ctrlpotato.com") {
					return;
				}
				if (window.__ctrlpotatoIsSensitiveInputPage()) {
					return;
				}
				!(function (e, t, n, s, u, a) {
					e.twq ||
						((s = e.twq =
							function () {
								s.exe ? s.exe.apply(s, arguments) : s.queue.push(arguments);
							}),
						(s.version = "1.1"),
						(s.queue = []),
						window.__ctrlpotatoAfterInitialLoad(function () {
							u = t.createElement(n);
							u.async = !0;
							u.src = "https://static.ads-twitter.com/uwt.js";
							a = t.getElementsByTagName(n)[0];
							a.parentNode.insertBefore(u, a);
						});
				})(window, document, "script");
				twq("config", "q3ne2");
			} catch (_) {}
		})();
	</script>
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

	/* Background shapes */
	.background-shapes-container {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 0;
		overflow: hidden;
	}

	.top-background-shape {
		position: absolute;
		top: -200px;
		left: 50%;
		transform: translateX(-50%);
		width: 1200px;
		height: 600px;
		background: radial-gradient(ellipse at center, rgba(255, 222, 89, 0.3) 0%, transparent 70%);
		border-radius: 50%;
		filter: blur(100px);
	}

	.blob-shape {
		position: absolute;
		border-radius: 50%;
		filter: blur(80px);
		opacity: 0.4;
	}

	.blob-shape-1 {
		width: 400px;
		height: 400px;
		background: #ffde59;
		top: 10%;
		left: 5%;
		animation: float 20s ease-in-out infinite;
	}

	.blob-shape-2 {
		width: 300px;
		height: 300px;
		background: #29ff29;
		bottom: 20%;
		right: 10%;
		animation: float 25s ease-in-out infinite reverse;
	}

	.blob-shape-3 {
		width: 250px;
		height: 250px;
		background: #4a6988;
		top: 40%;
		right: 5%;
		animation: float 30s ease-in-out infinite;
	}

	@keyframes float {
		0%, 100% {
			transform: translate(0, 0);
		}
		25% {
			transform: translate(30px, -20px);
		}
		50% {
			transform: translate(-20px, 30px);
		}
		75% {
			transform: translate(-30px, -30px);
		}
	}

	/* Navigation */
	.page-header {
		position: relative;
		z-index: 100;
		background: #fff;
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 40px;
	}

	.header-container {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px 0;
		height: 64px;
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

	.brand-container {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.logo {
		width: 28px;
		height: 33px;
		flex-shrink: 0;
	}

	.brand {
		letter-spacing: -0.02em;
	}

	.primary-nav {
		display: flex;
		align-items: center;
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
		position: relative;
		z-index: 10;
		padding: 100px 40px 80px 40px;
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
		font-family: "Satoshi Variable", "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		margin: 0 0 16px 0;
		letter-spacing: -0.02em;
		font-weight: 800;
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

	.highlight-style-block-behind {
		background: linear-gradient(180deg, rgba(255, 207, 33, 0.4) 0%, rgba(255, 207, 33, 0.4) 100%);
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		padding: 0 0.2em;
		border-radius: 0.15em;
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
		position: relative;
		overflow: visible;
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
		position: absolute;
		bottom: 100%;
		left: 50%;
		transform: translateX(-50%);
		background: #141414;
		color: #fff;
		padding: 8px 12px;
		border-radius: 6px;
		font-size: 12px;
		white-space: nowrap;
		z-index: 10;
		margin-bottom: 8px;
	}

	.chip:hover .chip-tooltip {
		display: block;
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
		width: 160px;
		height: 160px;
		border-radius: 6px;
	}

	.proof-emoji.small {
		width: 640px;
		height: 640px;
	}

	/* Demo section */
	.app-showcase-section {
		position: relative;
		z-index: 10;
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

	/* Works with strip */
	.works-with-strip {
		margin: 70px 0 20px 0;
		padding: 60px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
		border-radius: 20px;
	}

	.works-with-label {
		font-size: 14px;
		font-weight: 700;
		color: #565656;
		margin: 0 0 20px 0;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		text-align: center;
	}

	.logo-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 32px;
		justify-content: center;
	}

	.logo-row img {
		height: 32px;
		opacity: 0.6;
		transition: opacity 0.2s;
		filter: grayscale(100%);
	}

	.logo-row img:hover {
		opacity: 1;
		filter: grayscale(0%);
	}

	/* Workflow */
	.how-it-works-alternating {
		padding: 80px 40px;
		background: #fff;
	}

	.section-title {
		font-family: "Satoshi Variable", "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		text-align: center;
		margin: 0 0 8px 0;
		font-weight: 800;
	}

	.see-ctrlpotato-in-action {
		margin-bottom: 60px;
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

	.workflow-step.step-wide-video .workflow-visual {
		flex: 0 0 55%;
	}

	.workflow-step.step-wide-video .workflow-description {
		flex: 0 0 45%;
	}

	.workflow-visual {
		flex: 1;
	}

	.workflow-visual video {
		width: 100%;
		height: auto;
		border-radius: 20px;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
	}

	.workflow-visual.video-left video {
		border-radius: 20px 0 0 20px;
	}

	.workflow-visual.video-right video {
		border-radius: 0 20px 20px 0;
	}

	.workflow-visual.video-phone video {
		border-radius: 20px;
	}

	.workflow-description {
		flex: 1;
	}

	.workflow-description.desc-left {
		text-align: right;
	}

	.workflow-description.desc-right {
		text-align: left;
	}

	.workflow-description h3 {
		font-size: 20px;
		font-weight: 700;
		color: #141414;
		margin: 0 0 10px 0;
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.workflow-heading {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.workflow-heading-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 28px;
		height: 28px;
		background: #ffde59;
		border-radius: 8px;
		flex-shrink: 0;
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

	.interactive-features .section-title {
		margin-bottom: 8px;
	}

	.proof-subline {
		text-align: center;
		color: #565656;
		font-size: 15px;
		margin: 0 0 50px 0;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.interactive-features-container {
		max-width: 1000px;
		margin: 0 auto;
	}

	.feature-tabs {
		margin-bottom: 30px;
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
		border: none;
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

	.feature-media-wrapper {
		border-radius: 12px;
		overflow: hidden;
	}

	.feature-media {
		width: 100%;
		border-radius: 12px;
	}

	/* RTAI link section */
	.rtai-link-section {
		margin: 80px 0 20px 0;
		padding: 60px 40px;
		background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
		border-radius: 20px;
		position: relative;
		overflow: hidden;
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
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		cursor: pointer;
	}

	.rtai-link-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
	}

	.link-arrow {
		transition: transform 0.2s ease;
	}

	.rtai-link-button:hover .link-arrow {
		transform: translateX(3px);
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

	.proof-section .section-title {
		margin-bottom: 8px;
	}

	.proof-section .proof-subline {
		margin-bottom: 50px;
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

	.proof-card-wide {
		grid-column: span 2;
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

	#pricing .section-title {
		margin-bottom: 8px;
	}

	#pricing .proof-subline {
		margin-bottom: 50px;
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

	.pricing-toggle-label {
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

	.toggle-pill {
		display: flex;
		background: #fff;
		border: 1px solid rgba(0, 0, 0, 0.12);
		border-radius: 8px;
		padding: 4px;
	}

	.toggle-option {
		padding: 8px 16px;
		font-size: 13px;
		font-weight: 600;
		color: #999;
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.toggle-option.active {
		background: #141414;
		color: #fff;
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

	.pricing-footnotes {
		margin-top: 40px;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
		font-size: 12px;
		color: #777;
		line-height: 1.6;
	}

	.fn-item {
		margin-bottom: 12px;
		display: flex;
		gap: 8px;
	}

	.fn-key {
		font-weight: 700;
		color: #141414;
		flex-shrink: 0;
	}

	.fn-val {
		color: #777;
	}

	.fn-val a {
		color: #4a6988;
		text-decoration: underline;
	}

	.comparison-link {
		color: #4a6988;
		text-decoration: none;
		font-weight: 600;
		border-bottom: 1px solid rgba(74, 105, 136, 0.4);
		transition: all 0.2s ease;
	}

	.comparison-link:hover {
		color: #2d4a63;
		border-bottom-color: #2d4a63;
	}

	/* Review library */
	.review-library {
		padding: 80px 40px;
		background: #fff;
		border-top: 1px solid rgba(0, 0, 0, 0.12);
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
		font-family: "Satoshi Variable", "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
		font-weight: 800;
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

	.faq-section .section-title {
		margin-bottom: 50px;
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

	.qa-question h3 {
		margin: 0;
		font-size: 16px;
		font-weight: 600;
	}

	.toggle {
		font-size: 20px;
		color: #777;
		transition: transform 0.2s ease;
		flex-shrink: 0;
		margin-left: 16px;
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

	.qa-answer br {
		display: block;
		content: "";
		margin-top: 8px;
	}

	/* Final CTA */
	.final-cta {
		padding: 80px 40px;
		text-align: center;
		background: #fff;
	}

	.final-cta h2 {
		font-family: "Satoshi Variable", "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
		font-size: clamp(32px, 4vw, 46px);
		line-height: 1.08;
		margin: 0 0 16px 0;
		font-weight: 800;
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

	.footer-brand img {
		width: 24px;
		height: 28px;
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
	@media (max-width: 980px) {
		.review-library-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 768px) {
		.container {
			padding: 0 20px;
		}

		.header-container {
			padding: 16px 0;
		}

		.primary-nav {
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

		.how-it-works-alternating {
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
			padding: 24px;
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

	@media (max-width: 680px) {
		.review-library-grid {
			grid-template-columns: 1fr;
		}
	}
</style>

<div class="background-shapes-container" data-svelte-h="svelte-7u0zb">
	<div class="top-background-shape"></div>
	<div class="blob-shape blob-shape-1"></div>
	<div class="blob-shape blob-shape-2"></div>
	<div class="blob-shape blob-shape-3"></div>
</div>

<header class="page-header svelte-1q5xfhl">
	<div class="container header-container svelte-1q5xfhl">
		<a href="/" class="brand-link svelte-1q5xfhl" aria-label="CTRLpotato Home">
			<div class="brand-container svelte-1q5xfhl" data-svelte-h="svelte-1hllhi3">
				<img src="/images/logo.png" alt="CTRLpotato" class="logo svelte-1q5xfhl" width="28" height="33" fetchpriority="high" loading="eager">
				<span class="brand svelte-1q5xfhl">CTRLpotato</span>
			</div>
		</a>
		<nav class="primary-nav svelte-1q5xfhl" aria-label="Primary">
			<a href="/#how-it-works" class="nav-link svelte-1q5xfhl">How it works</a>
			<a href="/tools/tell-me-about-yourself-generator" data-sveltekit-reload class="nav-link svelte-1q5xfhl" data-svelte-h="svelte-q8d8t6">Answer generator</a>
			<a href="/compare" class="nav-link svelte-1q5xfhl">Reviews</a>
			<a href="/#pricing" class="nav-link svelte-1q5xfhl">Pricing</a>
		</nav>
	</div>
</header>

<div class="container">
	<main>
		<section id="hero" class="hero hero-centered">
			<span class="hero-category" data-svelte-h="svelte-ra7az3">Real-Time AI Interview Assistant</span>
			<h1 data-svelte-h="svelte-ra7az3">
				<span class="headline-1">The fastest way from</span>
				<span class="headline-2"><span class="nowrap">&quot;uhh...&quot;</span> to <span class="nowrap"><span class="highlight highlight-style-block-behind">you&#39;re&nbsp;hired</span></span></span>
			</h1>
			<p class="subheader" data-svelte-h="svelte-jwgau7">
				Get structured answers from audio, screenshots, or selected text during
				live interviews, coding screens, and online assessments.
			</p>
			<div class="cta-container">
				<button class="cta-button" style="position: relative; overflow: visible;" data-svelte-h="svelte-jysuth" onclick={() => scrollToSection('pricing')}>
					<span class="btn-text">Ace Your Next Interview</span> <span class="btn-arrow">→</span>
					<div class="chip">🎁 10 Free Uses
						<span class="chip-tooltip">First 10 uses are on us — no card required.</span>
					</div>
				</button>
				<div class="proof-strip" data-svelte-h="svelte-1186pmv">
					<span class="proof-item"><img src="/images/trophy.png" alt="" class="proof-emoji" width="160" height="160"> 8,000+ interview wins</span>
					<span class="proof-divider">·</span>
					<span class="proof-item">✓ Zoom, HackerRank, LeetCode + more</span>
					<span class="proof-divider">·</span>
					<span class="proof-item"><img src="/images/face.png" alt="" class="proof-emoji small" width="640" height="640"> Fully undetectable</span>
				</div>
			</div>
		</section>

		<section class="app-showcase-section">
			<div class="app-showcase-backdrop" data-svelte-h="svelte-1ffiasz">
				<video class="app-demo-video" loop muted playsinline preload="none" poster="/video/app-demo-trimmed-poster.webp" width="1802" height="1052" aria-label="CTRLpotato app demo showing real-time interview assistance">
					<source data-src="/video/app-demo-trimmed.webm" type="video/webm">
					<source data-src="/video/app-demo-trimmed.mp4" type="video/mp4">
				</video>
			</div>
			<div class="demo-value-props">
				<h3 class="value-props-title" data-svelte-h="svelte-mwgx4w">Real-time help, <span class="highlight highlight-style-block-behind">just for you.</span></h3>
				<div class="value-props-grid">
					<div class="value-prop" data-svelte-h="svelte-z7y2g8">
						<div class="value-prop-icon">🧠</div>
						<div class="value-prop-content">
							<strong>Capture questions with a single key</strong>
							<p>Record audio, highlight text, or snap precise screenshots.</p>
						</div>
					</div>
					<div class="value-prop" data-svelte-h="svelte-1ht5sij">
						<div class="value-prop-icon">⚡</div>
						<div class="value-prop-content">
							<strong>Hit a key, get the answer</strong>
							<p>First a hint. Then the full story.</p>
						</div>
					</div>
					<div class="value-prop" data-svelte-h="svelte-qcei1k">
						<div class="value-prop-icon"><img src="/images/face.png" alt="" class="emoji-icon"></div>
						<div class="value-prop-content">
							<strong>Stays on your side of the screen</strong>
							<p>Everything appears in your workspace, not in the shared view.</p>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section class="works-with-strip" aria-label="Compatible platforms">
			<h3 class="works-with-label">Works with</h3>
			<div class="logo-row" role="list">
				<img role="listitem" src="/images/logos/zoom.png" alt="Works with Zoom video calls" title="Zoom" width="700" height="204" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/meet.png" alt="Works with Google Meet interviews" title="Google Meet" width="700" height="555" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/teams.png" alt="Works with Microsoft Teams meetings" title="Microsoft Teams" width="700" height="651" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/slack.svg" alt="Works with Slack huddles" title="Slack" width="498" height="127" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/leetcode.png" alt="Works with LeetCode coding assessments" title="LeetCode" width="600" height="146" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/hackerrank.svg" alt="Works with HackerRank technical interviews" title="HackerRank" width="153" height="16" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/testgorilla.png" alt="Works with TestGorilla pre-employment tests" title="TestGorilla" width="700" height="180" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/codility.svg" alt="Works with Codility coding challenges" title="Codility" width="227" height="57" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/codesignal.svg" alt="Works with CodeSignal technical assessments" title="CodeSignal" width="148" height="24" loading="lazy" decoding="async">
				<img role="listitem" src="/images/logos/hirevue.svg" alt="Works with HireVue video interviews" title="HireVue" width="190" height="40" loading="lazy" decoding="async">
			</div>
		</section>

		<section id="how-it-works" class="how-it-works-alternating">
			<h2 class="section-title see-ctrlpotato-in-action">See CTRLpotato's real-time AI interview assistant
				<span class="highlight highlight-style-block-behind">in action!</span></h2>
			<div class="workflow-grid">
				<div class="workflow-step step-1 step-wide-video">
					<div class="workflow-visual video-left">
						<video class="video-element" src="/video/assessment.mp4" loop muted playsinline preload="none" width="1600" height="1076" aria-label="Video demonstrating online assessment workflow with screenshot capture and AI answer"></video>
					</div>
					<div class="workflow-description desc-right">
						<h3>📸 Ace Online Assessments</h3>
						<p>Screenshot the problem — full screen or just the part you need. Hit one key, get a detailed solution instantly.</p>
						<p class="workflow-detail">Works with LeetCode, HackerRank, CodeSignal, TestGorilla, and more.</p>
					</div>
				</div>
				<div class="workflow-step step-2">
					<div class="workflow-description desc-left">
						<h3>📱 Go Stealth with Mobile Mirror</h3>
						<p>Hide the desktop app completely and control everything from your phone. Answers appear in real time — nothing shows on your shared screen.</p>
						<p class="workflow-detail">Scan a QR code to connect. Trigger screenshots, ask AI, and read answers — all from your phone.</p>
					</div>
					<div class="workflow-visual video-right video-phone">
						<video class="video-element" src="/video/mirroring-n.mp4" loop muted playsinline preload="none" width="1920" height="1920" aria-label="Video demonstrating mobile mirror feature for stealth operation"></video>
					</div>
				</div>
				<div class="workflow-step step-3">
					<div class="workflow-visual video-left">
						<video class="video-element" src="/video/customize.mp4" loop muted playsinline preload="none" width="1600" height="1700" aria-label="Video demonstrating AI customization with resume and custom prompts"></video>
					</div>
					<div class="workflow-description desc-right">
						<h3 class="workflow-heading"><span class="workflow-heading-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkle-icon lucide-sparkle"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path></svg></span> <span>Customize Your AI</span></h3>
						<p>Upload your resume, job description, or prep notes. Add custom instructions to steer how the AI answers — or replace the built-in prompt entirely.</p>
						<p class="workflow-detail">Better context in, better answers out. Tailored to your role, your stack, your style.</p>
					</div>
				</div>
			</div>
		</section>

		<section id="interactive-features" class="interactive-features">
			<h2 class="section-title" data-svelte-h="svelte-1rj2z4u">Built Ahead. <span class="highlight highlight-style-block-behind extra-features">Still Ahead.</span></h2>
			<p class="proof-subline" data-svelte-h="svelte-klessr">CTRLpotato leads this category by building the features others are still trying to figure out.</p>
			<div class="interactive-features-container">
				<div class="feature-tabs">
					<ul>
						<li><button class="feature-tab active"><h3 class="feature-tab-title"><!-- HTML_TAG_START -->1. Switch Between Top-Tier AI Models<!-- HTML_TAG_END --></h3> <p class="feature-tab-desc">Switch between Claude Opus 5.5, Sonnet 4.6, GPT-5.6 Sol, GPT-4.1, Gemini 3.1 Pro, Gemini 3.8 Flash, GPT OSS 120b and more. Pick the model that's best suited for speed, reasoning, or creativity, right from the app. </p></button> </li>
						<li><button class="feature-tab "><h3 class="feature-tab-title"><!-- HTML_TAG_START -->2. Invisible in Task Manager & Activity Monitor<!-- HTML_TAG_END --></h3> </button> </li>
						<li><button class="feature-tab "><h3 class="feature-tab-title"><!-- HTML_TAG_START -->3. Never Steals Focus<!-- HTML_TAG_END --></h3> </button> </li>
						<li><button class="feature-tab "><h3 class="feature-tab-title"><!-- HTML_TAG_START -->4. Advanced Keyboard Shortcuts<!-- HTML_TAG_END --></h3> </button> </li>
						<li><button class="feature-tab "><h3 class="feature-tab-title"><!-- HTML_TAG_START -->5. Code Answers in Your Language<!-- HTML_TAG_END --></h3> </button> </li>
					</ul>
				</div>
				<div class="feature-content">
					<div class="feature-media-wrapper" data-feature-id="ai-engine">
						<video class="feature-media video-element" src="/video/ai-engine.mp4" controls loop muted playsinline preload="none" aria-label="Video for 1. Switch Between Top-Tier AI Models"></video>
					</div>
				</div>
			</div>
		</section>

		<section class="rtai-link-section" data-svelte-h="svelte-1txae6z">
			<div class="rtai-link-container">
				<div class="rtai-content">
					<h2>Curious how it works?</h2>
					<p>Deep dive into how CTRLpotato&#39;s real-time AI interview assistant works — from online assessments to live coding rounds.</p>
					<a href="#how-it-works" class="rtai-link-button">Explore Features
						<span class="sr-only">– Real‑Time AI Interview Assistant</span> <span class="link-arrow">→</span></a>
				</div>
				<div class="rtai-visual" aria-hidden="true">
					<div class="visual-badge" aria-hidden="true"><span class="badge-icon" aria-hidden="true">⚡</span> <span class="badge-text" aria-hidden="true">2-second<br>answers</span></div>
					<div class="visual-badge secondary" aria-hidden="true"><span class="badge-icon" aria-hidden="true">📱</span> <span class="badge-text" aria-hidden="true">Phone<br>mirroring</span></div>
					<div class="visual-badge tertiary" aria-hidden="true"><span class="badge-icon" aria-hidden="true"><img src="/images/face.png" alt="" class="emoji-icon"></span> <span class="badge-text" aria-hidden="true">Stays<br>discreet</span></div>
				</div>
			</div>
		</section>

		<section id="proof" class="proof-section">
			<h2 class="section-title" data-svelte-h="svelte-1jowp9t"><span class="highlight highlight-style-block-behind">Proof</span> — not promises</h2>
			<p class="proof-subline" data-svelte-h="svelte-a78t96">200+ thank-you messages in the last 90 days. Here are a few.</p>
			<div class="proof-bento-grid">
				<div class="proof-card proof-card-wide">
					<div class="proof-image-wrapper">
						<img src="/feedback/x-mirror.webp" alt="Redacted x message" width="685" height="260" loading="lazy" decoding="async" class="proof-image">
						<div class="proof-platform-overlay"><span class="platform-badge" data-svelte-h="svelte-1rasylq">𝕏</span></div>
					</div>
				</div>
				<div class="proof-card proof-card-regular">
					<div class="proof-image-wrapper">
						<img src="/feedback/reddit-3.webp" alt="Redacted reddit message" width="528" height="208" loading="lazy" decoding="async" class="proof-image">
						<div class="proof-platform-overlay"><img src="/feedback/reddit-logo.png" alt="Reddit" class="platform-logo"></div>
					</div>
				</div>
				<div class="proof-card proof-card-regular">
					<div class="proof-image-wrapper">
						<img src="/feedback/reddit-4.webp" alt="Redacted reddit message" width="486" height="164" loading="lazy" decoding="async" class="proof-image">
						<div class="proof-platform-overlay"><img src="/feedback/reddit-logo.png" alt="Reddit" class="platform-logo"></div>
					</div>
				</div>
			</div>
		</section>

		<section id="pricing">
			<h2 class="section-title" data-svelte-h="svelte-1jowp9t"><span class="highlight highlight-style-block-behind">Pricing</span></h2>
			<p class="proof-subline" data-svelte-h="svelte-a78t96">Start free. Pay when the interview gets real. Choose a subscription for your job search or a one-time pass for interview week.</p>
			<div class="pricing-toggle" data-svelte-h="svelte-1txae6z">
				<label class="pricing-toggle-label">
					<input type="radio" name="plan-type" value="monthly" checked>
					<div class="toggle-pill">
						<div class="toggle-option active">Monthly</div>
						<div class="toggle-option">Quarterly</div>
					</div>
				</label>
			</div>
			<div class="pricing-grid">
				<div class="pricing-card">
					<h3 class="plan-name">Free</h3>
					<p class="plan-description">Try CTRLpotato for free — 10 Ask AI answers and 20 minutes of listening. No credit card needed.</p>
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
					<p class="plan-price">$29 <span class="plan-billing">/mo Billed monthly. Cancel anytime.</span></p>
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
			<div class="pricing-footnotes">
				<div class="fn-item"><span class="fn-key">Refunds</span> <span class="fn-val">First paid purchase, light usage only. <a href="/terms#refunds">Details</a></span></div>
				<div class="fn-item"><span class="fn-key">Cancel</span> <span class="fn-val">Subscriptions cancel anytime from the dashboard.</span></div>
				<div class="fn-item"><span class="fn-key">Sprint Pass</span> <span class="fn-val">One-time 7-day access. No renewal.</span></div>
				<div class="fn-item"><span class="fn-key">Questions?</span> <span class="fn-val"><a href="/cdn-cgi/l/email-protection#a3cbc6cfcfcce3c0d7d1cfd3ccd7c2d7cc8dc0ccce"><span class="__cf_email__" data-cfemail="bfd7dad3d3d0ffdccbcdd3cfd0cbdecbd091dcd0d2">[email&#160;protected]</span></a></span></div>
			</div>
		</section>

		<section class="review-library" aria-labelledby="review-library-title">
			<div class="review-library-heading">
				<div data-svelte-h="svelte-1ftnegu">
					<span class="review-library-kicker">Hands-on product research</span>
					<h2 id="review-library-title">AI interview assistant reviews with the evidence attached</h2>
				</div>
				<div class="review-library-intro">
					<p data-svelte-h="svelte-d5ewv1">We install competing desktop apps, rerun the same scenarios, and
						document what worked and what failed with screenshots and videos.</p>
					<a href="/compare" data-svelte-h="svelte-t88i8h">Browse all reviews and methodology →</a>
				</div>
			</div>
			<div class="review-library-grid">
				<a class="review-library-card" href="/compare/cluely"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>Cluely</h3> <p>Coding, answer shape, focus, cursor, and shortcut tests.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
				<a class="review-library-card" href="/compare/interview-coder"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>Interview Coder</h3> <p>Screen-share, audio, coding, shortcut, and pricing tests.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
				<a class="review-library-card" href="/compare/lockedin-ai"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>LockedIn AI</h3> <p>Audio, focus, hotkey, process, and live-answer tests.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
				<a class="review-library-card" href="/compare/ultracode"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>ULTRACODE AI</h3> <p>macOS and Windows claim, architecture, and workflow audit.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
				<a class="review-library-card" href="/compare/parakeet-ai"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>Parakeet AI</h3> <p>Repeated accuracy, context, stealth, desktop-control, and live workflow tests.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
				<a class="review-library-card" href="/compare/final-round-ai"><span class="review-card-label" data-svelte-h="svelte-rhuuny">Review &amp; alternative</span> <h3>Final Round AI</h3> <p>Live Copilot, Scan Code context, focus, Task Manager, answer-shape, and pricing tests.</p> <span class="review-card-link" data-svelte-h="svelte-6zqas6">Read the test →</span> </a>
			</div>
		</section>

		<section class="faq-section">
			<h2 class="section-title" data-svelte-h="svelte-1rj2z4u">Questions you're too afraid to ask</h2>
			<div class="faq-grid">
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q1"><h3 data-svelte-h="svelte-fs1tld">What is an AI interview assistant?</h3> <span class="toggle">+</span></button>
					<div id="answer-q1" class="qa-answer" data-svelte-h="svelte-1o2zn3m"><p>An AI interview assistant helps candidates understand and respond to questions during live interviews. CTRLpotato captures context from audio, selected text, and screenshots, then provides hints or structured answers in its desktop app. This category is also sometimes described as an AI interview helper or interview copilot.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q2"><h3 data-svelte-h="svelte-159r8m5">Can interviewers detect CTRLpotato?</h3> <span class="toggle">+</span></button>
					<div id="answer-q2" class="qa-answer" data-svelte-h="svelte-1o2zn3m"><p>CTRLpotato keeps a compact, distraction-free window during calls and won&#39;t interfere with your screen share. If you prefer, you can view answers on your phone as a second screen.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q3"><h3 data-svelte-h="svelte-iwn919">How does the mobile mirroring work?</h3> <span class="toggle">+</span></button>
					<div id="answer-q3" class="qa-answer" data-svelte-h="svelte-k3crit"><p>When you prefer using your phone as a second screen:
						<br>
						1. Scan the QR code from the desktop app using your phone.
						<br>
						2. A live viewer opens in your mobile browser.
						<br>
						3. Set your phone to stay awake and lean it somewhere visible — like
						<br>
						against your laptop.
						<br>
						4. CTRLpotato keeps running on your desktop — you can view answers on
						<br>
						your phone, control the app remotely, or use keyboard shortcuts as usual.
						Answers update live on your phone.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q4"><h3 data-svelte-h="svelte-za8j5o">Is it ethical to use during interviews?</h3> <span class="toggle">+</span></button>
					<div id="answer-q4" class="qa-answer" data-svelte-h="svelte-1q8nz3g"><p>Many candidates use AI tools. CTRLpotato is designed to help you
						stay organized and communicate more clearly, but you should only use
						it in interviews where external tools are allowed.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q5"><h3 data-svelte-h="svelte-za8j5o">How does CTRLpotato handle multi-part questions or context?</h3> <span class="toggle">+</span></button>
					<div id="answer-q5" class="qa-answer" data-svelte-h="svelte-1x1ow7r"><p>CTRLpotato uses a context buffer — like a digital clipboard. Add
						audio, screenshots, and text snippets. Then, send it all at once
						with a single key to get a complete answer that considers
						everything.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q6"><h3 data-svelte-h="svelte-iwn919">Will AI answers sound like me?</h3> <span class="toggle">+</span></button>
					<div id="answer-q6" class="qa-answer" data-svelte-h="svelte-uuu1cn"><p>Yes! CTRLpotato provides hints and full answers structured for you
						to adapt naturally. Uploading your resume lets the AI tailor
						responses to your specific experience and tone, making them sound
						authentic.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q7"><h3 data-svelte-h="svelte-5bni2f">What platforms does it work on?</h3> <span class="toggle">+</span></button>
					<div id="answer-q7" class="qa-answer" data-svelte-h="svelte-ezx7vw"><p>CTRLpotato runs on both macOS and Windows.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q8"><h3 data-svelte-h="svelte-1llopel">What happens when my Sprint Pass expires?</h3> <span class="toggle">+</span></button>
					<div id="answer-q8" class="qa-answer" data-svelte-h="svelte-hnbl76"><p>It does not renew. After 7 days, your account automatically drops
						back to Free unless you start a subscription.</p> <p>You keep your account and can buy another pass after expiry, or
						switch to Pro if interviews keep coming.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q8"><h3 data-svelte-h="svelte-11qrbxt">Can I cancel or get a refund? (Refunds &amp; Cancellation)</h3> <span class="toggle">+</span></button>
					<div id="answer-q8" class="qa-answer" data-svelte-h="svelte-1421oaw"><p>You can cancel anytime — your access stays active until the end of
						your billing period.</p> <p>If it's your first paid purchase and you contact us within 7 days,
						we may offer a refund if the account has used 10 or fewer paid AI
						responses and has not used extended transcription or Live Coach
						sessions. If usage is higher, we can't offer a refund — but you can
						cancel to stop future renewals.</p> <p>Renewals and partial periods are not refundable, except where
						required by law.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q-compare"><h3 data-svelte-h="svelte-1ema31n">How does CTRLpotato compare with Cluely, Interview Coder, LockedIn
						AI, ULTRACODE, Parakeet AI, and Final Round AI?</h3> <span class="toggle">+</span></button>
					<div id="answer-q-compare" class="qa-answer" data-svelte-h="svelte-rccexv"><p>See our detailed comparison:
						<a href="/compare/cluely" class="comparison-link">CTRLpotato vs Cluely</a>
						or
						<a href="/compare/interview-coder" class="comparison-link">CTRLpotato vs Interview Coder</a>, or
						<a href="/compare/lockedin-ai" class="comparison-link">CTRLpotato vs LockedIn AI</a>, or
						<a href="/compare/ultracode" class="comparison-link">CTRLpotato vs ULTRACODE</a>, or
						<a href="/compare/parakeet-ai" class="comparison-link">CTRLpotato vs Parakeet AI</a>, or
						<a href="/compare/final-round-ai" class="comparison-link">CTRLpotato vs Final Round AI</a>. Or browse the
						<a href="/compare" class="comparison-link">complete review library and methodology</a>.</p></div>
				</div>
				<div class="qa-item">
					<button class="qa-question" aria-expanded="false" aria-controls="answer-q9"><h3 data-svelte-h="svelte-1rz9aeo">Still have questions?</h3> <span class="toggle">+</span></button>
					<div id="answer-q9" class="qa-answer" data-svelte-h="svelte-log9t0"><p>Feel free to reach out: <a href="/cdn-cgi/l/email-protection#cda5a8a1a1a28daeb9bfa1bda2b9acb9a2e3aea2a0"><span class="__cf_email__" data-cfemail="4e262b2222210e2d3a3c223e213a2f3a21602d2123">[email&#160;protected]</span></a></p></div>
				</div>
			</div>
		</section>

		<section class="final-cta">
			<h2 data-svelte-h="svelte-1x0wukf">Stop bombing interviews you should be acing</h2>
			<p data-svelte-h="svelte-1p61hs3">Join the candidates already winning interviews with CTRLpotato.</p>
			<button class="cta-button pulse" data-svelte-h="svelte-1jewma3"><span class="btn-text">🥔 Download CTRLpotato Now</span> <span class="btn-arrow">→</span></button>
		</section>

		<aside class="partner-callout svelte-17g89m5" aria-labelledby="partner-callout-homepage">
			<div class="partner-callout-inner svelte-17g89m5">
				<div class="partner-callout-copy svelte-17g89m5">
					<p class="partner-kicker svelte-17g89m5" data-svelte-h="svelte-3nkg8t">For creators and communities</p>
					<h2 id="partner-callout-homepage" class="svelte-17g89m5">Help people prepare for interviews?</h2>
					<p class="partner-audience svelte-17g89m5" data-svelte-h="svelte-1wtqw3">Run a YouTube channel, newsletter, coaching business, or community
						focused on technical interviews?</p>
					<p class="partner-benefits svelte-17g89m5" data-svelte-h="svelte-152k9w0">Approved partners receive custom referral links and <strong class="svelte-17g89m5">30% lifetime commission.</strong> Audience-specific offers are available for selected partnerships.
				</div>
				<a class="partner-callout-link svelte-17g89m5" href="/partners" data-svelte-h="svelte-1vwjsim"><span>Explore Partner Program</span> <span aria-hidden="true">→</span></a>
			</div>
		</aside>
	</main>
</div>

<footer class="marketing-footer svelte-wrbeey">
	<div class="footer-shell svelte-wrbeey">
		<div class="footer-grid svelte-wrbeey">
			<div class="footer-brand svelte-wrbeey">
				<a class="brand-link svelte-wrbeey" href="/" aria-label="CTRLpotato home"><img src="/images/logo.png" alt="" width="24" height="28" loading="lazy" class="svelte-wrbeey"> <span data-svelte-h="svelte-1k81ag4">CTRLpotato</span></a>
				<p class="svelte-wrbeey" data-svelte-h="svelte-1m922om">Real-time AI interview assistant for live interviews, coding screens,
					and online assessments.</p>
			</div>
			<nav aria-label="Product footer links" class="svelte-wrbeey"><h2 class="svelte-wrbeey">Product</h2> <ul class="svelte-wrbeey"><li><a href="/#how-it-works" class="svelte-wrbeey">How it works</a> </li><li><a href="/#pricing" class="svelte-wrbeey">Pricing</a> </li><li><a href="/tools/tell-me-about-yourself-generator" data-sveltekit-reload="" class="svelte-wrbeey">Answer generator</a> </li></ul></nav>
			<nav aria-label="Research footer links" class="svelte-wrbeey"><h2 class="svelte-wrbeey">Research</h2> <ul class="svelte-wrbeey"><li><a href="/compare" class="svelte-wrbeey">Reviews</a> </li><li><a href="/compare/methodology" class="svelte-wrbeey">Methodology</a> </li><li><a href="/hackerrank-assistant" class="svelte-wrbeey">HackerRank guide</a> </li></ul></nav>
			<nav aria-label="Company footer links" class="svelte-wrbeey"><h2 class="svelte-wrbeey">Company</h2> <ul class="svelte-wrbeey"><li><a href="/whats-new" class="svelte-wrbeey">What's new</a> </li><li><a href="/partners" class="svelte-wrbeey">Partners</a> </li><li><a href="/cdn-cgi/l/email-protection#18707d747477587b6c6a7468776c796c77367b7775" class="svelte-wrbeey">Contact</a> </li></ul></nav>
		</div>
		<div class="footer-bottom svelte-wrbeey">
			<div class="footer-identity svelte-wrbeey"><span>© 2026 CTRLpotato</span> <span aria-hidden="true" data-svelte-h="svelte-195fw1s">·</span> <span>Made with 🥔 by
				<a href="https://x.com/genkne" target="_blank" rel="noreferrer" class="svelte-wrbeey" data-svelte-h="svelte-1qwq1bx">@genkne</a></span></div>
			<nav class="legal-links svelte-wrbeey" aria-label="Legal"><a href="/terms" class="svelte-wrbeey">Terms</a> <a href="/privacy" class="svelte-wrbeey">Privacy</a></nav>
		</div>
	</div>
</footer>
