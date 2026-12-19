const entryName = 'game-engine-entry';
const validEntry = /^\/assets\/main-[A-Za-z0-9_-]+\.js\?v=[A-Za-z0-9_-]+$/;

export function getEngineEntry(document) {
  const entry = document.querySelector('meta[name="' + entryName + '"]')?.content;
  if (!entry || !validEntry.test(entry)) throw new Error('Missing or invalid game engine entry');
  return entry;
}

export function bindEarlyLegalNotice(document, window) {
  const button = document.getElementById('legal-ok');
  if (!button) throw new Error('Missing legal notice button');
  const shown = Date.now();
  button.addEventListener('click', () => {
    if (window.__legalEarly) return;
    window.__legalEarly = { sec: Math.round((Date.now() - shown) / 1000) };
    try {
      window.localStorage.setItem('sansad-showdown:legal-v1', '1');
    } catch {
      // The same session can continue even if browser storage is blocked.
    }
    document.documentElement.classList.add('legal-accepted');
  }, { once: true });
}

export async function loadGameEngine(document) {
  const entry = getEngineEntry(document);
  // A browser-owned module tag preserves the import-map URL. In dev, Vite
  // injects an import query even for an ignored variable import(), which
  // would send this deliberately static public/ module through transforms.
  const script = document.createElement("script");
  script.type = "module";
  script.crossOrigin = "anonymous";
  script.src = entry;
  await new Promise((resolve, reject) => {
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", () => {
      script.remove();
      reject(new Error("Could not load the game engine: " + entry));
    }, { once: true });
    document.head.append(script);
  });
}
