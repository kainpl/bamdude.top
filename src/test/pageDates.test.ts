import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// A page that says it was modified "now" says so on every deploy, changed or
// not, and search engines stop trusting the date. The date comes from git
// (src/lib/pageLastmod.mjs), the same one the sitemap carries.
const PAGES = join(process.cwd(), 'src', 'pages');

function pageFiles(): string[] {
  return readdirSync(PAGES, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.astro'));
}

describe('page dates', () => {
  it('no page dates itself by the build clock', () => {
    const files = pageFiles();
    expect(files.length).toBeGreaterThan(0);
    const offenders = files.filter((f) => /new Date\(\s*\)|Date\.now\(/.test(readFileSync(join(PAGES, f), 'utf8')));
    expect(offenders).toEqual([]);
  });
});
