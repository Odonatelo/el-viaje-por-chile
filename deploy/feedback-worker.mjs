const routes = new Set(['tour-maullin-agua-memoria-sabor', 'tour-los-muermos-paraiso-perdido']);
const signals = ['clarity', 'learning', 'navigation'];
const maxBody = 8192;

function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function submit(request, db, tour, origin) {
  if (request.headers.get('Origin') !== origin) return json({ error: 'origin' }, 403);
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return json({ error: 'invalid' }, 415);
  }

  const reader = request.body?.getReader();
  if (!reader) return json({ error: 'invalid' }, 400);
  const decoder = new TextDecoder();
  let raw = '';
  let length = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBody) {
      await reader.cancel();
      return json({ error: 'invalid' }, 413);
    }
    raw += decoder.decode(value, { stream: true });
  }

  let payload;
  try {
    payload = JSON.parse(raw + decoder.decode());
  } catch {
    return json({ error: 'invalid' }, 400);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload) || payload.website) {
    return json({ error: 'invalid' }, 400);
  }
  const { id, rating, comment } = payload;
  const likert = signals.map((key) => payload[key]);
  const validScore = (value) => Number.isInteger(value) && value >= 1 && value <= 5;
  if (typeof id !== 'string' || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id) ||
      (rating !== null && !validScore(rating)) || typeof comment !== 'string' || comment.length > 600 ||
      (likert.some((n) => n !== null) && !likert.every(validScore)) ||
      (!comment.trim() && rating === null && !likert.every(validScore))) {
    return json({ error: 'invalid' }, 400);
  }

  const ip = request.headers.get('CF-Connecting-IP');
  const settings = await db.prepare('SELECT salt FROM feedback_settings WHERE id = 1').first();
  if (!ip || !settings) return json({ error: 'unavailable' }, 503);
  const day = new Date().toISOString().slice(0, 10);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${settings.salt}|${day}|${ip}`));
  const bucket = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const existing = await db.prepare('SELECT tour, bucket FROM guide_feedback WHERE id = ?').bind(id).first();
  if (existing?.tour === tour && existing.bucket === bucket) return json({ saved: true });
  if (existing) return json({ error: 'invalid' }, 400);

  // Count and insert in one statement so concurrent submissions share the same cap.
  const result = await db.prepare(`
    INSERT OR IGNORE INTO guide_feedback (id, tour, day, bucket, rating, clarity, learning, navigation, comment)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?
    WHERE (SELECT COUNT(*) FROM guide_feedback WHERE tour = ? AND day = ? AND bucket = ?) < 5
  `).bind(id, tour, day, bucket, rating, ...likert, comment.trim(), tour, day, bucket).run();
  if (!result.meta.changes) {
    const saved = await db.prepare('SELECT tour, bucket FROM guide_feedback WHERE id = ?').bind(id).first();
    if (saved?.tour === tour && saved.bucket === bucket) return json({ saved: true });
    return json({ error: 'limit' }, 429);
  }
  return json({ saved: true }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/guide-feedback') return env.ASSETS.fetch(request);
    const tour = url.searchParams.get('tour');
    if (!routes.has(tour)) return json({ error: 'route' }, 404);
    if (!env.GUIDE_FEEDBACK) return json({ error: 'unavailable' }, 503);

    try {
      if (request.method === 'POST') return await submit(request, env.GUIDE_FEEDBACK, tour, url.origin);
      if (request.method !== 'GET') return json({ error: 'method' }, 405);
      const result = await env.GUIDE_FEEDBACK.prepare(`
        SELECT id, rating, comment, created_at
        FROM guide_feedback
        WHERE tour = ? AND is_public = 1 AND (rating IS NOT NULL OR comment <> '')
        ORDER BY created_at DESC, id DESC LIMIT 30
      `).bind(tour).all();
      return json({ reviews: result.results });
    } catch (error) {
      console.error('Guide feedback unavailable', error instanceof Error ? error.message : 'unknown error');
      return json({ error: 'unavailable' }, 503);
    }
  },
};
