const forestMessages = 'stop-rio-clarillo-arboretum-huellas';
const forestReports = 'stop-rio-clarillo-arboretum-huellas-reportes';
const routes = new Set(['tour-maullin-agua-memoria-sabor', 'tour-los-muermos-paraiso-perdido', forestMessages]);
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

  const isForest = tour === forestMessages;
  const isForestReport = tour === forestReports;
  if (isForest) {
    // The rating column identifies the theme (1–4) in this isolated message wall.
    // Reject URLs, contact details and controls; all public text is rendered as plain text.
    const message = comment.trim();
    if (message.length < 10 || message.length > 240 || !Number.isInteger(rating) || rating < 1 || rating > 4 ||
        likert.some((n) => n !== null) || /https?:|www\.|@|\b(?:\d[\s()+.-]*){7,}|[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/iu.test(message)) {
      return json({ error: 'invalid' }, 400);
    }
  }
  if (isForestReport) {
    if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(comment) || rating !== null || likert.some((n) => n !== null)) {
      return json({ error: 'invalid' }, 400);
    }
    const target = await db.prepare('SELECT id FROM guide_feedback WHERE id = ? AND tour = ?').bind(comment, forestMessages).first();
    if (!target) return json({ error: 'invalid' }, 400);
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

  if (isForestReport) {
    // Reuse the existing private D1 store. One report per daily origin bucket and message.
    const report = await db.prepare(`
      INSERT OR IGNORE INTO guide_feedback (id, tour, day, bucket, rating, clarity, learning, navigation, comment, is_public)
      SELECT ?, ?, ?, ?, NULL, NULL, NULL, NULL, ?, 0
      WHERE NOT EXISTS (SELECT 1 FROM guide_feedback WHERE tour = ? AND day = ? AND bucket = ? AND comment = ?)
        AND (SELECT COUNT(*) FROM guide_feedback WHERE tour = ? AND day = ? AND bucket = ?) < 5
    `).bind(id, tour, day, bucket, comment, tour, day, bucket, comment, tour, day, bucket).run();
    if (!report.meta.changes) {
      const duplicate = await db.prepare('SELECT id FROM guide_feedback WHERE tour = ? AND day = ? AND bucket = ? AND comment = ?').bind(tour, day, bucket, comment).first();
      if (!duplicate) return json({ error: 'limit' }, 429);
    }
    // Two distinct rate-limit buckets hide a reported message for manual review.
    await db.prepare(`
      UPDATE guide_feedback SET is_public = 0
      WHERE id = ? AND tour = ? AND (
        SELECT COUNT(DISTINCT bucket) FROM guide_feedback WHERE tour = ? AND comment = ?
      ) >= 2
    `).bind(comment, forestMessages, forestReports, comment).run();
    return json({ saved: true }, report.meta.changes ? 201 : 200);
  }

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
      const action = url.searchParams.get('action');
      if (action === 'report' && tour === forestMessages && request.method === 'POST') {
        return await submit(request, env.GUIDE_FEEDBACK, forestReports, url.origin);
      }
      if (action) return json({ error: 'invalid' }, 400);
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
