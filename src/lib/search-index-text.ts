// Turns a docs page's Markdown or MDX source into plain-text sections for /search-index.json.
// Kept free of Astro imports so `npm test` can run it directly with Node.

export type RawSection = { heading: string | null; depth: number | null; text: string };

const SECTION_HEADING = /^(#{2,3})\s+(.+?)\s*#*\s*$/;
const FENCE_OPEN = /^\s{0,3}(`{3,}|~{3,})/;
const MDX_ESM_START = /^(import|export)\s/;
const ASIDE_MARKER = /^\s*:::/;

type Chunk = { code: boolean; lines: string[] };

function isFenceClose(line: string, fence: string): boolean {
	const match = /^\s{0,3}(`{3,}|~{3,})\s*$/.exec(line);

	return match !== null && match[1][0] === fence[0] && match[1].length >= fence.length;
}

function proseText(markdown: string): string {
	return markdown
		.split(/(`[^`\n]*`)/)
		.map((part, index) => {
			if (index % 2 === 1) {
				return part.slice(1, -1);
			}

			return part
				.replace(/<!--[\s\S]*?-->/g, ' ')
				.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
				.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
				.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
				.replace(/<\/?[A-Za-z][^>\n]*>/g, ' ')
				.replace(/\*\*|__/g, '')
				.replace(/^\s*>\s?/gm, '')
				.replace(/\\([\\`*_{}[\]()#+\-.!<>|~])/g, '$1');
		})
		.join('')
		.replace(/\s+/g, ' ')
		.trim();
}

function chunksText(chunks: Chunk[]): string {
	return chunks
		.map((chunk) => (chunk.code ? chunk.lines.join('\n').trim() : proseText(chunk.lines.join('\n'))))
		.filter((text) => text !== '')
		.join(' ');
}

/** The page split at its level-2 and level-3 headings; code inside fences is kept as written. */
export function splitSections(body: string, isMdx: boolean): RawSection[] {
	const sections: RawSection[] = [];
	let heading: string | null = null;
	let depth: number | null = null;
	let chunks: Chunk[] = [];
	let fence: string | null = null;
	let inEsm = false;

	const add = (line: string, code: boolean) => {
		const last = chunks[chunks.length - 1];
		if (last !== undefined && last.code === code) {
			last.lines.push(line);
		} else {
			chunks.push({ code, lines: [line] });
		}
	};

	const close = () => {
		const text = chunksText(chunks);
		if (text !== '' || heading !== null) {
			sections.push({ heading, depth, text });
		}
	};

	for (const line of body.split('\n')) {
		if (fence !== null) {
			if (isFenceClose(line, fence)) {
				fence = null;
			} else {
				add(line, true);
			}
			continue;
		}

		// MDX ESM (import/export) runs until the next blank line.
		if (inEsm) {
			inEsm = line.trim() !== '';
			continue;
		}

		if (isMdx && MDX_ESM_START.test(line)) {
			inEsm = true;
			continue;
		}

		const opening = FENCE_OPEN.exec(line);
		if (opening !== null) {
			fence = opening[1];
			continue;
		}

		if (ASIDE_MARKER.test(line)) {
			continue;
		}

		const match = SECTION_HEADING.exec(line);
		if (match === null) {
			add(line, false);
			continue;
		}

		close();
		heading = proseText(match[2]);
		depth = match[1].length;
		chunks = [];
	}

	close();

	return sections;
}

/** Heading text reduced to letters and digits, to pair a source heading with Astro's rendered one. */
export function comparable(text: string): string {
	return proseText(text)
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '');
}
