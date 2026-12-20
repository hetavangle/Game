const entryName = 'game-engine-entry';
const validEntry = /^\/assets\/main-[A-Za-z0-9_-]+\.js\?v=[A-Za-z0-9_-]+$/;

export function getEngineEntry(document) {
  const entry = document.querySelector('meta[name="' + entryName + '"]')?.content;
  if (!entry || !validEntry.test(entry)) throw new Error('Missing or invalid game engine entry');
  return entry;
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
