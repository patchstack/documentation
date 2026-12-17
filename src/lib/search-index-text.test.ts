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
