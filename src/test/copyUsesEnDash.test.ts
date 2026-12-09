/**
 * Copy a visitor reads takes the en dash `–`, never the em dash `—`,
 * as the app's interface does (owner's choice, 2026-12-09): the long dash is
 * hard to read. Checked on the content and UI-string files, where the copy
 * lives. Comments in components keep whatever dash they have.
 */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SRC = join(process.cwd(), 'src');

function jsonFiles(dir: string, out: string[] = []): string[] {
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, d.name);
    if (d.isDirectory()) jsonFiles(p, out);
    else if (d.name.endsWith('.json')) out.push(p);
  }
  return out;
}

describe('landing copy', () => {
  it('uses the en dash, never the em dash', () => {
    const files = [...jsonFiles(join(SRC, 'content')), ...jsonFiles(join(SRC, 'i18n'))];
    expect(files.length).toBeGreaterThan(0);
    const offenders = files
      .filter((p) => readFileSync(p, 'utf8').includes('—'))
      .map((p) => relative(SRC, p).split(sep).join('/'));
    expect(offenders).toEqual([]);
  });
});
