#!/usr/bin/env node
// Reports problems in an SRT or WebVTT file. It never changes the file.
// Usage: node check-subtitles.mjs captions.srt [--max-line 42] [--max-lines 2] [--max-cps 17] [--min-dur 1] [--max-dur 7]
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--') && !/^\d+(\.\d+)?$/.test(a));
if (!file) {
  console.error('Usage: node check-subtitles.mjs <file.srt|file.vtt> [--max-line 42] [--max-lines 2] [--max-cps 17] [--min-dur 1] [--max-dur 7]');
  process.exit(2);
}
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] !== undefined ? Number(args[i + 1]) : fallback;
};
const limits = {
  maxLine: option('max-line', 42),
  maxLines: option('max-lines', 2),
  maxCps: option('max-cps', 17),
  minDur: option('min-dur', 1),
  maxDur: option('max-dur', 7),
};

const toSeconds = (stamp) => {
  const m = stamp.trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})[,.](\d{1,3})$/);
  if (!m) return NaN;
  const [, h = '0', min, s, ms] = m;
  return Number(h) * 3600 + Number(min) * 60 + Number(s) + Number(ms.padEnd(3, '0')) / 1000;
};

const text = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
const cues = [];
const problems = [];

for (const block of blocks) {
  const lines = block.split('\n');
  if (/^WEBVTT/.test(lines[0]) || /^(NOTE|STYLE|REGION)\b/.test(lines[0])) continue;
  const timeIndex = lines.findIndex((l) => l.includes('-->'));
  if (timeIndex < 0) {
    problems.push(`Block without a timing line: "${lines[0].slice(0, 40)}"`);
    continue;
  }
  const [startRaw, endRaw] = lines[timeIndex].split('-->');
  const start = toSeconds(startRaw);
  const end = toSeconds(endRaw.trim().split(/\s+/)[0]);
  const label = timeIndex > 0 ? lines[0] : `cue at ${startRaw.trim()}`;
  const body = lines.slice(timeIndex + 1);
  if (Number.isNaN(start) || Number.isNaN(end)) {
    problems.push(`${label}: timing line cannot be read: ${lines[timeIndex]}`);
    continue;
  }
  cues.push({ label, start, end, body });
}

cues.forEach((cue, i) => {
  const { label, start, end, body } = cue;
  const duration = end - start;
  const plain = body.map((l) => l.replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, ''));
  const chars = plain.join(' ').trim().length;
  if (duration <= 0) problems.push(`${label}: ends before it starts`);
  if (body.length === 0 || chars === 0) problems.push(`${label}: has no text`);
  if (plain.length > limits.maxLines) problems.push(`${label}: ${plain.length} lines (max ${limits.maxLines})`);
  plain.forEach((line, n) => {
    if (line.length > limits.maxLine) problems.push(`${label}: line ${n + 1} has ${line.length} characters (max ${limits.maxLine})`);
  });
  if (duration > 0) {
    const cps = chars / duration;
    if (cps > limits.maxCps) problems.push(`${label}: ${cps.toFixed(1)} characters per second (max ${limits.maxCps})`);
    if (duration < limits.minDur) problems.push(`${label}: on screen ${duration.toFixed(2)} s (min ${limits.minDur})`);
    if (duration > limits.maxDur) problems.push(`${label}: on screen ${duration.toFixed(2)} s (max ${limits.maxDur})`);
  }
  const next = cues[i + 1];
  if (next && next.start < end) problems.push(`${label}: overlaps the next cue by ${(end - next.start).toFixed(2)} s`);
  if (next && next.start < start) problems.push(`${next.label}: starts before the cue above it`);
});

console.log(`${cues.length} cues checked, ${problems.length} problems`);
for (const p of problems) console.log(`- ${p}`);
process.exit(problems.length ? 1 : 0);
