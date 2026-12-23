#!/usr/bin/env node
// Checks the shared skills: every skill folder has a SKILL.md whose front matter
// names the folder and describes when to use it, and every relative Markdown
// link under skills/ points to a file that exists. Usage: node skills/scripts/check-skills.mjs
import {readdirSync, readFileSync, existsSync, statSync} from 'node:fs';
import {join, dirname, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (file, msg) => errors.push(`${relative(process.cwd(), file)}: ${msg}`);

for (const entry of readdirSync(root)) {
  const dir = join(root, entry);
  if (!statSync(dir).isDirectory() || entry === 'scripts' || entry === 'pwa-reference') continue;
  const file = join(dir, 'SKILL.md');
  if (!existsSync(file)) { fail(dir, 'missing SKILL.md'); continue; }
  const match = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) { fail(file, 'missing front matter'); continue; }
  const field = key => match[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim();
  // Agents load front matter with a YAML parser: a plain value containing ": " or " #",
  // or starting with a YAML indicator, is rejected or cut short unless it is quoted.
  for (const line of match[1].split('\n')) {
    const value = line.match(/^[\w-]+:\s+(.*)$/)?.[1].trim();
    if (value === undefined) { fail(file, `front matter line is not "key: value": ${line}`); continue; }
    const quoted = /^"(?:[^"\\]|\\.)*"$|^'(?:[^']|'')*'$/.test(value);
    if (!quoted && /:(\s|$)|\s#|^[\[\]{},&*!|>%@`"'#]|^[-?](\s|$)/.test(value)) {
      fail(file, `front matter is not valid YAML, quote the value: ${line.slice(0, 60)}`);
    }
  }
  if (field('name') !== entry) fail(file, `name should be "${entry}", got "${field('name') ?? ''}"`);
  const description = field('description') ?? '';
  if (description.length < 40) fail(file, 'description should say when to use the skill (40+ characters)');
  if (description.length > 1024) fail(file, 'description is longer than 1024 characters');
}

const walk = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : name.endsWith('.md') ? [path] : [];
});
for (const file of walk(root)) {
  const text = readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '');
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:|^#/.test(target)) continue;
    const path = join(dirname(file), decodeURI(target.split('#')[0]));
    if (!existsSync(path)) fail(file, `broken link ${target}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('skills: ok');
