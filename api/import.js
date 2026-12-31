/* POST /api/import  {type:'feed', url} | {type:'telegram', channel, q}
   Imports public RSS/podcast feeds and public Telegram channel posts.
   Private Telegram groups/channels cannot be read (no API access). */
const { sendJson, methodNotAllowed, readJsonBody, fetchText, assertPublicUrl, parseFeed, parseTelegram, normalizeChannel } = require('./_lib');

module.exports = async (req, res) => {
  if (methodNotAllowed(req, res, ['POST'])) return;
  try {
    const body = await readJsonBody(req);

    if (body.type === 'feed') {
      const url = assertPublicUrl(body.url || '');
      const xml = await fetchText(url, 20000, { Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' });
      const items = parseFeed(xml.slice(0, 2_000_000), url);
      if (!items.length) return sendJson(res, 422, { ok: false, error: 'No posts/episodes found in that feed. Check the URL and try again.' });
      return sendJson(res, 200, { ok: true, count: items.length, items });
    }

    if (body.type === 'telegram') {
      const channel = normalizeChannel(body.channel || '');
      const html = await fetchText('https://t.me/s/' + channel, 20000);
      let items = parseTelegram(html, channel);
      const keyword = String(body.q || '').trim().toLowerCase();
      if (keyword) {
        const terms = keyword.split(/\s+/);
        items = items.filter((p) => terms.every((t) => (p.title + ' ' + p.description).toLowerCase().includes(t)));
      }
      if (!items.length) return sendJson(res, 422, { ok: false, error: 'No public posts matched' + (keyword ? ' “' + keyword + '”' : '') + ' on @' + channel + '. Private channels cannot be accessed.' });
      return sendJson(res, 200, { ok: true, count: items.length, items });
    }

    return sendJson(res, 400, { ok: false, error: 'Unsupported import type. Use {type:"feed",url} or {type:"telegram",channel,q}.' });
  } catch (e) {
    sendJson(res, 500, { ok: false, error: e.message });
  }
};
