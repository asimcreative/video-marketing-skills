#!/usr/bin/env node
// Checks repo.json and every skill. Usage: node scripts/validate.mjs
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { listSkills, loadRepo, readSkill, root } from './lib.mjs';

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

const FILLER = /\b(leverage|utili[sz]e|seamless(ly)?|delve|cutting-edge|game-?changer|best-in-class|robust solution|in today's|unlock the|supercharge|elevate your|it'?s important to note|world-class|revolutioni[sz]e)\b/i;
const PRIVATE = /(AppData|C:\\Users|\/c\/Users|scratchpad|laragon)/i;
const ATTRIBUTION = /\b(claude|anthropic|openai|chatgpt|copilot|gemini|codex|cursor ai)\b/i;
const HYPE = /\b(guaranteed (profit|returns?|results?|income)|risk-free|get rich|100% (accurate|win)|never lose)\b/i;
const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// repo.json
let repo = {};
try { repo = loadRepo(); } catch (e) { fail('repo.json', `does not parse: ${e.message}`); }
if (repo.name !== basename(root) && process.env.SKIP_NAME_CHECK !== '1') fail('repo.json', `name "${repo.name}" does not match the folder "${basename(root)}"`);
if (!slug.test(repo.name ?? '')) fail('repo.json', 'name must be lowercase words with hyphens');
for (const key of ['title', 'headline', 'description', 'intro', 'audience']) if (typeof repo[key] !== 'string' || !repo[key].trim()) fail('repo.json', `${key} is missing`);
if ((repo.description ?? '').length > 70) fail('repo.json', `description has ${repo.description.length} characters (70 at most)`);
if (/^[a-z]/.test(repo.headline ?? '') === false) fail('repo.json', 'headline must start in lowercase: it follows "N agent skills for"');
if (!Array.isArray(repo.topics) || repo.topics.length < 10 || repo.topics.length > 20) fail('repo.json', 'topics needs 10 to 20 entries');
for (const t of repo.topics ?? []) if (!slug.test(t) || t.length > 50) fail('repo.json', `topic "${t}" is not a valid GitHub topic`);
if (!Array.isArray(repo.faq) || repo.faq.length < 4) fail('repo.json', 'faq needs at least 4 questions');
for (const f of repo.faq ?? []) if (!f.q?.endsWith('?') || !f.a || f.a.length < 40) fail('repo.json', `faq entry "${f.q}" needs a question ending in ? and a real answer`);
if (!Array.isArray(repo.tryFirst) || repo.tryFirst.length < 3) fail('repo.json', 'tryFirst needs at least 3 {problem, skill} rows');
for (const text of [JSON.stringify(repo)]) {
  if (FILLER.test(text)) fail('repo.json', `filler wording: "${text.match(FILLER)[0]}"`);
  if (HYPE.test(text)) fail('repo.json', `promise that cannot be kept: "${text.match(HYPE)[0]}"`);
  if (/\u2014/.test(text)) fail('repo.json', 'uses an em dash');
  if (PRIVATE.test(text)) fail('repo.json', 'contains a local path');
}

// Skills
const skills = [];
const snippets = [];
function walk(dir) {
  return readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
}
const found = listSkills();
if (found.length < 10) fail('skills', `${found.length} skills; a collection needs at least 10`);
for (const { name: dir, path, file } of found) {
  const where = `skills/${dir}`;
  if (!existsSync(file)) { fail(where, 'SKILL.md is missing'); continue; }
  const skill = readSkill(file);
  if (skill.error) { fail(where, skill.error); continue; }
  const { meta, body } = skill;
  if (meta.name !== dir) fail(where, `name "${meta.name}" does not match the folder`);
  if (!slug.test(dir) || dir.length > 64) fail(where, 'invalid name');
  for (const key of Object.keys(meta)) if (!['name', 'description', 'license', 'compatibility'].includes(key)) fail(where, `unexpected frontmatter key ${key}`);
  if (meta.license !== 'MIT') fail(where, 'license must be MIT');
  const d = meta.description ?? '';
  if (d.length < 150 || d.length > 700) fail(where, `description has ${d.length} characters (150 to 700)`);
  if (!/\bUse (when|for|this|to|before|after|if)\b/.test(d)) fail(where, 'description must say when to use it ("Use when ...")');
  const lines = body.trim().split('\n').length;
  if (lines < 40 || lines > 260) fail(where, `body has ${lines} lines (40 to 260)`);
  if ((body.replace(/```[\s\S]*?```/g, '').match(/^# /gm) ?? []).length !== 1) fail(where, 'needs exactly one # heading');
  if ((body.match(/^## /gm) ?? []).length < 3) fail(where, 'needs at least three ## sections');
  for (const f of walk(path)) {
    const text = readFileSync(f, 'utf8');
    const name = relative(path, f).replaceAll('\\', '/');
    if (text.includes('\r')) fail(where, `${name} has CRLF line endings`);
    if (PRIVATE.test(text)) fail(where, `${name} contains a local path`);
    if (ATTRIBUTION.test(text)) fail(where, `${name} names an AI product; skills must work in any agent`);
    if (FILLER.test(text)) fail(where, `${name} has filler wording: "${text.match(FILLER)[0]}"`);
    if (HYPE.test(text)) fail(where, `${name} makes a promise that cannot be kept: "${text.match(HYPE)[0]}"`);
    if (/\u2014/.test(text)) fail(where, `${name} uses an em dash`);
    if (/\b(TODO|FIXME|lorem ipsum)\b/i.test(text) && f.endsWith('.md')) fail(where, `${name} has placeholder text`);
    if (f.endsWith('.md')) {
      const prose = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
      for (const [, target] of prose.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (/^(https?:|mailto:)/.test(target)) continue;
        if (!existsSync(resolve(dirname(f), target))) fail(where, `${name} links to missing ${target}`);
      }
      if ((text.match(/^```/gm) ?? []).length % 2) fail(where, `${name} has an unclosed code fence`);
      for (const [i, m] of [...text.matchAll(/^```([\w-]*)[^\n]*\n([\s\S]*?)^```/gm)].entries()) snippets.push({ where: `${where}/${name} block ${i + 1}`, lang: m[1], code: m[2] });
    } else {
      const lang = { php: 'php', js: 'js', mjs: 'js', sh: 'bash', json: 'json', py: 'py' }[f.split('.').pop()];
      if (lang) snippets.push({ where: `${where}/${name}`, lang, code: text });
    }
  }
  skills.push({ where, body });
}
for (const t of repo.tryFirst ?? []) if (!found.some((s) => s.name === t.skill)) fail('repo.json', `tryFirst names a missing skill "${t.skill}"`);

// Code samples: a snippet may be a fragment, so try a few shapes before failing it.
const tmp = mkdtempSync(join(tmpdir(), 'skills-'));
const run = (cmd, argv, input) => spawnSync(cmd, argv, { encoding: 'utf8', input });
const has = (cmd, flag = '--version') => run(cmd, [flag]).status === 0;
const python = ['python3', 'python'].find((p) => has(p));
const php = has('php'); const bash = has('bash');
let checked = 0;
const shapes = {
  php: (c) => (/<\?(php|=)/.test(c) ? [c] : [`<?php\n${c}`, `<?php\nclass Snippet {\n${c}\n}`]),
  js: (c) => [c, `async function snippet() {\n${c}\n}`, `const snippet = {\n${c}\n};`, `class Snippet {\n${c}\n}`],
};
const lint = (lang, code) => {
  if (lang === 'php') {
    writeFileSync(join(tmp, 'a.php'), code);
    const r = run('php', ['-l', join(tmp, 'a.php')]);
    return r.status === 0 ? null : (r.stdout + r.stderr).trim().split('\n')[0];
  }
  writeFileSync(join(tmp, 'a.mjs'), code);
  const r = run(process.execPath, ['--check', join(tmp, 'a.mjs')]);
  return r.status === 0 ? null : (r.stderr.match(/SyntaxError.*/) ?? ['syntax error'])[0];
};
for (const { where, lang, code } of snippets) {
  const kind = { php: 'php', js: 'js', javascript: 'js', mjs: 'js' }[lang];
  if (kind === 'js' || (kind === 'php' && php)) {
    checked++;
    const results = shapes[kind](code).map((c) => lint(kind, c));
    if (!results.includes(null)) fail(where, `${lang} does not parse: ${results[0]}`);
  } else if (lang === 'json') {
    checked++;
    try { JSON.parse(code); } catch (e) { fail(where, `json does not parse: ${e.message}`); }
  } else if ((lang === 'py' || lang === 'python') && python) {
    checked++;
    writeFileSync(join(tmp, 'a.py'), code);
    const r = run(python, ['-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())', join(tmp, 'a.py')]);
    if (r.status !== 0) fail(where, `python does not parse: ${r.stderr.trim().split('\n').at(-1)}`);
  } else if ((lang === 'bash' || lang === 'sh') && bash) {
    checked++;
    const r = run('bash', ['-n'], code);
    if (r.status !== 0) fail(where, `bash does not parse: ${r.stderr.trim().split('\n')[0]}`);
  } else if (lang === '') fail(where, 'code fence needs a language (use "text" for plain output)');
}
rmSync(tmp, { recursive: true, force: true });

// Near duplicates: share of 8-word runs that two skills have in common.
const shingles = skills.map(({ body }) => {
  const words = body.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(words.slice(0, -7).map((_, i) => words.slice(i, i + 8).join(' ')));
});
for (let a = 0; a < skills.length; a++) for (let b = a + 1; b < skills.length; b++) {
  let shared = 0;
  for (const s of shingles[a]) if (shingles[b].has(s)) shared++;
  const share = shared / Math.max(1, Math.min(shingles[a].size, shingles[b].size));
  if (share > 0.12) fail(skills[a].where, `${Math.round(share * 100)}% of its text also appears in ${skills[b].where}`);
}

console.log(`${skills.length} skills, ${checked} code samples checked, ${errors.length} problems`);
for (const e of errors) console.log(`- ${e}`);
process.exit(errors.length ? 1 : 0);
