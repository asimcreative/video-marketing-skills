import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const owner = 'asimcreative';
export const author = { name: 'Muhammad Asim Saleem', url: 'https://www.asimsaleem.dev' };

/** repo.json holds the name, texts and FAQ that the README and the website are built from. */
export function loadRepo() {
  return JSON.parse(readFileSync(join(root, 'repo.json'), 'utf8'));
}

/** Reads the simple one-line "key: value" frontmatter this repository allows. */
export function readSkill(file) {
  const match = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { error: 'frontmatter is missing or malformed' };
  const meta = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([a-z-]+): (.+)$/);
    if (!pair) return { error: `frontmatter line is not "key: value": ${line.slice(0, 60)}` };
    let value = pair[2].trim();
    const quoted = /^"(.*)"$/.exec(value) ?? /^'(.*)'$/.exec(value);
    if (quoted) value = value.startsWith("'") ? quoted[1].replaceAll("''", "'") : JSON.parse(value);
    else if (/: | #|^[&*!|>%@`[{"']/.test(value)) return { error: `quote the ${pair[1]} value: it is not plain YAML` };
    meta[pair[1]] = value;
  }
  const title = (match[2].replace(/```[\s\S]*?```/g, '').match(/^# (.+)$/m) ?? [])[1];
  return { meta, body: match[2], title };
}

/** Every skill folder under skills/, sorted by name. */
export function listSkills() {
  const base = join(root, 'skills');
  if (!existsSync(base)) return [];
  return readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .map((name) => ({ name, path: join(base, name), file: join(base, name, 'SKILL.md') }));
}

/** The first sentence of a description, for tables and cards. */
export function firstSentence(text) {
  const m = text.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : text).trim();
}
