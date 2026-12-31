const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const ready = db => db.prepare('CREATE TABLE IF NOT EXISTS guestbook_stars (entry_id TEXT NOT NULL, voter TEXT NOT NULL, PRIMARY KEY (entry_id, voter))').run();

/* star counts per note, plus the most starred one */
export async function onRequestGet({ env }) {
  await ready(env.DB);
  const { results } = await env.DB.prepare(
    'SELECT g.id, g.name, g.message, COUNT(*) AS stars FROM guestbook_stars s JOIN guestbook g ON g.id = s.entry_id GROUP BY g.id ORDER BY stars DESC, g.created_at DESC'
  ).all();
  return json({ counts: Object.fromEntries(results.map(r => [r.id, r.stars])), top: results[0] ?? null });
}

/* one star per note per visitor (only a short hash of the IP is stored) */
export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  const id = body?.id == null ? '' : String(body.id);
  if (!id || id.length > 64) return json({ error: 'Invalid request.' }, 400);
  await ready(env.DB);
  if (!await env.DB.prepare('SELECT 1 FROM guestbook WHERE id = ?').bind(id).first()) return json({ error: 'Note not found.' }, 404);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(request.headers.get('CF-Connecting-IP') ?? 'unknown'));
  const voter = [...new Uint8Array(digest)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
  await env.DB.prepare('INSERT OR IGNORE INTO guestbook_stars (entry_id, voter) VALUES (?, ?)').bind(id, voter).run();
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM guestbook_stars WHERE entry_id = ?').bind(id).first();
  return json({ stars: row.n });
}
