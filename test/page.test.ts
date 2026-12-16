// Checks the built page. Run `npm run build` first: these read dist/.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { games } from '../src/data/games';

const dist = join(import.meta.dirname, '..', 'dist');
const html = readFileSync(join(dist, 'index.html'), 'utf8');

function cssFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith('.css'))
    .map((e) => readFileSync(join(e.parentPath, e.name), 'utf8'));
}

const tagline = 'Card prices and buylist offers from every major store, compared in one search.';

describe('built page', () => {
  it('has the sections in order', () => {
    const h1 = html.indexOf('<h1');
    const at = (id: string) => html.indexOf(`id="${id}"`);
    expect(h1).toBeGreaterThan(-1);
    expect(at('games')).toBeGreaterThan(h1);
    expect(at('about')).toBeGreaterThan(at('games'));
    expect(at('news')).toBeGreaterThan(at('about'));
    expect(html.indexOf('<footer')).toBeGreaterThan(at('news'));
  });

  it('has the tagline', () => {
    expect(html).toContain(tagline);
  });

  it('links every game from its own tile', () => {
    for (const g of games) expect(html).toContain(`href="${g.url}"`);
    expect(html.match(/class="tile"/g)).toHaveLength(games.length);
  });

  it('links the changelog, Discord, Patreon and Privacy', () => {
    for (const href of [
      'https://mtgban.com/changelog',
      'https://mtgban.com/discord',
      'https://www.patreon.com/mtgban',
      'https://mtgban.com/privacy',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('ships no JavaScript', () => {
    expect(html).not.toContain('<script');
  });

  it('has light-mode colors', () => {
    const css = [html, ...cssFiles(dist)].join('\n');
    expect(css).toMatch(/prefers-color-scheme:\s*light/);
  });

  it('sets lang, title and description', () => {
    expect(html).toContain('<html lang="en"');
    expect(html).toMatch(/<title>[^<]*BAN[^<]*<\/title>/);
    expect(html).toContain(`<meta name="description" content="${tagline}"`);
  });
});
