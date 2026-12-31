/* GET /api/proxy?url=<public file URL>
   Streams a free/open file through the backend so the browser can save it
   with the right filename. Personal-use helper: only proxy files you are
   entitled to download (public-domain, open-licence, publisher-free). */
const { UA, applyCors, sendJson, methodNotAllowed, assertPublicUrl } = require('./_lib');

const MAX_BYTES = 25 * 1024 * 1024;

module.exports = async (req, res) => {
  if (methodNotAllowed(req, res, ['GET'])) return;
  try {
    const u = new URL(req.url, 'http://localhost');
    const target = assertPublicUrl(u.searchParams.get('url') || '');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    let resp;
    try {
      resp = await fetch(target, { signal: ctrl.signal, redirect: 'follow', headers: { 'User-Agent': UA } });
    } finally { clearTimeout(timer); }
    if (!resp.ok) return sendJson(res, 502, { ok: false, error: 'Upstream returned HTTP ' + resp.status });

    const len = Number(resp.headers.get('content-length') || 0);
    if (len > MAX_BYTES) return sendJson(res, 413, { ok: false, error: 'File is larger than the 25 MB proxy limit — download it from the source link instead.' });
    const buf = Buffer.from(await resp.arrayBuffer());
    if (buf.length > MAX_BYTES) return sendJson(res, 413, { ok: false, error: 'File is larger than the 25 MB proxy limit — download it from the source link instead.' });

    const name = decodeURIComponent((new URL(target).pathname.split('/').pop() || 'download')).replace(/["\r\n]/g, '') || 'download';
    applyCors(res);
    res.statusCode = 200;
    res.setHeader('Content-Type', resp.headers.get('content-type') || 'application/octet-stream');
    res.setHeader('Content-Disposition', 'attachment; filename="' + name + '"');
    res.setHeader('Content-Length', String(buf.length));
    res.end(buf);
  } catch (e) {
    sendJson(res, 500, { ok: false, error: e.message });
  }
};
