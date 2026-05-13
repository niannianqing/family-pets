import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const data = await kv.get('gamedata');
      return res.status(200).json({ ok: true, data });
    } catch (e) {
      return res.status(200).json({ ok: false, data: null });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = req.body;
      await kv.set('gamedata', body);
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(500).json({ ok: false });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
