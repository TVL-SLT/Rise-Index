/* Rise Index — self-development search engine & personal library
   Standalone, zero-dependency. Optional backend unlocks live discovery. */
const VERSION = '1.0.0';
const STORE_KEY = 'rise_index_v1';
const DB_NAME = 'rise_index_files';
const DB_STORE = 'files';

/* __SEED_DATA__ */
/* __OFFLINE_TEXTS__ */

const ICONS = {
  book:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  audio:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 11V5a4 4 0 0 1 8 0v6"/><circle cx="12" cy="17" r="4"/></svg>',
  podcast:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 13v8"/><path d="M5 10a7 7 0 0 1 14 0"/><path d="M2 10a10 10 0 0 1 4-8"/><path d="M22 10a10 10 0 0 0-4-8"/></svg>',
  video:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
  post:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>',
  community:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  toolkit:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
  course:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
  search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  down:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  ext:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',
  star:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 6.5 7 .9-5.1 4.9 1.3 7L12 17.8 5.8 21.3l1.3-7L2 9.4l7-.9z"/></svg>',
  plus:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
};
const TYPES = ['book','audio','video','post','podcast','community','course','toolkit'];
const TYPE_LABEL = {book:'BOOK',audio:'AUDIO',video:'VIDEO',post:'POST',podcast:'PODCAST',community:'COMMUNITY',course:'COURSE',toolkit:'TOOLKIT'};
const ACCESS_LABEL = {'direct-download':'Direct download','free-stream':'Free to access','official-purchase':'Official source','join':'Join community'};
const COLLECTIONS = [
  {id:'c1',title:'Nigerian Leadership Library',desc:'Sam Adeyemi, LEAP Africa, Fela Durotoye and Nigerian leadership guides.',q:'region:"Nigeria" topic:Leadership',icon:'01'},
  {id:'c2',title:'Free Direct Downloads',desc:'Open-licence and public-domain books plus free Nigerian PDF toolkits you can save right now.',q:'access:download',icon:'02'},
  {id:'c3',title:'Telegram Growth Communities',desc:'Public Nigerian and African founder, no-code and business channels indexed here.',q:'source:telegram',icon:'03'},
  {id:'c4',title:'Audio, Podcasts & Talks',desc:'Nigerian podcasts, leadership conversations and free audio teaching.',q:'type:podcast OR type:audio',icon:'04'},
  {id:'c5',title:'Lagos Founder Playbooks',desc:'Startups, resilience, funding and building businesses in the Nigerian economy.',q:'topic:Entrepreneurship',icon:'05'},
  {id:'c6',title:'Money & Financial Growth',desc:'Personal finance, wealth mindset and investing from African and classic sources.',q:'topic:Money',icon:'06'},
  {id:'c7',title:'Mindset, Habits & Discipline',desc:'Books and talks to build focus, confidence and consistency.',q:'topic:Mindset OR topic:Discipline',icon:'07'},
  {id:'c8',title:'Public-Domain Foundations',desc:'Free classics that shaped modern self-development, readable and downloadable offline.',q:'topic:Classics',icon:'08'}
];

/* ---------- State & storage ---------- */
const defaultState = () => ({
  view:'explore', q:'', facets:{type:[],source:[],region:[],topic:[],access:[]},
  sort:'relevance', saved:[], custom:[], notes:{}, downloads:[],
  theme:'dark', backend:'', liveSources:['archive','openlibrary','gutenberg','telegram']
});
let S = loadState();
let backendOnline = false;
let localFiles = [];

function loadState(){
  try{
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    const d = defaultState();
    return {...d, ...raw, facets:{...d.facets, ...(raw.facets||{})}, liveSources:raw.liveSources||d.liveSources};
  }catch(e){ return defaultState(); }
}
function saveState(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
  catch(e){ toast('Storage is full — export your library as a backup.', 'err'); }
}
function esc(s){ return String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(u){
  if(!u) return '';
  try{ const p = new URL(u, location.href); return /^(https?:|blob:|data:)/.test(p.protocol) ? u : ''; }
  catch(e){ return ''; }
}
function slug(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
function toast(msg, kind=''){
  const w = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast ' + kind; el.textContent = msg;
  w.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='.25s'; setTimeout(()=>el.remove(),260); }, 3600);
}

/* ---------- IndexedDB for local uploaded files ---------- */
function openDB(){
  return new Promise((resolve,reject)=>{
    if(!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
    const r = indexedDB.open(DB_NAME,1);
    r.onupgradeneeded = ()=>{ if(!r.result.objectStoreNames.contains(DB_STORE)) r.result.createObjectStore(DB_STORE,{keyPath:'id'}); };
    r.onsuccess = ()=>resolve(r.result);
    r.onerror = ()=>reject(r.error);
  });
}
async function dbPut(rec){ const db=await openDB(); return new Promise((res,rej)=>{ const t=db.transaction(DB_STORE,'readwrite'); t.objectStore(DB_STORE).put(rec); t.oncomplete=res; t.onerror=()=>rej(t.error); }); }
async function dbAll(){ try{ const db=await openDB(); return await new Promise((res,rej)=>{ const t=db.transaction(DB_STORE,'readonly'); const q=t.objectStore(DB_STORE).getAll(); q.onsuccess=()=>res(q.result||[]); q.onerror=()=>rej(q.error); }); }catch(e){ return []; } }
async function dbDel(id){ const db=await openDB(); return new Promise((res,rej)=>{ const t=db.transaction(DB_STORE,'readwrite'); t.objectStore(DB_STORE).delete(id); t.oncomplete=res; t.onerror=()=>rej(t.error); }); }

function localFileToResource(rec){
  return {
    id:rec.id, title:rec.name.replace(/\.[^.]+$/,''), author:rec.author||'My upload',
    type:rec.kind||'book', source:'My Device (offline)', sourceUrl:'', downloadUrl:'blob:local',
    fileType:(rec.name.split('.').pop()||'FILE').toUpperCase(), region:'My Library',
    topics:rec.topics||['My uploads'], year:new Date(rec.addedAt||Date.now()).getFullYear(),
    access:'direct-download', description:`Saved on this device (${formatBytes(rec.size)}). Available offline from My Library.`,
    language:'English', featured:false, local:true, addedAt:rec.addedAt
  };
}
function formatBytes(n){ if(!n) return '0 B'; const u=['B','KB','MB','GB']; let i=0; while(n>=1024&&i<u.length-1){n/=1024;i++;} return n.toFixed(1)+' '+u[i]; }

function allResources(){
  const map = new Map();
  SEED.forEach(r=>map.set(r.id,r));
  S.custom.forEach(r=>map.set(r.id,r));
  localFiles.forEach(r=>map.set(r.id,r));
  return [...map.values()];
}
function byId(id){ return allResources().find(r=>r.id===id); }

/* ---------- Search engine ---------- */
function parseQuery(raw){
  const q = (raw||'').trim();
  const ops = {type:[],author:[],topic:[],source:[],region:[],access:[],year:[]};
  const terms = [];
  const re = /\b(type|author|topic|source|region|access|year):("([^"]+)"|(\S+))/gi;
  let rest = q.replace(re,(m,key,_q,quoted,word)=>{
    const val = (quoted||word||'').toLowerCase();
    if(key.toLowerCase()==='access' && val==='download') ops.access.push('direct-download');
    else if(key.toLowerCase()==='access' && val==='free') ops.access.push('free-stream');
    else ops[key.toLowerCase()].push(val);
    return ' ';
  });
  if(/\bfree\b/i.test(rest)){ ops.access.push('free-stream','direct-download'); }
  rest = rest.replace(/\bfree\b/gi,' ').replace(/"/g,' ').trim();
  rest.split(/\s+/).forEach(t=>{ const w=t.toLowerCase(); if(t && !['or','and'].includes(w)) terms.push(w); });
  return {ops,terms,raw:q};
}
function matchesParsed(r, p){
  const facets = S.facets;
  if(facets.type.length && !facets.type.includes(r.type)) return false;
  if(facets.region.length && !facets.region.includes(r.region)) return false;
  if(facets.access.length && !facets.access.includes(r.access)) return false;
  if(facets.topic.length && !facets.topic.some(t=>(r.topics||[]).some(x=>x.toLowerCase()===t.toLowerCase()))) return false;
  if(facets.source.length && !facets.source.some(s=>slug(r.source).includes(s))) return false;
  const o = p.ops;
  if(o.type.length && !o.type.includes(r.type)) return false;
  if(o.region.length && !o.region.includes((r.region||'').toLowerCase())) return false;
  if(o.access.length && !o.access.includes(r.access)) return false;
  if(o.author.length && !o.author.some(v=>(r.author||'').toLowerCase().includes(v))) return false;
  if(o.source.length && !o.source.some(v=>(r.source||'').toLowerCase().includes(v))) return false;
  if(o.topic.length && !o.topic.some(v=>(r.topics||[]).some(t=>t.toLowerCase().includes(v)))) return false;
  if(o.year.length && !o.year.some(v=>String(r.year||'').includes(v))) return false;
  if(!p.terms.length) return true;
  const hay = [r.title,r.author,r.source,r.description,r.region,r.type,...(r.topics||[])].join(' ').toLowerCase();
  return p.terms.every(t=>hay.includes(t));
}
function scoreResult(r,p){
  if(!p.terms.length) return 0;
  let s=0;
  const title=(r.title||'').toLowerCase(), author=(r.author||'').toLowerCase(), topics=(r.topics||[]).join(' ').toLowerCase();
  const desc=(r.description||'').toLowerCase();
  p.terms.forEach(t=>{
    if(title.includes(t)) s+=8;
    if(author.includes(t)) s+=5;
    if(topics.includes(t)) s+=4;
    if(desc.includes(t)) s+=2;
  });
  if(r.featured) s+=1;
  return s;
}
function searchResources(list, query){
  const p = parseQuery(query);
  const out = list.filter(r=>matchesParsed(r,p)).map(r=>({r,score:scoreResult(r,p)}));
  if(S.sort==='relevance' && p.terms.length) out.sort((a,b)=>b.score-a.score || (b.r.featured?1:0)-(a.r.featured?1:0));
  else if(S.sort==='newest') out.sort((a,b)=>(b.r.year||0)-(a.r.year||0));
  else if(S.sort==='oldest') out.sort((a,b)=>(a.r.year||9999)-(b.r.year||9999));
  else if(S.sort==='title') out.sort((a,b)=>a.r.title.localeCompare(b.r.title));
  else out.sort((a,b)=>(b.r.featured?1:0)-(a.r.featured?1:0));
  return out.map(x=>x.r);
}
function facetCounts(list){
  const c = {type:{},region:{},access:{},topic:{},source:{}};
  list.forEach(r=>{
    c.type[r.type]=(c.type[r.type]||0)+1;
    c.region[r.region]=(c.region[r.region]||0)+1;
    c.access[r.access]=(c.access[r.access]||0)+1;
    (r.topics||[]).forEach(t=>c.topic[t]=(c.topic[t]||0)+1);
    c.source[r.source]=(c.source[r.source]||0)+1;
  });
  return c;
}

/* ---------- Rendering ---------- */
function renderNav(){
  const savedN = S.saved.length + S.custom.length + localFiles.length;
  const tabs = [
    ['explore','Explore',''],['collections','Collections',''],['library','My Library',savedN?'<span class="badge">'+savedN+'</span>':''],
    ['import','Add / Import',''],['live','Live Discovery','<span class="badge">'+(backendOnline?'ON':'OPT')+'</span>']
  ];
  document.getElementById('nav').innerHTML = tabs.map(([id,label,badge])=>
    `<button class="${S.view===id?'active':''}" data-nav="${id}">${label}${badge}</button>`).join('');
}
function renderMain(){
  renderNav();
  const app = document.getElementById('app');
  if(S.view==='explore') app.innerHTML = renderExplore();
  else if(S.view==='collections') app.innerHTML = renderCollections();
  else if(S.view==='library') app.innerHTML = renderLibrary();
  else if(S.view==='import') app.innerHTML = renderImport();
  else if(S.view==='live') app.innerHTML = renderLive();
}
function renderExplore(){
  const all = allResources();
  const counts = facetCounts(all);
  const results = searchResources(all, S.q);
  const hero = `
  <section class="hero">
    <div class="hero-kicker"><span class="status-dot on"></span> Nigerian & African self-development index</div>
    <h1>Find what will <em>grow</em> you next.</h1>
    <p>A searchable library of books, audios, videos, posts, toolkits and growth communities — mostly by Nigerians — plus everything you import yourself.</p>
    <div class="search-shell">
      <form class="search-box" id="searchForm">
        ${ICONS.search}
        <input id="searchInput" type="search" autocomplete="off" placeholder="Search books, audios, Telegram channels, authors…" value="${esc(S.q)}">
        <span class="kbd">/</span>
        <button class="search-go" type="submit">Search</button>
      </form>
      <div class="hero-hints">
        <span style="font-size:12px;color:var(--faint)">Try:</span>
        ${['Sam Adeyemi','topic:Leadership','type:podcast','source:telegram','access:download','Real Help'].map(h=>`<button class="chip" data-query="${esc(h)}">${esc(h)}</button>`).join('')}
      </div>
    </div>
    <div class="hero-stats">
      <span><b>${all.length}</b> curated resources</span>
      <span><b>${all.filter(r=>r.region==='Nigeria').length}</b> Nigerian</span>
      <span><b>${all.filter(r=>r.region!=='Global').length}</b> African-focused</span>
      <span><b>${all.filter(r=>r.access==='direct-download').length}</b> direct downloads</span>
    </div>
  </section>`;
  const facetsHtml = (title,key,items) => `
    <h3>${title}</h3>
    ${Object.entries(items).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`
      <div class="facet-row ${S.facets[key].includes(k)?'sel':''}" data-facet="${key}" data-val="${esc(k)}">
        <span>${esc(key==='type'?TYPE_LABEL[k]||k.toUpperCase():k)}</span><span class="cnt">${n}</span>
      </div>`).join('')}`;
  const activeChips = Object.entries(S.facets).flatMap(([k,vals])=>vals.map(v=>
    `<span class="active-filter">${esc(k)}: ${esc(v)} <button data-rmfacet="${k}" data-val="${esc(v)}" aria-label="Remove">×</button></span>`)).join('');
  return hero + `<div class="layout">
    <aside class="sidebar">
      ${facetsHtml('Format','type',counts.type)}
      ${facetsHtml('Access','access',counts.access)}
      ${facetsHtml('Region','region',counts.region)}
      ${facetsHtml('Topics','topic',counts.topic)}
      <button class="reset-link" id="clearFacets">Clear all filters</button>
    </aside>
    <section>
      <div class="toolbar">
        <div class="toolbar-title">${results.length} ${results.length===1?'result':'results'} <span class="sub">${S.q?'for “'+esc(S.q)+'”':'across the index'}</span></div>
        <div class="toolbar-right">
          <select class="select" id="sortSel">
            <option value="relevance" ${S.sort==='relevance'?'selected':''}>Sort: Relevance</option>
            <option value="newest" ${S.sort==='newest'?'selected':''}>Newest first</option>
            <option value="oldest" ${S.sort==='oldest'?'selected':''}>Oldest first</option>
            <option value="title" ${S.sort==='title'?'selected':''}>Title A–Z</option>
          </select>
          <button class="btn-secondary btn-sm" id="addQuick">${ICONS.plus} Add resource</button>
        </div>
      </div>
      ${activeChips?`<div class="active-filters">${activeChips}</div>`:''}
      <div class="results">${results.length?results.map(cardHtml).join(''):emptyHtml()}</div>
    </section>
  </div>`;
}
function cardHtml(r){
  const saved = S.saved.includes(r.id);
  const icon = ICONS[r.type] || ICONS.post;
  const primary = r.access==='direct-download'
    ? `<button class="btn-green btn-sm" data-dl="${esc(r.id)}">${ICONS.down} Download${r.fileType?' '+esc(r.fileType):''}</button>`
    : `<a class="btn-secondary btn-sm" href="${esc(safeUrl(r.sourceUrl))}" target="_blank" rel="noopener noreferrer">${ICONS.ext} ${r.access==='join'?'Open community':r.access==='free-stream'?'Open source':'Get from source'}</a>`;
  return `<article class="card">
    <div class="card-top">
      <div class="type-badge type-${esc(r.type)}" title="${esc(r.type)}">${icon}</div>
      <div class="card-head">
        <h3 class="card-title"><button data-detail="${esc(r.id)}">${esc(r.title)}</button></h3>
        <div class="card-meta">
          <b>${esc(r.author||'Unknown')}</b><span class="sep">·</span>
          <span>${esc(r.source)}</span><span class="sep">·</span>
          <span>${esc(r.region)}</span>
          ${r.year?`<span class="sep">·</span><span>${r.year<0?'c. '+Math.abs(r.year):r.year}</span>`:''}
          ${r.fileType?`<span class="sep">·</span><span>${esc(r.fileType)}</span>`:''}
          <span class="access-pill access-${esc(r.access)}">${ACCESS_LABEL[r.access]||esc(r.access)}</span>
        </div>
        <p class="card-desc">${esc(r.description)}</p>
        <div class="card-tags">${(r.topics||[]).slice(0,5).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${r.local?'<span class="tag">Offline file</span>':''}</div>
        <div class="card-actions">
          ${primary}
          <button class="mini-btn ${saved?'saved':''}" data-save="${esc(r.id)}">${ICONS.star} ${saved?'Saved':'Save'}</button>
          <button class="mini-btn" data-detail="${esc(r.id)}">Details</button>
          <span class="spacer"></span>
          ${r.sourceUrl?`<a class="source-link" href="${esc(safeUrl(r.sourceUrl))}" target="_blank" rel="noopener noreferrer">${esc(hostOf(r.sourceUrl))} ${ICONS.ext}</a>`:''}
        </div>
      </div>
    </div>
  </article>`;
}
function hostOf(u){ try{ return new URL(u).hostname.replace(/^www\./,''); }catch(e){ return 'Source'; } }
function emptyHtml(){
  return `<div class="empty"><h3>Nothing matched that search</h3>
    <p>Try simpler keywords, clear a filter, or add the resource yourself. You can also search the live web from the Live Discovery tab.</p>
    <button class="btn-primary" id="clearAllEmpty">Reset search & filters</button></div>`;
}
function renderCollections(){
  return `<div class="panel-head"><div><h2>Curated shelves</h2><p>One click opens a filtered search in the index.</p></div>
    <button class="btn-secondary" data-nav="explore">← Back to Explore</button></div>
    <div class="shelf-grid">${COLLECTIONS.map(c=>`
      <div class="shelf" data-collection="${esc(c.q)}"><div class="shelf-num">${c.icon}</div>
        <h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><div class="shelf-foot">Open shelf →</div>
      </div>`).join('')}</div>`;
}
function renderLibrary(){
  const saved = S.saved.map(byId).filter(Boolean);
  const custom = S.custom;
  const uploads = localFiles.map(localFileToResource);
  const notes = Object.entries(S.notes).filter(([,v])=>v&&v.trim()).map(([id,v])=>({r:byId(id),v})).filter(x=>x.r);
  const tabs = [['saved','Saved ('+saved.length+')'],['custom','My added resources ('+custom.length+')'],['uploads','Offline files ('+uploads.length+')'],['notes','Notes ('+notes.length+')'],['history','Download history ('+S.downloads.length+')']];
  const cur = window._libTab || 'saved';
  let body = '';
  if(cur==='saved') body = saved.length?`<div class="results">${saved.map(cardHtml).join('')}</div>`:blank('No saved resources yet','Click Save on any resource to build your personal reading and listening list.');
  if(cur==='custom') body = custom.length?`<div class="results">${custom.map(cardHtml).join('')}</div>`:blank('No custom resources yet','Use Add / Import to save links, RSS feeds, Telegram posts or notes of your own.');
  if(cur==='uploads') body = uploads.length?`<div class="results">${uploads.map(cardHtml).join('')}</div>`:blank('No offline files yet','Upload PDFs, EPUBs, MP3s, MP4s or text files. They stay on this device and can be re-downloaded anytime, even offline.');
  if(cur==='notes') body = notes.length?notes.map(({r,v})=>`<div class="card"><h3 class="card-title"><button data-detail="${esc(r.id)}">${esc(r.title)}</button></h3><p class="detail-desc" style="white-space:pre-wrap;margin-top:8px">${esc(v)}</p></div>`).join(''):blank('No notes yet','Open any resource’s Details panel to write a personal note.');
  if(cur==='history') body = S.downloads.length?`<div class="card">${S.downloads.slice().reverse().map(d=>`<div style="padding:6px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:10px;font-size:13px"><span>${esc(d.title)}</span><span style="color:var(--faint);white-space:nowrap">${esc(new Date(d.at).toLocaleDateString())}</span></div>`).join('')}</div>`:blank('No downloads logged yet','Downloads you trigger from this browser are listed here for reference.');
  return `<div class="panel-head"><div><h2>My Library</h2><p>Everything you save, add, upload and annotate — stored locally in your browser.</p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn-secondary btn-sm" id="exportLib">Export backup (.json)</button>
      <button class="btn-secondary btn-sm" id="exportMd">Reading list (.md)</button>
    </div></div>
    <div class="tabs">${tabs.map(([k,l])=>`<button class="${cur===k?'active':''}" data-libtab="${k}">${l}</button>`).join('')}</div>
    ${body}`;
}
function blank(title,msg){ return `<div class="empty"><h3>${title}</h3><p>${msg}</p><button class="btn-primary" data-nav="import">Add / Import resources</button></div>`; }

function renderImport(){
  const tab = window._impTab || 'single';
  const tabs = [['single','Add one resource'],['feed','RSS / Podcast feed'],['telegram','Telegram channel'],['bulk','Bulk JSON / CSV'],['file','Upload local file']];
  let body='';
  if(tab==='single') body=`<form id="singleForm" class="form-grid">
    <div class="field full"><label>Title *</label><input name="title" required placeholder="e.g. The Wealth of Nations"></div>
    <div class="field"><label>Author / Creator</label><input name="author" placeholder="e.g. Sam Adeyemi"></div>
    <div class="field"><label>Format</label><select name="type">${TYPES.map(t=>`<option value="${t}">${t}</option>`).join('')}</select></div>
    <div class="field"><label>Source / Platform</label><input name="source" placeholder="e.g. Telegram, YouTube, Personal blog"></div>
    <div class="field"><label>Region</label><select name="region"><option>Nigeria</option><option>Pan-African</option><option>Global</option><option>My Library</option></select></div>
    <div class="field full"><label>Source URL</label><input name="sourceUrl" type="url" placeholder="https://… or https://t.me/s/channel"></div>
    <div class="field"><label>Direct file download URL (optional, only for free/open files you have rights to)</label><input name="downloadUrl" type="url" placeholder="https://…/file.pdf"></div>
    <div class="field"><label>File type</label><select name="fileType"><option value="">None</option><option>PDF</option><option>EPUB</option><option>TXT</option><option>MP3</option><option>MP4</option><option>ZIP</option><option>Other</option></select></div>
    <div class="field"><label>Access</label><select name="access"><option value="free-stream">Free to access</option><option value="direct-download">Direct download</option><option value="official-purchase">Official source / purchase</option><option value="join">Join community</option></select></div>
    <div class="field"><label>Year</label><input name="year" type="number" placeholder="2025"></div>
    <div class="field full"><label>Topics (comma separated)</label><input name="topics" placeholder="Leadership, Mindset, Money"></div>
    <div class="field full"><label>Description / notes</label><textarea name="description" placeholder="What is this resource about?"></textarea></div>
    <div class="field full"><button class="btn-primary" type="submit">${ICONS.plus} Add to my library</button></div>
  </form>`;
  if(tab==='feed') body=`<div class="notice">Paste any public RSS or podcast feed URL. If it contains MP3 enclosures, those episodes become directly downloadable. ${backendOnline?'Your connected backend will parse it for you.':'Without the optional backend, the browser can only read feeds that allow cross-origin requests — connect the backend in Settings for reliable importing.'}</div>
    <form id="feedForm" class="form-grid"><div class="field full"><label>RSS / Podcast feed URL</label><input name="url" type="url" required placeholder="https://example.com/feed/"></div>
    <div class="field full"><button class="btn-primary" type="submit">Import feed</button></div></form>
    <div id="importOutput" style="margin-top:18px"></div>`;
  if(tab==='telegram') body=`<div class="notice">Enter a <b>public</b> Telegram channel username or <code>t.me/s/…</code> link. ${backendOnline?'Your backend can fetch recent public posts and list them with their source links.':'Connect the optional backend in Settings to read public channel posts. Private groups and channels cannot be accessed.'}</div>
    <form id="tgForm" class="form-grid"><div class="field full"><label>Public channel</label><input name="channel" required placeholder="@BirdslipTN or https://t.me/s/BirdslipTN"></div>
    <div class="field"><label>Optional keyword filter</label><input name="q" placeholder="e.g. leadership, PDF, audio"></div>
    <div class="field" style="justify-content:flex-end"><button class="btn-primary" type="submit">Fetch public posts</button></div></form>
    <div id="tgOutput" style="margin-top:18px"></div>`;
  if(tab==='bulk') body=`<div class="notice">Paste a JSON array of resources (same fields as the curated dataset) or a CSV with a header row, then import them all at once. You can also paste a list of plain URLs — one per line — to catalogue them quickly.</div>
    <form id="bulkForm" class="form-grid"><div class="field full"><label>JSON, CSV or one URL per line</label><textarea name="data" style="min-height:180px" required placeholder='[{"title":"My book","author":"…","type":"book","sourceUrl":"https://…"}]'></textarea></div>
    <div class="field full"><button class="btn-primary" type="submit">Bulk import</button></div></form>`;
  if(tab==='file') body=`<div class="notice warn">Files you upload are stored in your browser's IndexedDB on <b>this device only</b>. They remain searchable and downloadable offline from My Library. Use Export Backup to move your library to another device.</div>
    <div class="dropzone" id="dropzone"><b>Drop files here or click to choose</b>PDF, EPUB, TXT, MP3, MP4, DOCX, images — any personal development resource you already own.</div>
    <input type="file" id="fileInput" multiple hidden>
    <div id="fileOutput" style="margin-top:16px"></div>`;
  return `<div class="panel-head"><div><h2>Add / Import</h2><p>Build your automatic library from links, feeds, public channels and your own files.</p></div>
    <button class="btn-secondary" data-nav="explore">← Back to Explore</button></div>
    <div class="tabs">${tabs.map(([k,l])=>`<button class="${tab===k?'active':''}" data-imptab="${k}">${l}</button>`).join('')}</div>${body}`;
}
function renderLive(){
  const handoffs = [
    ['Google','https://www.google.com/search?q='],['YouTube','https://www.youtube.com/results?search_query='],
    ['Internet Archive','https://archive.org/search?query='],['Telegram','https://www.google.com/search?q=site%3At.me+'],
    ['Open Library','https://openlibrary.org/search?q='],['Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=']
  ];
  const sources = [['archive','Internet Archive','Open books, audio & video'],['openlibrary','Open Library','Book metadata & editions'],['gutenberg','Project Gutenberg','Free public-domain ebooks'],['telegram','Public Telegram','Curated channel posts']];
  return `<div class="panel-head"><div><h2>Live Discovery</h2><p>Search beyond the curated index and import what you find in one click.</p></div>
    <span style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted)">
      <span class="status-dot ${backendOnline?'on':'off'}"></span>${backendOnline?'Backend connected':'Backend not connected (optional)'}</span></div>
    <div class="notice ${backendOnline?'':'warn'}">${backendOnline
      ? 'Live search across public open-access catalogues is active. Add a resource to save it permanently into your local library.'
      : 'To enable automatic live searching, deploy the included <code>api/</code> functions to Vercel and paste the deployment URL in Settings. The offline HTML still works fully as a searchable library, and the hand-off buttons below open live web searches instantly.'}</div>
    <h3 style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--faint);margin:0 0 9px">Search the live web right now</h3>
    <div class="web-handoffs">${handoffs.map(([n,base])=>`<a class="btn-secondary btn-sm" data-webbase="${esc(base)}" href="#" target="_blank" rel="noopener noreferrer">${esc(n)} ${ICONS.ext}</a>`).join('')}</div>
    <h3 style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--faint);margin:20px 0 9px">Catalogue search (via backend)</h3>
    <div class="source-grid">${sources.map(([id,name,desc])=>`<div class="source-card ${S.liveSources.includes(id)?'sel':''}" data-livesrc="${id}"><b>${name}</b><span>${desc}</span></div>`).join('')}</div>
    <form class="live-form" id="liveForm"><input id="liveQ" placeholder="e.g. Nigerian leadership, personal development, Sam Adeyemi" value="${esc(S.q)}">
      <button class="btn-primary" type="submit" ${backendOnline?'':'disabled style="opacity:.5"'}>${ICONS.search} Search live catalogues</button></form>
    <div id="liveResults"></div>`;
}

/* ---------- Actions ---------- */
function setView(v){ S.view=v; saveState(); renderMain(); window.scrollTo({top:0,behavior:'smooth'}); }
function toggleSave(id){
  const i = S.saved.indexOf(id);
  if(i>=0){ S.saved.splice(i,1); toast('Removed from Saved'); }
  else { S.saved.push(id); toast('Saved to My Library','ok'); }
  saveState(); renderMain();
}
function downloadBlob(blob, filename){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download=filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 60000);
}
function makeInfoText(r){
  return `${r.title}\n${'='.repeat(r.title.length)}\n\nAuthor: ${r.author||'—'}\nSource: ${r.source}\nFormat: ${r.type.toUpperCase()}${r.fileType?' / '+r.fileType:''}\nRegion: ${r.region}\nTopics: ${(r.topics||[]).join(', ')}\nYear: ${r.year||'—'}\nAccess: ${ACCESS_LABEL[r.access]||r.access}\n\n${r.description||''}\n\nSource link: ${r.sourceUrl||'—'}\nDirect file: ${r.downloadUrl||'—'}\n\nSaved with Rise Index`;
}
async function downloadResource(id, btn){
  const r = byId(id); if(!r) return;
  const fname = slug(r.title) + (r.fileType?'.'+r.fileType.toLowerCase():'.txt');
  // Offline embedded public-domain texts — guaranteed offline download
  if(OFFLINE_TEXTS[id]){
    downloadBlob(new Blob([OFFLINE_TEXTS[id]],{type:'text/plain;charset=utf-8'}), slug(r.title)+'.txt');
    logDownload(r); toast('Downloaded '+slug(r.title)+'.txt','ok'); return;
  }
  // User-uploaded local file
  if(r.local){
    const rec = await dbAll().then(a=>a.find(x=>x.id===id));
    if(rec && rec.blob){ downloadBlob(rec.blob, rec.name); logDownload(r); toast('Downloaded '+rec.name,'ok'); return; }
  }
  if(r.downloadUrl && safeUrl(r.downloadUrl)){
    const url = r.downloadUrl;
    // Try backend proxy first for a genuine file download when available
    if(backendOnline && /^https?:/.test(url)){
      try{
        const p = backendUrl() + '/api/proxy?url=' + encodeURIComponent(url);
        const resp = await fetch(p);
        if(resp.ok){
          const blob = await resp.blob();
          downloadBlob(blob, fname);
          logDownload(r); toast('Downloaded '+fname,'ok'); return;
        }
      }catch(e){ /* fall through to direct link */ }
    }
    if(btn && btn.tagName==='BUTTON'){
      const a = document.createElement('a');
      a.href = safeUrl(url); a.download = fname; a.target='_blank'; a.rel='noopener noreferrer';
      document.body.appendChild(a); a.click(); a.remove();
      logDownload(r);
      toast('Opening/downloading from '+hostOf(url)+' — if it opens in a tab, use Save As or the download button there.');
      return;
    }
    window.open(safeUrl(url),'_blank','noopener,noreferrer');
    logDownload(r); return;
  }
  // Any resource: always offer a downloadable reference card
  downloadBlob(new Blob([makeInfoText(r)],{type:'text/plain;charset=utf-8'}), slug(r.title)+'-resource-info.txt');
  logDownload(r); toast('Saved resource details (.txt) — open the official source for the full item.');
}
function logDownload(r){
  S.downloads.push({id:r.id,title:r.title,at:Date.now()});
  if(S.downloads.length>200) S.downloads=S.downloads.slice(-200);
  saveState();
}
function backendUrl(){ return (S.backend||'').replace(/\/$/,''); }
async function checkBackend(){
  const base = backendUrl();
  if(!base && location.protocol==='file:'){ backendOnline=false; return; }
  try{
    const ctrl = new AbortController(); setTimeout(()=>ctrl.abort(),2500);
    const res = await fetch((base||'')+'/api/health',{signal:ctrl.signal});
    const data = await res.json();
    backendOnline = !!(res.ok && data.ok);
  }catch(e){ backendOnline=false; }
}
function openModal(html){
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('overlay').classList.add('open');
}
function closeModal(){ document.getElementById('overlay').classList.remove('open'); }
function openDetail(id){
  const r = byId(id); if(!r) return;
  const saved = S.saved.includes(id);
  const note = S.notes[id]||'';
  openModal(`<div class="modal-head"><div>
      <span class="access-pill access-${esc(r.access)}">${ACCESS_LABEL[r.access]||esc(r.access)}</span>
      <h2 style="margin-top:8px">${esc(r.title)}</h2>
      <div class="card-meta"><b>${esc(r.author||'Unknown')}</b><span class="sep">·</span>${esc(r.source)}<span class="sep">·</span>${esc(r.region)}</div>
    </div><button class="close" id="modalClose" aria-label="Close">✕</button></div>
    <p class="detail-desc">${esc(r.description||'No description provided.')}</p>
    <div class="detail-meta">${(r.topics||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="detail-links">
      ${r.access==='direct-download'?`<button class="btn-green" data-dl="${esc(id)}">${ICONS.down} Download${r.fileType?' '+esc(r.fileType):''}</button>`:''}
      ${r.sourceUrl?`<a class="btn-secondary" href="${esc(safeUrl(r.sourceUrl))}" target="_blank" rel="noopener noreferrer">${ICONS.ext} Open ${esc(hostOf(r.sourceUrl))}</a>`:''}
      <button class="btn-secondary" data-save="${esc(id)}">${ICONS.star} ${saved?'Saved':'Save to library'}</button>
      <button class="btn-secondary" data-infodl="${esc(id)}">${ICONS.down} Save info card</button>
      ${r.local?`<button class="btn-secondary" data-dellocal="${esc(id)}">Delete local file</button>`:''}
    </div>
    <div class="kv">
      <span>Format</span><span>${esc(TYPE_LABEL[r.type]||r.type)}${r.fileType?' ('+esc(r.fileType)+')':''}</span>
      <span>Year</span><span>${r.year||'—'}</span>
      <span>Language</span><span>${esc(r.language||'English')}</span>
      <span>Source</span><span>${r.sourceUrl?`<a href="${esc(safeUrl(r.sourceUrl))}" target="_blank" rel="noopener noreferrer">${esc(r.sourceUrl)}</a>`:'—'}</span>
      ${r.downloadUrl?`<span>File link</span><span><a href="${esc(safeUrl(r.downloadUrl))}" target="_blank" rel="noopener noreferrer">${esc(r.downloadUrl)}</a></span>`:''}
    </div>
    <div class="field" style="margin-top:18px"><label>Personal note (saved locally)</label>
      <textarea id="detailNote" placeholder="Key takeaways, why you saved this…">${esc(note)}</textarea></div>
    <div style="display:flex;justify-content:flex-end;margin-top:10px"><button class="btn-primary btn-sm" id="saveNote" data-id="${esc(id)}">Save note</button></div>`);
}

/* ---------- Forms & imports ---------- */
function addCustom(rec){
  rec.id = rec.id || ('custom-'+slug(rec.title)+'-'+Date.now().toString(36));
  rec.region = rec.region||'My Library'; rec.language = rec.language||'English';
  rec.topics = Array.isArray(rec.topics)?rec.topics:String(rec.topics||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(!rec.access) rec.access = rec.downloadUrl ? 'direct-download' : 'free-stream';
  const i = S.custom.findIndex(x=>x.id===rec.id);
  if(i>=0) S.custom[i]=rec; else S.custom.unshift(rec);
  saveState(); toast('Added “'+rec.title+'” to My Library','ok');
  return rec;
}
async function handleFile(file){
  const ext = (file.name.split('.').pop()||'').toLowerCase();
  const kind = ['mp3','wav','m4a','ogg','opus'].includes(ext)?'audio':['mp4','webm','mov','mkv'].includes(ext)?'video':['pdf','epub','mobi','azw3','doc','docx'].includes(ext)?'book':'post';
  const id = 'local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  await dbPut({id,name:file.name,size:file.size,type:file.type,kind,blob:file,addedAt:Date.now()});
  localFiles = await dbAll();
  addCustom({id,title:file.name.replace(/\.[^.]+$/,''),author:'My upload',type:kind,source:'My Device (offline)',sourceUrl:'',
    downloadUrl:'blob:local',fileType:ext.toUpperCase(),region:'My Library',topics:['My uploads'],
    year:new Date().getFullYear(),access:'direct-download',description:`Uploaded ${formatBytes(file.size)}. Stored offline on this device.`});
  return id;
}
async function doBackendImport(formData, kind){
  let payload;
  if(kind==='telegram') payload = {type:'telegram', channel:formData.channel, q:formData.q||''};
  else payload = {type:'feed', url:formData.url};
  const res = await fetch(backendUrl()+'/api/import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const data = await res.json();
  if(!res.ok) throw new Error(data.error||'Import failed');
  return data.items||[];
}
function renderImported(items, containerId){
  const el = document.getElementById(containerId); if(!el) return;
  if(!items.length){ el.innerHTML='<div class="notice warn">No items found. Check the URL/channel name and try again.</div>'; return; }
  el.innerHTML = `<div class="notice ok" style="background:var(--green-soft);border-color:color-mix(in srgb,var(--green) 30%,transparent)">Found ${items.length} items. Click Add on any item to save it to your library.</div>` +
    items.map((it,i)=>`<div class="imported-item"><div class="grow"><h4>${esc(it.title||'Untitled')}</h4><p>${esc((it.description||it.sourceUrl||'').slice(0,140))}</p></div>
      <button class="btn-primary btn-sm" data-addimported="${i}">Add</button></div>`).join('');
  window._imported = items;
}
async function doLiveSearch(q){
  const out = document.getElementById('liveResults');
  out.innerHTML = '<div class="notice">Searching public catalogues…</div>';
  try{
    const url = backendUrl()+'/api/search?q='+encodeURIComponent(q)+'&sources='+encodeURIComponent(S.liveSources.join(','));
    const res = await fetch(url); const data = await res.json();
    if(!res.ok) throw new Error(data.error||'Live search failed');
    const items = data.items||[];
    window._imported = items;
    out.innerHTML = items.length
      ? `<div class="toolbar"><div class="toolbar-title">${items.length} live results</div><button class="btn-secondary btn-sm" id="addAllLive">Add all to library</button></div>` +
        items.map((it,i)=>`<div class="imported-item"><div class="grow"><h4>${esc(it.title)}</h4><p>${esc(it.author||'')} · ${esc(it.source||'')} · ${esc(it.access||'')}</p></div>
          ${it.sourceUrl?`<a class="mini-btn" href="${esc(safeUrl(it.sourceUrl))}" target="_blank" rel="noopener noreferrer">Open</a>`:''}
          <button class="btn-primary btn-sm" data-addimported="${i}">Add</button></div>`).join('')
      : '<div class="notice warn">No results returned. Try another keyword or enable more sources.</div>';
  }catch(e){ out.innerHTML='<div class="notice warn">Live search failed: '+esc(e.message)+'</div>'; }
}
function exportBackup(){
  const backup = {app:'Rise Index',version:VERSION,exportedAt:new Date().toISOString(),saved:S.saved,custom:S.custom,notes:S.notes,downloads:S.downloads,theme:S.theme};
  downloadBlob(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}),'rise-index-backup.json');
  toast('Backup downloaded','ok');
}
function exportMarkdown(){
  const items = S.saved.map(byId).filter(Boolean);
  const md = '# My Rise Index Reading List\n\n' + (items.length?items.map(r=>`- **${r.title}** — ${r.author||'Unknown'} (${r.type}, ${r.source})\n  - ${r.sourceUrl||''}`).join('\n'):'_No saved items yet._') + '\n';
  downloadBlob(new Blob([md],{type:'text/markdown;charset=utf-8'}),'rise-index-reading-list.md');
  toast('Reading list downloaded','ok');
}
function openSettings(){
  openModal(`<div class="modal-head"><div><h2>Settings & Backup</h2><p style="color:var(--muted);font-size:13px">Rise Index v${VERSION} · all personal data stays in your browser</p></div>
    <button class="close" id="modalClose">✕</button></div>
    <div class="field" style="margin-bottom:14px"><label>Optional backend URL (Vercel deployment)</label>
      <input id="backendInput" type="url" placeholder="https://your-rise-index.vercel.app" value="${esc(S.backend)}">
      <span style="font-size:12px;color:var(--muted)">Leave blank when hosted on the same domain as the API. Set this when opening the standalone HTML file or GitHub Pages site alongside a separate Vercel backend.</span></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px">
      <button class="btn-primary btn-sm" id="saveBackend">Save & test connection</button>
      <button class="btn-secondary btn-sm" id="exportLibModal">Export backup</button>
      <button class="btn-secondary btn-sm" id="importBackupBtn">Import backup</button>
      <input type="file" id="importBackupFile" accept=".json" hidden>
    </div>
    <div class="notice">Rise Index only links to legitimate, free and official sources. Direct downloads are provided for public-domain, open-licence, publisher-free and your own uploaded files. Copyrighted books and courses link to their official store or library lending page. Private Telegram groups, paywalls and DRM are never bypassed.</div>`);
}

/* ---------- Event delegation ---------- */
document.addEventListener('click', async (e)=>{
  const t = e.target.closest('[data-nav],[data-query],[data-facet],[data-rmfacet],[data-sort],[data-detail],[data-save],[data-dl],[data-infodl],[data-dellocal],[data-collection],[data-libtab],[data-imptab],[data-livesrc],[data-addimported],[data-webbase],#clearFacets,#clearAllEmpty,#addQuick,#exportLib,#exportMd,#modalClose,#saveBackend,#exportLibModal,#importBackupBtn');
  if(!t) return;
  if(t.id==='modalClose'){ closeModal(); return; }
  if(t.dataset.nav){ setView(t.dataset.nav); return; }
  if(t.dataset.query){
    if(t.dataset.query.includes(' OR ')){ S.facets={type:[],source:[],region:[],topic:[],access:[]}; S.q=t.dataset.query; }
    else { S.q=t.dataset.query; }
    renderMain(); return;
  }
  if(t.dataset.facet){
    const k=t.dataset.facet, v=t.dataset.val, arr=S.facets[k];
    const i=arr.indexOf(v); if(i>=0) arr.splice(i,1); else arr.push(v);
    saveState(); renderMain(); return;
  }
  if(t.dataset.rmfacet){
    const arr=S.facets[t.dataset.rmfacet]; const i=arr.indexOf(t.dataset.val); if(i>=0) arr.splice(i,1);
    saveState(); renderMain(); return;
  }
  if(t.id==='clearFacets'||t.id==='clearAllEmpty'){
    S.facets={type:[],source:[],region:[],topic:[],access:[]}; if(t.id==='clearAllEmpty') S.q='';
    saveState(); renderMain(); return;
  }
  if(t.dataset.detail){ openDetail(t.dataset.detail); return; }
  if(t.dataset.save){ toggleSave(t.dataset.save); if(document.getElementById('overlay').classList.contains('open')) openDetail(t.dataset.save); return; }
  if(t.dataset.dl){ await downloadResource(t.dataset.dl, t); return; }
  if(t.dataset.infodl){ const r=byId(t.dataset.infodl); if(r){ downloadBlob(new Blob([makeInfoText(r)],{type:'text/plain;charset=utf-8'}),slug(r.title)+'-resource-info.txt'); toast('Info card downloaded','ok'); } return; }
  if(t.dataset.dellocal){
    await dbDel(t.dataset.dellocal); S.custom=S.custom.filter(x=>x.id!==t.dataset.dellocal); S.saved=S.saved.filter(x=>x!==t.dataset.dellocal);
    localFiles=await dbAll(); saveState(); closeModal(); renderMain(); toast('Local file deleted'); return;
  }
  if(t.dataset.collection){
    S.view='explore'; S.q=t.dataset.collection; S.facets={type:[],source:[],region:[],topic:[],access:[]};
    saveState(); renderMain(); window.scrollTo({top:0,behavior:'smooth'}); return;
  }
  if(t.dataset.libtab){ window._libTab=t.dataset.libtab; renderMain(); return; }
  if(t.dataset.imptab){ window._impTab=t.dataset.imptab; renderMain(); return; }
  if(t.dataset.livesrc){
    const i=S.liveSources.indexOf(t.dataset.livesrc); if(i>=0) S.liveSources.splice(i,1); else S.liveSources.push(t.dataset.livesrc);
    saveState(); renderMain(); return;
  }
  if(t.dataset.addimported && window._imported){
    const it = window._imported[Number(t.dataset.addimported)];
    if(it){ addCustom({...it, id:undefined}); t.textContent='Added ✓'; t.disabled=true; }
    return;
  }
  if(t.dataset.webbase){
    const q = document.getElementById('liveQ')?.value || S.q || 'Nigerian personal development';
    t.href = t.dataset.webbase + encodeURIComponent(q); return;
  }
  if(t.id==='addQuick'){ setView('import'); return; }
  if(t.id==='exportLib'){ exportBackup(); return; }
  if(t.id==='exportMd'){ exportMarkdown(); return; }
  if(t.id==='exportLibModal'){ exportBackup(); return; }
  if(t.id==='importBackupBtn'){ document.getElementById('importBackupFile').click(); return; }
  if(t.id==='saveBackend'){
    S.backend = document.getElementById('backendInput').value.trim();
    saveState(); await checkBackend(); renderMain(); openSettings();
    toast(backendOnline?'Backend connected — Live Discovery enabled':'No backend reachable at that URL','good');
    return;
  }
});
document.addEventListener('submit', async (e)=>{
  const f = e.target;
  if(f.id==='searchForm'){
    e.preventDefault(); S.q = document.getElementById('searchInput').value.trim(); saveState(); renderMain(); return;
  }
  if(f.id==='singleForm'){
    e.preventDefault(); const d = Object.fromEntries(new FormData(f));
    if(d.year) d.year = Number(d.year);
    if(d.downloadUrl) d.access='direct-download';
    addCustom(d); f.reset(); setView('library'); window._libTab='custom'; renderMain(); return;
  }
  if(f.id==='feedForm'||f.id==='tgForm'){
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if(!backendOnline){ toast('Connect the optional backend in Settings to import feeds and Telegram channels','err'); return; }
    try{
      const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Working…';
      const items = await doBackendImport(d, f.id==='tgForm'?'telegram':'feed');
      renderImported(items, f.id==='tgForm'?'tgOutput':'importOutput');
      btn.disabled=false; btn.textContent=f.id==='tgForm'?'Fetch public posts':'Import feed';
    }catch(err){ toast(err.message,'err'); f.querySelector('button[type=submit]').disabled=false; }
    return;
  }
  if(f.id==='bulkForm'){
    e.preventDefault();
    const raw = f.data.value.trim(); let items=[];
    try{
      if(raw.startsWith('[')||raw.startsWith('{')){ const j=JSON.parse(raw); items=Array.isArray(j)?j:[j]; }
      else if(raw.includes('http') && raw.split('\n').every(l=>/^https?:\/\//.test(l.trim()))){
        items = raw.split('\n').map(u=>u.trim()).filter(Boolean).map(u=>({title:hostOf(u),source:hostOf(u),sourceUrl:u,type:'post',description:'Imported URL',topics:['Imported']}));
      } else {
        const lines=raw.split(/\r?\n/).filter(Boolean), head=lines.shift().split(',').map(s=>s.trim());
        items = lines.map(l=>{ const vals=l.split(',').map(s=>s.trim().replace(/^"|"$/g,'')); const o={}; head.forEach((k,i)=>o[k]=vals[i]); return o; });
      }
      items.forEach(addCustom);
      toast('Imported '+items.length+' resources','ok'); setView('library'); window._libTab='custom'; renderMain();
    }catch(err){ toast('Could not parse input: '+err.message,'err'); }
    return;
  }
  if(f.id==='liveForm'){
    e.preventDefault(); if(!backendOnline) return;
    doLiveSearch(document.getElementById('liveQ').value.trim()); return;
  }
});
document.addEventListener('change', async (e)=>{
  if(e.target.id==='sortSel'){ S.sort=e.target.value; saveState(); renderMain(); }
  if(e.target.id==='fileInput'){
    const files=[...e.target.files];
    for(const file of files) await handleFile(file);
    const out=document.getElementById('fileOutput');
    if(out) out.innerHTML=`<div class="notice ok" style="background:var(--green-soft);border-color:color-mix(in srgb,var(--green) 30%,transparent)">Saved ${files.length} file(s) offline on this device. Find them in My Library → Offline files.</div>`;
    toast('Uploaded '+files.length+' file(s)','ok');
  }
  if(e.target.id==='importBackupFile'){
    const file=e.target.files[0]; if(!file) return;
    try{
      const d=JSON.parse(await file.text());
      if(d.saved) S.saved=d.saved; if(d.custom) S.custom=d.custom; if(d.notes) S.notes=d.notes;
      if(d.downloads) S.downloads=d.downloads; if(d.theme) S.theme=d.theme;
      saveState(); closeModal(); applyTheme(); renderMain(); toast('Backup restored','ok');
    }catch(err){ toast('Invalid backup file','err'); }
  }
});
document.addEventListener('keydown',(e)=>{
  if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.getElementById('overlay').classList.contains('open')){
    const inp=document.getElementById('searchInput'); if(inp){ e.preventDefault(); inp.focus(); }
  }
  if(e.key==='Escape') closeModal();
  if((e.key==='s'||e.key==='S') && (e.metaKey||e.ctrlKey)){ e.preventDefault(); exportBackup(); }
});
document.getElementById('overlay').addEventListener('click',(e)=>{ if(e.target.id==='overlay') closeModal(); });
document.getElementById('themeBtn').addEventListener('click',()=>{ S.theme = S.theme==='dark'?'light':'dark'; saveState(); applyTheme(); });
document.getElementById('settingsBtn').addEventListener('click',openSettings);
function applyTheme(){ document.documentElement.setAttribute('data-theme',S.theme); document.getElementById('themeBtn').textContent = S.theme==='dark'?'☀':'☾'; }

/* Dropzone */
document.addEventListener('dragover', e=>{ const z=document.getElementById('dropzone'); if(z){ e.preventDefault(); z.classList.add('drag'); } });
document.addEventListener('dragleave', e=>{ const z=document.getElementById('dropzone'); if(z && !z.contains(e.relatedTarget)) z.classList.remove('drag'); });
document.addEventListener('drop', async e=>{
  const z=document.getElementById('dropzone'); if(!z) return;
  e.preventDefault(); z.classList.remove('drag');
  const files=[...e.dataTransfer.files];
  for(const file of files) await handleFile(file);
  const out=document.getElementById('fileOutput');
  if(out) out.innerHTML=`<div class="notice ok" style="background:var(--green-soft);border-color:color-mix(in srgb,var(--green) 30%,transparent)">Saved ${files.length} file(s) offline.</div>`;
  toast('Uploaded '+files.length+' file(s)','ok');
});
document.addEventListener('click',(e)=>{ if(e.target.closest('#dropzone')) document.getElementById('fileInput').click(); });
document.addEventListener('click',async(e)=>{
  if(e.target.id==='saveNote'){
    const id=e.target.dataset.id; S.notes[id]=document.getElementById('detailNote').value; saveState(); toast('Note saved','ok');
  }
  if(e.target.id==='addAllLive' && window._imported){
    window._imported.forEach(it=>addCustom({...it,id:undefined}));
    toast('Added all results to My Library','ok');
  }
});

/* ---------- Boot ---------- */
(async function boot(){
  applyTheme();
  localFiles = await dbAll();
  await checkBackend();
  renderMain();
})();
