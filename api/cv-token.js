import { getSecret, signToken, isBotUserAgent } from './_token.js';

// Issues a short-lived, HttpOnly download token — but only to a browser that
// actually loaded one of the site's pages (same-site Referer/Origin) and does
// not look like a bot. The homepage's Download CV click calls this first,
// then navigates to /api/download-cv, which verifies the cookie.
export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).end('Method not allowed');
    return;
  }
  if (!getSecret()) {
    res.status(503).end('Download is not configured');
    return;
  }
  const ua = req.headers['user-agent'] || '';
  if (isBotUserAgent(ua)) {
    res.status(403).end('Forbidden');
    return;
  }
  const host = req.headers.host || '';
  const referer = req.headers.referer || req.headers.origin || '';
  if (!referer || !referer.includes(host)) {
    res.status(403).end('Forbidden');
    return;
  }
  const token = signToken();
  res.setHeader(
    'Set-Cookie',
    `cv_dl=${token}; HttpOnly; Secure; SameSite=Lax; Path=/api/; Max-Age=300`,
  );
  res.setHeader('Cache-Control', 'no-store');
  res.status(204).end();
}
