import { getSecret, verifyToken, isBotUserAgent } from './_token.js';
import { CV_PDF_BASE64 } from './_cv-data.js';

// Serves the CV PDF only when the request carries a valid, unexpired token
// cookie issued by /api/cv-token. Direct fetches (crawlers, scripts, hot
// links) get a 403 — there is no public static URL for the PDF any more.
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
  const cookies = Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .map((c) => c.trim().split('='))
      .filter((p) => p.length === 2),
  );
  if (!verifyToken(cookies.cv_dl)) {
    res.status(403).end('Forbidden — please use the Download CV button on the site.');
    return;
  }
  const pdf = Buffer.from(CV_PDF_BASE64, 'base64');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Kenn_Vun_Gan_CV.pdf"');
  res.setHeader('Content-Length', pdf.length);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).end(pdf);
}
