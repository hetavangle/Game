import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, writeFileSync } from 'node:fs';
import { pages } from '../src/pages/registry.mjs';

const marker = '<!-- PAGE_CONTENT -->';
const flag = process.argv[2] ?? '--check';
if (!['--check', '--write'].includes(flag) || process.argv.length > 3) {
  console.error('Usage: tsx tools/build-info-pages.jsx [--check|--write]');
  process.exitCode = 2;
} else {
  const outOfDate = [];
  for (const [slug, Page] of Object.entries(pages)) {
    const template = readFileSync(new URL('../src/pages/templates/' + slug + '.html', import.meta.url), 'utf8');
    const destination = new URL('../public/' + slug + '.html', import.meta.url);
    if (template.split(marker).length !== 2) throw new Error('Expected one page marker: ' + slug);
    const markup = renderToStaticMarkup(<Page />);
    const output = template.replace(marker, '<!-- Generated from the matching React component. -->\n' + markup);
    if (readFileSync(destination, 'utf8') === output) continue;
    if (flag === '--write') writeFileSync(destination, output);
    else outOfDate.push(slug);
  }
  if (outOfDate.length) {
    console.error('Regenerate React pages with npm run game:sync: ' + outOfDate.join(', '));
    process.exitCode = 1;
  } else {
    console.log((flag === '--write' ? 'Rendered ' : 'Verified ') + Object.keys(pages).length + ' React information pages.');
  }
}
