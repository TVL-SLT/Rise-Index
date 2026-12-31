/* GET /api/health — used by the frontend to detect the optional backend. */
const { sendJson, methodNotAllowed } = require('./_lib');

module.exports = async (req, res) => {
  if (methodNotAllowed(req, res, ['GET'])) return;
  sendJson(res, 200, {
    ok: true,
    app: 'Rise Index backend',
    version: '1.0.0',
    time: new Date().toISOString(),
    features: {
      liveSearch: ['archive', 'openlibrary', 'gutenberg', ...(process.env.YOUTUBE_API_KEY ? ['youtube'] : [])],
      feedImport: true,
      telegramPublicImport: true,
      downloadProxy: true
    }
  });
};
