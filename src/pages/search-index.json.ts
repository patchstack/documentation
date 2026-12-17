import type { APIRoute } from 'astro';
import { getCollection, render, type CollectionEntry } from 'astro:content';

// A machine-readable index of the docs for tools that search them, such as the Patchstack
// MCP server: every page searchable on the site, split into sections with their own URL.

type Section = { heading: string | null; url: string; text: string };
type Heading = { depth: number; slug: string; text: string };

const SECTION_HEADING = /^(#{2,3})\s+(.+?)\s*#*\s*$/;
const FENCE = /^\s*(```|~~~)/;
const MDX_STATEMENT = /^\s*(import\s.+\sfrom\s['"]|export\s+(const|default|function)\b)/;

function comparable(text: string): string {
	return text
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, '')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '');
}

function plainText(markdown: string): string {
	return markdown
		.split('\n')
		.filter((line) => !MDX_STATEMENT.test(line) && !/^\s*:::/.test(line) && !FENCE.test(line))
		.join('\n')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\{\/\*.*?\*\/\}/gs, '')
		.replace(/\*\*|__|`/g, '')
		.replace(/^\s*>\s?/gm, '')
		.replace(/\s+/g, ' ')
		.trim();
}

function sections(entry: CollectionEntry<'docs'>, pageUrl: string, headings: Heading[]): Section[] {
	const unused = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
	const result: Section[] = [];
	let current: { heading: string | null; url: string; lines: string[] } = { heading: null, url: pageUrl, lines: [] };
	let inFence = false;

	const close = () => {
		const text = plainText(current.lines.join('\n'));
		if (text !== '' || current.heading !== null) {
			result.push({ heading: current.heading, url: current.url, text });
		}
	};

	for (const line of (entry.body ?? '').split('\n')) {
		if (FENCE.test(line)) {
			inFence = !inFence;
		}

		const match = inFence ? null : SECTION_HEADING.exec(line);

		if (match === null) {
			current.lines.push(line);
			continue;
		}

		close();
		const heading = plainText(match[2]);
		const index = unused.findIndex((candidate) => candidate.depth === match[1].length && comparable(candidate.text) === comparable(heading));
		const slug = index === -1 ? null : unused.splice(index, 1)[0].slug;
		current = { heading, url: slug === null ? pageUrl : `${pageUrl}#${slug}`, lines: [] };
	}

	close();

	return result;
}

export const GET: APIRoute = async ({ site }) => {
	const base = (site?.href ?? 'http://localhost:4321/').replace(/\/$/, '');
	// Pages kept out of the site's own search (pagefind: false), such as unlisted ones, stay out here too.
	const entries = await getCollection('docs', (entry) => entry.data.pagefind !== false && entry.data.draft !== true);
	const pages = [];

	for (const entry of entries.sort((a, b) => a.id.localeCompare(b.id))) {
		const path = entry.id === 'index' ? '/' : `/${entry.id}/`;
		const url = `${base}${path}`;
		const { headings } = await render(entry);

		pages.push({
			url,
			title: entry.data.title,
			description: entry.data.description ?? null,
			sections: sections(entry, url, headings),
		});
	}

	return new Response(JSON.stringify({ pages }), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
