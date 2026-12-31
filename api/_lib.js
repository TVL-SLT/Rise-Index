/* Shared helpers for the Rise Index optional backend.
   CommonJS + plain Node req/res so the same handlers run on Vercel
   serverless functions and via the local `node server.js` dev server. */

const UA = 'Mozilla/5.0 (X11; Linux x86_64) RiseIndex/1.0 (+https://github.com/)';

function applyCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
}

function sendJson(res, status, obj) {
  applyCors(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}

function methodNotAllowed(req, res, allowed) {
  if (req.method === 'OPTIONS') { applyCors(res); res.statusCode = 204; return res.end(); }
  if (!allowed.includes(req.method)) { sendJson(res, 405, { ok: false, error: 'Method ' + req.method + ' not allowed' }); return true; }
  return false;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1_000_000) { reject(new Error('Request body too large')); req.destroy(); } });
    req.on('end', () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch (e) { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

async function fetchText(url, timeoutMs = 20000, extra = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: ctrl.signal, redirect: 'follow', headers: { 'User-Agent': UA, ...extra } });
    const text = await resp.text();
    if (!resp.ok) throw new Error('Upstream returned HTTP ' + resp.status + ' for ' + hostOf(url));
    return text;
  } finally { clearTimeout(timer); }
}

/* SSRF guard: only public http(s) hosts may be fetched/proxied. */
function assertPublicUrl(raw) {
  let u;
  try { u = new URL(raw); } catch (e) { throw new Error('Invalid URL'); }
  if (!['http:', 'https:'].includes(u.protocol)) throw new Error('Only http(s) URLs are allowed');
  if (u.username || u.password) throw new Error('URLs with credentials are not allowed');
  const h = u.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  const privateHost =
    h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') ||
    h === '::1' || h === '0.0.0.0' ||
    /^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(h) || /^169\.254\./.test(h) ||
    /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(h);
  if (privateHost) throw new Error('Private or local addresses are not allowed');
  return u.toString();
}

function decodeEntities(s = '') {
  return String(s)
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => { try { return String.fromCharCode(Number(n)); } catch (e) { return ''; } })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => { try { return String.fromCharCode(parseInt(n, 16)); } catch (e) { return ''; } });
}

function stripTags(html = '') {
  return decodeEntities(String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ').trim();
}

function slug(s = '') {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'item';
}

function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'source'; } }

function cdata(s = '') {
  const m = String(s).match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return m ? m[1] : String(s);
}

/* Minimal RSS 2.0 / Atom parser (no dependencies). */
function parseFeed(xml, feedUrl) {
  const items = [];
  const blocks = String(xml).match(/<item[\s\S]*?<\/item>|<entry[\s\S]*?<\/entry>/gi) || [];
  for (const block of blocks.slice(0, 200)) {
    const tag = (name) => {
      const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
      return m ? cdata(m[1]) : '';
    };
    const attrLink = (block.match(/<link[^>]*(?:rel=["']enclosure["'])[^>]*href=["']([^"']+)["']/i) || [])[1] || '';
    const altLink = (block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || [])[1] || '';
    const link = decodeEntities(tag('link') || altLink || tag('guid') || feedUrl);
    const enclosure = attrLink || (block.match(/<enclosure[^>]*url=["']([^"']+)["']/i) || [])[1] || '';
    const encType = (block.match(/<enclosure[^>]*type=["']([^"']+)["']/i) || [])[1] || '';
    const title = stripTags(tag('title')) || 'Untitled feed item';
    const desc = stripTags(tag('description') || tag('summary') || tag('content') || tag('content:encoded') || '');
    const author = stripTags(tag('creator') || tag('author') || tag('dc:creator') || '');
    const dateStr = tag('pubDate') || tag('published') || tag('updated') || '';
    const year = (String(dateStr).match(/\b(19|20)\d{2}\b/) || [''])[0] ? Number((String(dateStr).match(/\b(?:19|20)\d{2}\b/) || [''])[0]) : new Date().getFullYear();
    let type = 'post';
    if (/audio|mp3/i.test(encType) || /\.(mp3|m4a|ogg|opus)(\?|$)/i.test(enclosure)) type = 'audio';
    else if (/video|mp4/i.test(encType) || /\.(mp4|webm|mov)(\?|$)/i.test(enclosure)) type = 'video';
    else if (/application\/pdf/i.test(encType) || /\.pdf(\?|$)/i.test(enclosure)) type = 'book';
    items.push({
      id: 'feed-' + slug(title) + '-' + items.length,
      title, author: author || hostOf(feedUrl), type,
      source: hostOf(feedUrl), sourceUrl: link,
      downloadUrl: decodeEntities(enclosure || ''),
      fileType: type === 'audio' ? 'MP3' : type === 'video' ? 'MP4' : /\.pdf(\?|$)/i.test(enclosure) ? 'PDF' : '',
      region: 'Nigeria', topics: ['Imported'], year,
      access: enclosure ? 'direct-download' : 'free-stream',
      description: desc.slice(0, 400) || 'Imported from RSS feed.',
      language: 'English'
    });
  }
  return items;
}

/* Public Telegram channel preview parser: https://t.me/s/<channel> */
function parseTelegram(html, channel) {
  const posts = [];
  const chunks = String(html).split(/tgme_widget_message_wrap/).slice(1);
  for (const chunk of chunks.slice(0, 60)) {
    const idMatch = chunk.match(/data-post="[^"]*?\/(\d+)"/);
    if (!idMatch) continue;
    const url = 'https://t.me/' + channel + '/' + idMatch[1];
    const textMatch = chunk.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/);
    const text = textMatch ? stripTags(textMatch[1]) : '';
    const views = (chunk.match(/tgme_widget_message_views[^>]*>([\s\S]*?)<\/span>/) || [])[1];
    const title = (text.split(/[.!?\n]/).filter(Boolean)[0] || 'Telegram post').slice(0, 90);
    posts.push({
      id: 'tg-' + channel.toLowerCase() + '-' + idMatch[1],
      title, author: '@' + channel, type: 'post',
      source: 'Telegram — @' + channel, sourceUrl: url,
      downloadUrl: '', fileType: '', region: 'Nigeria', topics: ['Telegram'],
      year: new Date().getFullYear(), access: 'free-stream',
      description: (text || 'Public Telegram post.') + (views ? ' · ' + stripTags(views) + ' views' : ''),
      language: 'English'
    });
  }
  return posts;
}

function normalizeChannel(input) {
  let c = String(input || '').trim();
  c = c.replace(/^https?:\/\/(www\.)?t\.me\/(s\/)?/i, '').replace(/^@/, '').split(/[/?#\s]/)[0];
  if (!/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(c)) throw new Error('Enter a valid public Telegram channel username, e.g. @BirdslipTN');
  return c;
}

module.exports = { UA, applyCors, sendJson, methodNotAllowed, readJsonBody, fetchText, assertPublicUrl, decodeEntities, stripTags, slug, hostOf, parseFeed, parseTelegram, normalizeChannel };
