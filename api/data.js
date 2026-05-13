const KV_REST_API_URL = "https://meet-gibbon-93504.upstash.io";
const KV_REST_API_TOKEN = "gQAAAAAAW1AAAIgcDI5MzY3YzlhNjQwYTI0OWIwODcyZDdmNWU5ZmQzNDg2Mg";

async function kvGet(key) {
  const res = await fetch(`${KV_REST_API_URL}/get/${key}`, {
    headers: { Authorization: `Bearer ${KV_REST_API_TOKEN}` }
  });
  const data = await res.json();
  return data.result;
}

async function kvSet(key, value) {
  const res = await fetch(`${KV_REST_API_URL}/set/${key}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${KV_REST_API_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(value)
  });
  return await res.json();
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const raw = await kvGet('gamedata');
      const data = raw ? JSON.parse(raw) : null;
      return res.status(200).json({ ok: true, data });
    } catch (e) {
      return res.status(200).json({ ok: false, data: null });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = req.body;
      await kvSet('gamedata', JSON.stringify(body));
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ ok: false, error: e.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
