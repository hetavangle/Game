import { one } from './patch-utils.mjs';

// Run after every upstream patch. They still operate on the pinned full HTML
// to keep engine integration auditable; src/ui is the rendered interface.
export function useReactShell(html) {
  const entryTag = html.match(/<script type="module" crossorigin src="(\/assets\/main-[^"]+\.js\?v=[^"]+)"><\/script>/);
  if (!entryTag || html.split(entryTag[1]).length !== 3) {
    throw new Error('Expected the original entry script and matching import map');
  }
  const tag = '<meta name="game-engine-entry" content="' + entryTag[1] + '">\n' +
    '    <script type="module" src="/src/main.jsx"></script>';
  html = one(html, entryTag[0], tag);
  const body = html.match(/<body>[\s\S]*?<\/body>/)?.[0];
  if (!body) throw new Error('Missing game document body');
  return one(html, body, [
    '<body>',
    '    <p id="game-boot-status" role="status" style="position:fixed;inset:0;display:grid;place-items:center">Loading Sansad Showdown…</p>',
    '    <div id="game-ui-root" hidden></div>',
    '    <noscript>Enable JavaScript to play Sansad Showdown.</noscript>',
    '  </body>',
  ].join('\n'));
}
