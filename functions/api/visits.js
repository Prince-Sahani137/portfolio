const json = count => new Response(JSON.stringify({ count }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const ready = db => db.prepare('CREATE TABLE IF NOT EXISTS visits (id INTEGER PRIMARY KEY, n INTEGER NOT NULL)').run();

export async function onRequestGet({ env }) {
  await ready(env.DB);
  const row = await env.DB.prepare('SELECT n FROM visits WHERE id = 1').first();
  return json(row?.n ?? 0);
}

export async function onRequestPost({ env }) {
  await ready(env.DB);
  const row = await env.DB.prepare('INSERT INTO visits (id, n) VALUES (1, 1) ON CONFLICT(id) DO UPDATE SET n = n + 1 RETURNING n').first();
  return json(row.n);
}
