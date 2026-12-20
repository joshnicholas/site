import data from '$lib/data/journo-meta.json'

export const prerender = true;

/** @type {import('./$types').PageLoad} */
export async function load() {
	// Matches the colour this page's own <svelte:head> override sets — the
	// root layout reads it from $page.data so the shared footer nav can take
	// it as a literal `background` prop too (see +layout.svelte).
	return { data, background: '#883838' };
}
