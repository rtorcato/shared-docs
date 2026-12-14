// Single source of truth for the @rtorcato open-source family.
//
// Framework-neutral data — consumed by every sibling docs site (the Node-side
// config and the browser-side landing page) regardless of framework
// (Docusaurus, Fumadocs, …). Edit the family in ONE place: here.

export type FamilyMember = {
	/** npm package name, e.g. "@rtorcato/api-common"; plain repo name (e.g. "video-ai") when not published to npm */
	name: string
	tagline: string
	/** Prefer the published docs site; fall back to the GitHub repo when there isn't one yet. */
	href: string
	/** Short label rendered in the card's top-right indicating where the link goes. */
	dest: 'Docs' | 'GitHub'
	/** Each project's brand hue (brightened for the dark card), used to tint the card title. */
	accent: string
	/** Set on the -ai skill repos; `<AiSkills>` lists every member with `group: 'ai'`. */
	group?: 'ai'
	/** A few words for the `<AiSkills>` card, where the full tagline is too long. */
	short?: string
	/** Set on repos that haven't reached v1: no docs site and nothing published yet. Cards show it beside `dest`. */
	status?: 'pre-v1'
	/**
	 * Light-mode title colour, for an accent whose usual 55% mix with black is under
	 * 4.5:1 on white (py-common's yellow) or loses its hue (ai-common's orchid).
	 * Omit it and cards derive the mix from `accent`.
	 */
	lightAccent?: string
}

/** Short nav/footer label, derived from the package name — no redundant field. */
export const label = (m: FamilyMember): string => m.name.replace('@rtorcato/', '')

export const FAMILY: FamilyMember[] = [
	{
		name: '@rtorcato/js-common',
		tagline: 'Tree-shakeable TypeScript utilities — tiny bundles, full type safety, CLI included.',
		href: 'https://docs.torcato.dev/js-common/',
		dest: 'Docs',
		accent: '#f2cc60',
	},
	{
		name: '@rtorcato/api-common',
		tagline:
			'Framework-agnostic building blocks for Node.js APIs — errors, auth, rate limiting, OpenAPI, Express + Hono.',
		href: 'https://docs.torcato.dev/api-common/',
		dest: 'Docs',
		accent: '#e879f9',
	},
	{
		name: '@rtorcato/browser-common',
		tagline:
			'Tree-shakeable TypeScript wrappers around 40+ browser Web APIs — one subpath per spec.',
		href: 'https://docs.torcato.dev/browser-common/',
		dest: 'Docs',
		accent: '#58a6ff',
	},
	{
		name: '@rtorcato/db-common',
		tagline: 'Shared, tree-shakeable TypeScript database utilities for Node projects.',
		href: 'https://docs.torcato.dev/db-common/',
		dest: 'Docs',
		accent: '#a78bfa',
	},
	{
		name: '@rtorcato/cf-common',
		tagline: 'Typed TypeScript wrappers and helpers for Cloudflare bindings and APIs.',
		href: 'https://docs.torcato.dev/cf-common/',
		dest: 'Docs',
		accent: '#fbad41',
	},
	{
		name: '@rtorcato/react-common',
		tagline: 'Published React 19 component library — shared UI primitives.',
		href: 'https://docs.torcato.dev/react-common/',
		dest: 'Docs',
		accent: '#2dd4bf',
	},
	{
		name: '@rtorcato/swift-common',
		tagline: 'SwiftUI package of reusable views and helpers to build apps faster.',
		href: 'https://docs.torcato.dev/swift-common/',
		dest: 'Docs',
		accent: '#ff6f4d',
	},
	{
		name: '@rtorcato/supabase-common',
		tagline:
			'Shared, tree-shakeable TypeScript helpers for Supabase — client, auth, and database utilities.',
		href: 'https://docs.torcato.dev/supabase-common/',
		dest: 'Docs',
		accent: '#3ecf8e',
	},
	{
		name: '@rtorcato/android-common',
		tagline: 'Jetpack Compose and Kotlin helpers for building native Android apps quicker.',
		href: 'https://github.com/rtorcato/android-common',
		dest: 'GitHub',
		accent: '#5fd35a',
		status: 'pre-v1',
	},
	{
		name: '@rtorcato/ai-common',
		tagline:
			'TypeScript building blocks for AI apps: providers, streaming, tool calls and cost tracking.',
		href: 'https://github.com/rtorcato/ai-common',
		dest: 'GitHub',
		accent: '#e9a5e1',
		// The 55% mix (#805b7c) passes but reads as grey mauve; same orchid hue, more saturated.
		lightAccent: '#9d3f93',
		status: 'pre-v1',
	},
	{
		name: '@rtorcato/py-common',
		tagline: 'Python helpers for building CLIs and AI media tools quicker.',
		href: 'https://github.com/rtorcato/py-common',
		dest: 'GitHub',
		accent: '#fde047',
		// The 55% mix of this yellow is 4.2:1 on white; 45% (#726520) is 5.8:1.
		lightAccent: '#726520',
		status: 'pre-v1',
	},
	{
		name: '@rtorcato/go-common',
		tagline: 'Go packages for building CLIs and services quicker.',
		href: 'https://github.com/rtorcato/go-common',
		dest: 'GitHub',
		accent: '#38bdf8',
		status: 'pre-v1',
	},
	{
		name: '@rtorcato/rust-common',
		tagline: 'Rust crates for building CLIs and services quicker.',
		href: 'https://github.com/rtorcato/rust-common',
		dest: 'GitHub',
		accent: '#f97316',
		status: 'pre-v1',
	},
	{
		name: '@rtorcato/repo-tooling',
		tagline:
			'One wizard to scaffold TypeScript, linting, testing, and releases for any JS project.',
		href: 'https://docs.torcato.dev/repo-tooling/',
		dest: 'Docs',
		accent: '#34d399',
	},
	{
		name: '@rtorcato/repo-ai',
		tagline:
			'Turns ai-ready GitHub issues into reviewed PRs — one worktree per issue, two agent reviewers.',
		href: 'https://docs.torcato.dev/repo-ai/',
		dest: 'Docs',
		accent: '#f472b6',
		group: 'ai',
		short: 'Issues to reviewed PRs.',
	},
	{
		name: '@rtorcato/brand-kit',
		tagline: 'Banner, social card and favicon for any repo.',
		href: 'https://docs.torcato.dev/brand-kit/',
		dest: 'Docs',
		accent: '#a3e635',
	},
	{
		name: '@rtorcato/buzz-dashboard',
		tagline:
			'Read-only view of a Buzz agent hive: what is running and what needs you.',
		href: 'https://docs.torcato.dev/buzz-dashboard/',
		dest: 'Docs',
		accent: '#e19b34',
	},
	{
		name: '@rtorcato/pentest',
		tagline: 'Docker-based security sweep with a ranked Markdown report.',
		href: 'https://github.com/rtorcato/pentest',
		dest: 'GitHub',
		accent: '#22d3ee',
	},
	{
		name: 'video-ai',
		tagline:
			'Agent skills for explainer videos: HTML scenes, ffmpeg, and editable DaVinci Resolve timelines.',
		href: 'https://github.com/rtorcato/video-ai',
		dest: 'GitHub',
		accent: '#818cf8',
		group: 'ai',
		short: 'Explainer videos from HTML.',
	},
	{
		name: 'design-ai',
		tagline:
			'Agent skills for design: web and UI design, motion, and image generation (ComfyUI, Draw Things).',
		href: 'https://github.com/rtorcato/design-ai',
		dest: 'GitHub',
		accent: '#d4d4d8',
		group: 'ai',
		short: 'Pages, motion and images.',
	},
	{
		name: 'print3d-ai',
		tagline:
			'Agent skills for 3D printing: parametric models, mesh checks, slicing and Bambu printer control.',
		href: 'https://github.com/rtorcato/print3d-ai',
		dest: 'GitHub',
		accent: '#f43f5e',
		group: 'ai',
		short: 'Parts, sliced and printed.',
	},
	{
		name: 'sound-ai',
		tagline: 'Agent skills for audio: transcripts, voices and clean audio, produced by your agent.',
		href: 'https://github.com/rtorcato/sound-ai',
		dest: 'GitHub',
		accent: '#a855f7',
		group: 'ai',
		short: 'Voices, transcripts and clean audio.',
	},
]
