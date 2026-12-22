// Runs after `vite build`: writes each page as finished HTML, so search engines
// and link previews read the text without running any JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { render } from '../node_modules/.prerender/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`index.html no longer contains ${pattern}`);
  return html.replace(pattern, () => value);
};

for (const path of ['/', '/en/', '/privacy/', '/en/privacy/']) {
  const { lang, head, html } = render(path);
  let page = swap(template, /<html lang="it">/, `<html lang="${lang}">`);
  page = swap(page, /<title>.*<\/title>/, head);
  page = swap(page, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, page);
}
