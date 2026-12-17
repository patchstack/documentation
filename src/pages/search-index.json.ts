import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { comparable, splitSections } from '../lib/search-index-text.ts';

// Docs pages split into sections with their own URL, for search tools such as the Patchstack MCP
// server. The generated API reference is not included.

export const GET: APIRoute = async ({ site }) => {
	const base = (site?.href ?? 'http://localhost:4321/').replace(/\/$/, '');
	// Pages kept out of the site's own search (pagefind: false), such as unlisted ones, stay out here too.
	const entries = await getCollection('docs', (entry) => entry.data.pagefind !== false && entry.data.draft !== true);
	const pages = [];

	for (const entry of entries.sort((a, b) => a.id.localeCompare(b.id))) {
		const url = `${base}${entry.id === 'index' ? '/' : `/${entry.id}/`}`;
		const { headings } = await render(entry);
		const unused = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);

		const sections = splitSections(entry.body ?? '', entry.filePath?.endsWith('.mdx') ?? false).map((section) => {
			if (section.heading === null) {
				return { heading: null, url, text: section.text };
			}

			const index = unused.findIndex(
				(candidate) => candidate.depth === section.depth && comparable(candidate.text) === comparable(section.heading ?? ''),
			);
			const slug = index === -1 ? null : unused.splice(index, 1)[0].slug;

			return { heading: section.heading, url: slug === null ? url : `${url}#${slug}`, text: section.text };
		});

		pages.push({ url, title: entry.data.title, description: entry.data.description ?? null, sections });
	}

	return new Response(JSON.stringify({ pages }), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
