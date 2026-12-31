/* Local development server: serves the built index.html + api/ handlers.
   Usage:  npm run build && npm start   then open http://localhost:3000
   On Vercel you do not need this file — api/*.js become serverless
   functions automatically and index.html is served as a static page. */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml'
};

const apiHandlers = {};
for (const name of ['health', 'search', 'import', 'proxy']) {
  try { apiHandlers['/api/' + name] = require('./api/' + name + '.js'); } catch (e) { /* optional */ }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  const handler = apiHandlers[url.pathname];
  if (handler) {
    try { await handler(req, res); }
    catch (e) { if (!res.headersSent) { res.statusCode = 500; res.end(JSON.stringify({ ok: false, error: e.message })); } }
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.statusCode = 405; return res.end('Method not allowed'); }

  let rel = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const allowed = rel === '/index.html' || rel.startsWith('/src/') || rel.startsWith('/data/');
  const file = path.join(ROOT, rel);
  if (!allowed || !file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: false, error: 'Not found: ' + rel + ' (run: python3 build.py)' }));
  }
  res.setHeader('Content-Type', MIME[path.extname(file)] || 'application/octet-stream');
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Rise Index running at http://localhost:' + PORT + '  (API: /api/health)');
});
