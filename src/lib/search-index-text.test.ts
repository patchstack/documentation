import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitSections } from './search-index-text.ts';

test('keeps text beside a < that does not open a tag, and strips real tags and comments', () => {
	const [section] = splitSections('- Comparison using \\< and >\n- [is_numeric](https://www.php.net/is_numeric)\n- Line<br>break <!-- note --> done', false);

	assert.equal(section.text, '- Comparison using < and > - is_numeric - Line break done');
});

test('keeps fenced code as written, closing a fence only on the same character and length', () => {
	const body = [
		'Intro',
		'````md',
		'```',
		'import { A } from "a";',
		':::note',
		'<?php echo "<b>x</b>"; ?>',
		'## Not a heading',
		'````',
		'## Real heading',
		'After',
	].join('\n');

	assert.deepEqual(splitSections(body, true), [
		{ heading: null, depth: null, text: 'Intro ```\nimport { A } from "a";\n:::note\n<?php echo "<b>x</b>"; ?>\n## Not a heading' },
		{ heading: 'Real heading', depth: 2, text: 'After' },
	]);
});

test('drops multi-line MDX import and export statements as a whole, outside code only', () => {
	const body = [
		'import {',
		'  Steps,',
		'  Tabs,',
		"} from '@astrojs/starlight/components';",
		'export const meta = {',
		'  secret: 1,',
		'};',
		'',
		'Body text',
		':::tip',
		'Inside an aside',
		':::',
	].join('\n');

	assert.deepEqual(splitSections(body, true), [{ heading: null, depth: null, text: 'Body text Inside an aside' }]);
	assert.match(splitSections('import this from prose', false)[0].text, /import this from prose/);
});

test('keeps a link whose text is inline code, and strips tags that span lines', () => {
	const [section] = splitSections('See [`@patchstack/connect`](https://npm.com/x) now.\n<LinkButton\n  href="/a"\n  variant="primary"\n>Go</LinkButton>', true);

	assert.equal(section.text, 'See @patchstack/connect now. Go');
});

test('keeps prose that starts with import or export inside a paragraph, and headings ending in #', () => {
	const body = ['We', 'export data here.', '', '## Using C#', 'Text'].join('\n');

	assert.deepEqual(splitSections(body, true), [
		{ heading: null, depth: null, text: 'We export data here.' },
		{ heading: 'Using C#', depth: 2, text: 'Text' },
	]);
});

test('drops an export that holds a blank line, up to where its brackets close', () => {
	const body = ['export const rows = [', '  1,', '', '  2,', '];', '', 'Body'].join('\n');

	assert.deepEqual(splitSections(body, true), [{ heading: null, depth: null, text: 'Body' }]);
});
