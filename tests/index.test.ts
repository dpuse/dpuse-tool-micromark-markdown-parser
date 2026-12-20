// ── External Dependencies & Registrations
import { describe, expect, it } from 'vitest';

// ── Local Framework
import { Tool } from '@/index';

// ── Tests ────────────────────────────────────────────────────────────────────────────────────────────────────────────

describe('Tool', () => {
    describe('render', () => {
        it('returns the HTML at once, not as a promise', () => {
            expect(new Tool().render('# Title')).toBe('<h1>Title</h1>');
        });

        it('leaves out raw HTML found in the markdown', () => {
            expect(new Tool().render('<img src="x" onerror="alert(1)">')).not.toContain('<img');
        });

        it('renders a table only when tables are asked for', () => {
            const markdown = '| a | b |\n| - | - |\n| 1 | 2 |';

            expect(new Tool().render(markdown)).not.toContain('<table>');
            expect(new Tool().render(markdown, { tables: true })).toContain('<table>');
        });

        it('renders a note directive only when directives are asked for', () => {
            const markdown = '::note[Take care]';

            expect(new Tool().render(markdown)).not.toContain('class="note"');
            expect(new Tool().render(markdown, { directives: true })).toBe('<p class="note">Take care</p>');
        });

        it('renders a fenced code block as a block for the highlighter, with its text escaped', () => {
            expect(new Tool().render('```javascript\nconst a = 1 < 2;\n```')).toBe('<div class="shj-lang-javascript">const a = 1 &lt; 2;</div>');
        });
    });
});
