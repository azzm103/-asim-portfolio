# Asim — QA Web Tester & Developer Portfolio

A responsive black-and-white portfolio built with SvelteKit, Svelte 5, TypeScript and Tailwind CSS.

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing
Update these placeholders in `src/routes/+page.svelte`:
- `your.email@example.com` with your real contact email.
- LinkedIn link `https://www.linkedin.com/` with your profile URL.
- Confirm project descriptions and links are accurate.
- Add your own profile image if you want one; the current design intentionally uses a typography-led hero.

## Build
Run `npm run check` and `npm run build`.

## Deploy to Netlify
Push the project to GitHub, import the repository in Netlify, and use:
- Build command: `npm run build`
- Publish directory: `build`

For SvelteKit, Netlify may prompt you to add its SvelteKit adapter. If so, install `@sveltejs/adapter-netlify` and update `svelte.config.js` to use it.
