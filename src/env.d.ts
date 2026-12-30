// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
		interface PageData {
			supabaseUrl?: string;
		}
	}
}

export {};

declare module '$env/static/public' {
	export const PUBLIC_SUPABASE_URL: string;
	export const PUBLIC_SUPABASE_ANON_KEY: string;
	export const PUBLIC_API_BASE_URL: string;
	export const PUBLIC_SVELTE_APP_URL: string;
	export const PUBLIC_META_PIXEL_ID: string;
	export const PUBLIC_TURNSTILE_SITE_KEY: string;
	export const PUBLIC_MAILGUN_DOMAIN: string;
	export const PUBLIC_STRIPE_PUBLIC_KEY: string;
	export const PUBLIC_MAX_COMMERCE_ENABLED: string;
	export const PUBLIC_MAX_COMMERCE_PREVIEW: string;
	export const VITE_ENABLE_INTERVIEW_SPRINT_PASS: string;

	// API Endpoints (for app.ctrlpotato.com)
	export const PUBLIC_API_WORKER_URL: string;
	export const PUBLIC_API_WS_URL: string;

	// Stripe
	export const PUBLIC_STRIPE_LIVE_ACCOUNT_ID: string;
	export const PUBLIC_STRIPE_TEST_ACCOUNT_ID: string;

	// Dev/Test hosts
	export const PUBLIC_DEV_WORKER_HOST: string;
	export const PUBLIC_DEV_LANDING_HOST: string;
	export const PUBLIC_PROD_LANDING_ENDPOINT: string;
}
