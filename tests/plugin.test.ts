import { describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import TableRowLinksPlugin, { RowJumpModal } from '../src/main';
import { bindPro, resetPro } from '../src/pro';
import { dataRows, findMarkedLine, markedRows, removeUnusedAnchors, rowLink } from '../src/rows';
import { DEFAULT_SETTINGS, normalizeSettings } from '../src/settings';
import manifest from '../manifest.json';

describe('TableRowLinksPlugin', () => {
	it('loads with default settings against an in-memory vault', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': '# Hello world' } });
		const plugin = new TableRowLinksPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		expect(plugin.settings).toEqual(DEFAULT_SETTINGS);
	});

	it('repairs bad saved settings', () => {
		expect(normalizeSettings({ editorMenu: 5 as never })).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings([] as never)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings('corrupt' as never)).toEqual(DEFAULT_SETTINGS);
	});
});

describe('edge-case hardening', () => {
	it('ignores tables inside a UTF-8 BOM prefixed fenced code block', () => {
		const lines = ['\uFEFF```markdown', '| A | B |', '| --- | --- |', '| 1 | 2 |', '```'];
		expect(dataRows(lines)).toEqual([]);
	});

	it('handles CRLF line endings in findMarkedLine, markedRows, and removeUnusedAnchors', () => {
		const doc = '| Fruit | Count |\r\n| --- | --- |\r\n| Apples %%row:abc123%% | 3 |\r\n| Pears %%row:def456%% | 2 |';
		expect(findMarkedLine(doc, 'abc123')).toBe(2);
		expect(markedRows(doc)).toHaveLength(2);
		const cleaned = removeUnusedAnchors(doc, new Set(['abc123']));
		expect(cleaned.removed).toBe(1);
		expect(cleaned.text).toContain('%%row:abc123%%');
		expect(cleaned.text).not.toContain('%%row:def456%%');
		expect(cleaned.text).toContain('\r\n');
	});

	it('replaces lone surrogates in rowLink without throwing URIError', () => {
		const link = rowLink('Apples', 'Vault\ud800Name', 'Notes/a\udc00.md', 'abc123');
		expect(link).toContain('%EF%BF%BD');
	});

	it('handles null or non-string inputs safely', () => {
		expect(findMarkedLine(null as never, 'abc123')).toBe(-1);
		expect(findMarkedLine('| a |', null as never)).toBe(-1);
		expect(markedRows(null as never)).toEqual([]);
		expect(removeUnusedAnchors(null as never)).toEqual({ text: '', removed: 0 });
	});

	it('normalizes Windows backslashes in URI references during removeUnused and clears pro on onunload', async () => {
		const marked = '| Fruit | Count |\n|---|---|\n| Apples %%row:abc123%% | 3 |\n| Pears %%row:def456%% | 2 |';
		const review = 'See obsidian://table-row?vault=V&file=Notes%5CFruit.md&row=abc123';
		const app = App.createConfigured__({ files: { 'Notes/Fruit.md': marked, 'Review.md': review } });
		vi.spyOn(app.vault, 'getName').mockReturnValue('V');
		const plugin = new TableRowLinksPlugin(app as never, manifest as never);
		const fakePro = { isPro: () => true, onChange: () => () => undefined };
		plugin.pro = fakePro as never;
		bindPro(fakePro as never);
		let value = marked;
		const editor = { getValue: () => value, setValue: (s: string) => { value = s; } };
		await plugin.removeUnused(editor as never, app.vault.getAbstractFileByPath('Notes/Fruit.md') as never);
		expect(value).toContain('%%row:abc123%%');
		expect(value).not.toContain('%%row:def456%%');

		plugin.onunload();
		expect(plugin.pro).toBeNull();
		resetPro();
	});

	it('provides a helpful empty state in RowJumpModal', () => {
		const app = App.createConfigured__({ files: {} });
		const modal = new RowJumpModal(app as never, [], () => undefined);
		expect(modal.emptyStateText).toContain('No marked table rows found');
		expect(modal.getItems()).toEqual([]);
	});
});
