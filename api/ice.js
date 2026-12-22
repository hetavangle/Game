const DEFAULT_STUN = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.cloudflare.com:53' },
];

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function hasRelay(iceServers) {
  return iceServers.some(entry => {
    const urls = Array.isArray(entry?.urls) ? entry.urls : [entry?.urls];
    return urls.some(u => typeof u === 'string' && /^turns?:/i.test(u));
  });
}

async function fetchCloudflareTurn() {
  const keyId = process.env.CLOUDFLARE_TURN_KEY_ID || process.env.TURN_KEY_ID;
  const token = process.env.CLOUDFLARE_TURN_API_TOKEN || process.env.TURN_KEY_API_TOKEN;
  if (!keyId || !token) return null;
  const resp = await fetch(
    `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(keyId)}/credentials/generate-ice-servers`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ttl: 3600 }),
    },
  );
  if (!resp.ok) throw new Error(`Cloudflare TURN HTTP ${resp.status}`);
  const data = await resp.json();
  const list = Array.isArray(data?.iceServers)
    ? data.iceServers
    : data?.iceServers
      ? [data.iceServers]
      : [];
  return list.length ? list : null;
}

async function fetchMeteredTurn() {
  const domain = process.env.METERED_TURN_DOMAIN;
  const apiKey = process.env.METERED_TURN_API_KEY;
  if (!domain || !apiKey) return null;
  const host = domain.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const resp = await fetch(
    `https://${host}/api/v1/turn/credentials?apiKey=${encodeURIComponent(apiKey)}`,
  );
  if (!resp.ok) throw new Error(`Metered TURN HTTP ${resp.status}`);
  const data = await resp.json();
  return Array.isArray(data) && data.length ? data : null;
}

function getStaticTurn() {
  const rawUrls = process.env.TURN_URLS || process.env.TURN_URL;
  const username = process.env.TURN_USERNAME;
  const credential = process.env.TURN_CREDENTIAL;
  if (!rawUrls || !username || !credential) return null;
  const urls = rawUrls.split(',').map(s => s.trim()).filter(Boolean);
  if (!urls.length) return null;
  return [...DEFAULT_STUN, { urls, username, credential }];
}

export default async function handler(req, res) {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  try {
    const cf = await fetchCloudflareTurn();
    if (cf) return sendJson(res, 200, { iceServers: cf, relay: hasRelay(cf), provider: 'cloudflare' });

    const metered = await fetchMeteredTurn();
    if (metered) return sendJson(res, 200, { iceServers: metered, relay: hasRelay(metered), provider: 'metered' });

    const staticTurn = getStaticTurn();
    if (staticTurn) return sendJson(res, 200, { iceServers: staticTurn, relay: hasRelay(staticTurn), provider: 'custom' });

    return sendJson(res, 200, { iceServers: DEFAULT_STUN, relay: false, provider: 'stun' });
  } catch (err) {
    console.error('[api/ice]', err);
    return sendJson(res, 200, { iceServers: DEFAULT_STUN, relay: false, provider: 'stun' });
  }
};
