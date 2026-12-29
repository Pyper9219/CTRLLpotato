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
}
