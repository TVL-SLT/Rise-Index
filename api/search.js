/* GET /api/search?q=...&sources=archive,openlibrary,gutenberg,telegram
   Live discovery across public open catalogues. Each source is attempted
   independently; failures are reported in `sourceErrors` instead of
   failing the whole request. Results link to the source — direct file
   downloads are only set for known free/public-domain files. */
const { sendJson, methodNotAllowed, fetchText, slug, stripTags, normalizeChannel, parseTelegram } = require('./_lib');

async function searchArchive(q) {
  // Fielded title/creator search gives far more relevant hits than a bare
  // full-text query; fall back to a broad query only if it finds nothing.
  const fielded = /\s/.test(q) ? `title:(${q}) OR creator:(${q})` : `(title:${q} OR creator:${q})`;
  const build = (query) => 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(query) +
    '&fl[]=identifier,title,creator,year,mediatype&rows=15&output=json';
  let data = JSON.parse(await fetchText(build(fielded), 20000, { Accept: 'application/json' }));
  let docs = (data.response && data.response.docs) || [];
  if (docs.length < 3) {
    data = JSON.parse(await fetchText(build(q), 20000, { Accept: 'application/json' }));
    docs = (data.response && data.response.docs) || docs;
  }
  return docs.map((d) => ({
    id: 'live-archive-' + d.identifier,
    title: d.title || d.identifier,
    author: Array.isArray(d.creator) ? d.creator.join(', ') : (d.creator || 'Internet Archive'),
    type: d.mediatype === 'audio' ? 'audio' : d.mediatype === 'video' || d.mediatype === 'movies' ? 'video' : 'book',
    source: 'Internet Archive',
    sourceUrl: 'https://archive.org/details/' + d.identifier,
    downloadUrl: '', fileType: '', region: 'Global', topics: ['Live search'],
    year: Number(d.year) || '', access: 'free-stream',
    description: 'Open catalogue listing on the Internet Archive. Check the item page for streaming, lending or download options.',
    language: 'English'
  }));
}

async function searchOpenLibrary(q) {
  const url = 'https://openlibrary.org/search.json?q=' + encodeURIComponent(q) + '&limit=12&fields=key,title,author_name,first_publish_year';
  const data = JSON.parse(await fetchText(url, 20000, { Accept: 'application/json' }));
  return (data.docs || []).map((d) => ({
    id: 'live-ol-' + slug(d.title),
    title: d.title,
    author: (d.author_name || ['Open Library']).join(', '),
    type: 'book', source: 'Open Library',
    sourceUrl: 'https://openlibrary.org' + d.key,
    downloadUrl: '', fileType: '', region: 'Global', topics: ['Live search'],
    year: d.first_publish_year || '', access: 'free-stream',
    description: 'Catalogue record on Open Library. The work page lists editions, previews, lending and purchase options where available.',
    language: 'English'
  }));
}

async function searchGutenberg(q) {
  // Primary: Gutendex API. Fallback: scrape gutenberg.org search page.
  try {
    const url = 'https://gutendex.com/books?search=' + encodeURIComponent(q);
    const data = JSON.parse(await fetchText(url, 20000, { Accept: 'application/json' }));
    return (data.results || []).slice(0, 12).map((b) => {
      const formats = b.formats || {};
      const epub = formats['application/epub+zip'] || '';
      const txt = formats['text/plain'] && !/charset=iso/.test(formats['text/plain']) ? formats['text/plain'] : '';
      const dl = txt || epub || '';
      return {
        id: 'live-gutenberg-' + b.id,
        title: b.title,
        author: (b.authors || []).map((a) => a.name).join(', ') || 'Project Gutenberg',
        type: 'book', source: 'Project Gutenberg',
        sourceUrl: 'https://www.gutenberg.org/ebooks/' + b.id,
        downloadUrl: dl, fileType: txt ? 'TXT' : epub ? 'EPUB' : '',
        region: 'Global', topics: ['Classics', 'Live search'],
        year: '', access: dl ? 'direct-download' : 'free-stream',
        description: 'Free public-domain ebook. Download the plain-text or EPUB edition supplied by Project Gutenberg.',
        language: (b.languages || ['English'])[0] || 'English'
      };
    });
  } catch (e) {
    const html = await fetchText('https://www.gutenberg.org/ebooks/search/?query=' + encodeURIComponent(q));
    const out = [];
    const seen = new Set();
    const re = /href="\/ebooks\/(\d+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = re.exec(html)) && out.length < 12) {
      const titleM = m[2].match(/<span class="title">([\s\S]*?)<\/span>/i);
      const subM = m[2].match(/<span class="subtitle">([\s\S]*?)<\/span>/i);
      const title = stripTags(titleM ? titleM[1] : m[2]).replace(/\s*[\d,]+\s*downloads$/i, '').trim();
      const author = subM ? stripTags(subM[1]) : 'Project Gutenberg';
      if (!title || seen.has(m[1]) || /^(Book|Next|Previous)/i.test(title)) continue;
      seen.add(m[1]);
      out.push({
        id: 'live-gutenberg-' + m[1], title, author: author || 'Project Gutenberg', type: 'book',
        source: 'Project Gutenberg', sourceUrl: 'https://www.gutenberg.org/ebooks/' + m[1],
        downloadUrl: 'https://www.gutenberg.org/cache/epub/' + m[1] + '/pg' + m[1] + '.txt',
        fileType: 'TXT', region: 'Global', topics: ['Classics', 'Live search'], year: '',
        access: 'direct-download',
        description: 'Free public-domain ebook from Project Gutenberg (plain-text edition).',
        language: 'English'
      });
    }
    if (!out.length) throw e;
    return out;
  }
}

async function searchTelegram(q) {
  // Telegram has no public keyword search; treat the query as a channel name.
  const channel = normalizeChannel(q);
  const html = await fetchText('https://t.me/s/' + channel, 20000);
  const posts = parseTelegram(html, channel);
  if (!posts.length) throw new Error('No public posts found for @' + channel + ' (private or empty channels are not accessible)');
  return posts;
}

async function searchYouTube(q) {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new Error('YouTube live search needs a YOUTUBE_API_KEY environment variable on the backend');
  const url = 'https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=' +
    encodeURIComponent(q + ' personal development') + '&key=' + encodeURIComponent(key);
  const data = JSON.parse(await fetchText(url, 20000, { Accept: 'application/json' }));
  return ((data.items || []).filter((i) => i.id && i.id.videoId)).map((i) => ({
    id: 'live-youtube-' + i.id.videoId,
    title: i.snippet.title, author: i.snippet.channelTitle || 'YouTube',
    type: 'video', source: 'YouTube',
    sourceUrl: 'https://www.youtube.com/watch?v=' + i.id.videoId,
    downloadUrl: '', fileType: '', region: 'Global', topics: ['Live search'],
    year: i.snippet.publishedAt ? Number(i.snippet.publishedAt.slice(0, 4)) : '',
    access: 'free-stream',
    description: stripTags(i.snippet.description || 'Video on YouTube.'),
    language: 'English'
  }));
}

const SOURCES = { archive: searchArchive, openlibrary: searchOpenLibrary, gutenberg: searchGutenberg, telegram: searchTelegram, youtube: searchYouTube };

module.exports = async (req, res) => {
  if (methodNotAllowed(req, res, ['GET'])) return;
  try {
    const u = new URL(req.url, 'http://localhost');
    const q = (u.searchParams.get('q') || '').trim();
    if (!q) return sendJson(res, 400, { ok: false, error: 'Missing search query (?q=...)' });
    const wanted = (u.searchParams.get('sources') || 'archive,openlibrary,gutenberg')
      .split(',').map((s) => s.trim().toLowerCase()).filter((s) => SOURCES[s]);
    const items = [];
    const sourceErrors = {};
    const settled = await Promise.allSettled(wanted.map((s) => SOURCES[s](q)));
    settled.forEach((r, i) => {
      if (r.status === 'fulfilled') items.push(...r.value);
      else sourceErrors[wanted[i]] = String(r.reason && r.reason.message || r.reason).slice(0, 200);
    });
    // De-duplicate by title+author
    const seen = new Set();
    const deduped = items.filter((it) => { const k = (it.title + '|' + it.author).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    sendJson(res, 200, { ok: true, q, count: deduped.length, items: deduped, sourceErrors });
  } catch (e) {
    sendJson(res, 500, { ok: false, error: e.message });
  }
};
