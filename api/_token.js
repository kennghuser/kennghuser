import { createHmac, timingSafeEqual } from 'node:crypto';

const TTL_SECONDS = 300; // token is valid for 5 minutes

export function getSecret() {
  return process.env.CV_TOKEN_SECRET || '';
}

export function signToken(nowSeconds = Math.floor(Date.now() / 1000)) {
  const exp = nowSeconds + TTL_SECONDS;
  const sig = createHmac('sha256', getSecret()).update(String(exp)).digest('hex');
  return `${exp}.${sig}`;
}

export function verifyToken(token, nowSeconds = Math.floor(Date.now() / 1000)) {
  if (!token || typeof token !== 'string') return false;
  const [expStr, sig] = token.split('.');
  const exp = Number(expStr);
  if (!exp || !sig || exp < nowSeconds) return false;
  const expected = createHmac('sha256', getSecret()).update(String(exp)).digest('hex');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const BOT_UA = /bot|crawler|spider|scraper|gptbot|claudebot|ccbot|bytespider|headless|curl|wget|python-requests|python-urllib|go-http-client|java\/|libwww|httpclient/i;

export function isBotUserAgent(ua) {
  return !ua || BOT_UA.test(ua);
}
