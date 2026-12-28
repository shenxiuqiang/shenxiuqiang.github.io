#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const blogRoot = join(root, 'src/content/blog');
const languages = ['zh', 'en'];
const errors = [];
let articleCount = 0;

for (const lang of languages) {
  const dir = join(blogRoot, lang);
  if (!existsSync(dir)) {
    errors.push(`missing blog directory: ${lang}`);
    continue;
  }

  for (const name of readdirSync(dir).filter((file) => /\.(md|mdx)$/.test(file)).sort()) {
    articleCount += 1;
    const rel = `src/content/blog/${lang}/${name}`;
    const text = readFileSync(join(dir, name), 'utf8');
    const frontmatter = /^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
    if (!frontmatter) {
      errors.push(`${rel}: missing frontmatter`);
      continue;
    }

    const match = /^cover:\s*(?:'([^']+)'|"([^"]+)"|([^\s#]+))\s*$/m.exec(frontmatter[1]);
    if (!match) {
      errors.push(`${rel}: missing cover`);
      continue;
    }

    const cover = match[1] ?? match[2] ?? match[3];
    if (!cover.startsWith('/')) {
      errors.push(`${rel}: cover must be a site path starting with / (${cover})`);
      continue;
    }
    if (!existsSync(join(root, 'public', cover.replace(/^\/+/, '')))) {
      errors.push(`${rel}: cover file not found: public${cover}`);
    }
  }
}

if (errors.length) {
  console.error(`[covers] ${errors.length} problem(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`[covers] ${articleCount} article files checked; all have readable covers.`);
