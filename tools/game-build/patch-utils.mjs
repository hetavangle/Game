// Patch the compiled upstream bundle only when an anchor is unambiguous.
export function one(code, anchor, replacement) {
  const start = code.indexOf(anchor);
  if (!anchor || start < 0 || code.indexOf(anchor, start + 1) !== -1) {
    throw new Error('Expected one bundle anchor: ' + anchor);
  }
  return code.slice(0, start) + replacement + code.slice(start + anchor.length);
}

// Find a fighter entry such as ravi:{...} in a known table. The caller points
// to a pinned table anchor. Strings are opaque; this is not a general JS parser.
export function objectAt(code, key, from) {
  if (!Number.isInteger(from) || from < 0) throw new Error('Missing base table for ' + key);
  if (!key.endsWith('{')) throw new Error('Expected an object key ending with {');
  const index = code.indexOf(key, from);
  if (index < 0) throw new Error('Missing object ' + key);
  const start = index + key.length - 1;
  let depth = 0;
  let quote = null;
  for (let i = start; i < code.length; i++) {
    const char = code[i];
    if (quote) {
      if (char === '\\') i++;
      else if (char === quote) quote = null;
    } else if (char === "'" || char === '"' || char.charCodeAt(0) === 96) {
      quote = char;
    } else if (char === '{') {
      depth++;
    } else if (char === '}' && --depth === 0) {
      return code.slice(start, i + 1);
    }
  }
  throw new Error('Unclosed object ' + key);
}
