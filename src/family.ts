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
