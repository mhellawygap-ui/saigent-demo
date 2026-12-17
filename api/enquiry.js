// Forwards website enquiries to the address in ENQUIRY_WEBHOOK_URL (CRM, Make, Zapier, Slack...).
// Until that variable is set in Vercel it answers 503 and the page tells the visitor nothing was sent.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body || {}, hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (b.website) return res.status(200).json({ ok: true });
  if (!b.name || !b.company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email || '') || !b.consent) return res.status(400).json({ error: 'Missing or invalid fields' });
  if (!hook) return res.status(503).json({ error: 'Enquiry routing is not configured' });
  const out = { source: 'reachgo-website', at: new Date().toISOString() };
  for (const k of ['name', 'email', 'company', 'role', 'market', 'topic', 'size', 'language', 'message', 'lang']) out[k] = String(b[k] || '').slice(0, 2000);
  try {
    const r = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(out) });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch { return res.status(502).json({ ok: false }); }
}
