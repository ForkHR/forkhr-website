// Locations → Guest pages (Links, then QR codes, until 2026-12-02): Juniper Coffee's guest pages
// with their QR codes, and what one code was pressed for. The list is the web's since the same day
// (frontend/src/pages/link/LinksPage.jsx): "New QR code", a row a location's guest page (a pin tile,
// its name over "3 QR codes · its address", the total) and its QR codes set in under it with a
// corner (a link tile, a filled star for a code that opens the review form, the name over the short
// address or "Opens the Google review form", its count). The second card
// is a code's page (LinkDetailed.jsx): "Last 30 days",
// "Buttons pressed", one row per button with its count; nothing is kept about who.
const { page } = require('../kit.cjs')

const BRAND = '#1F6F5C'
const LINK = '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
const STAR = '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'
const PLUS = '<path d="M12 5v14M5 12h14"/>'
const svgIcon = (paths, { size = 20, stroke = 2.2, fill = 'none' } = {}) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`

const PIN = '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'
const PAGES = [
  {
    name: 'Main St',
    address: '214 Main St',
    codes: [
      { name: 'Counter stand', code: 'k7m2qpx', n: 312, on: true },
      { name: 'Instagram bio', code: 'hb3wd9e', n: 156 },
      { name: 'Receipt QR', code: 'r4vn8tq', n: 88, review: true },
    ],
  },
  { name: 'Harbor St', address: '38 Harbor St', codes: [{ name: 'Window sticker', code: 'p2xs7ta', n: 97 }] },
]

const PRESSES = [
  ['Wi-Fi', 120],
  ['Review us on Google', 64],
  ['Get directions', 38],
  ['We’re hiring', 9],
]

const body = `
<div class="card" style="left:57px;top:132px;width:800px;padding:32px 36px 22px">
  <div style="display:flex;align-items:center;justify-content:space-between">
    <div>
      <div class="title">Guest pages</div>
      <div class="sub" style="font-size:18px">Juniper Coffee · 2 locations</div>
    </div>
    <span class="new">${svgIcon(PLUS, { size: 18, stroke: 2.6 })} New QR code</span>
  </div>
  <div class="thead"><span>Guest page</span><span class="r">Opens · 30 days</span></div>
  ${PAGES.map(
    (pg) => `
  <div class="prow">
    <div class="lname">
      <span class="tile">${svgIcon(PIN, { size: 21 })}</span>
      <div style="min-width:0"><div class="pn">${pg.name}</div><div class="ad">${pg.codes.length} QR code${pg.codes.length === 1 ? '' : 's'} · ${pg.address}</div></div>
    </div>
    <span class="num pnum">${pg.codes.reduce((sum, c) => sum + c.n, 0)}</span>
  </div>
  ${pg.codes.map(
    (r) => `
  <div class="lrow${r.on ? ' on' : ''}">
    <div class="lname">
      <span class="corner"></span>
      <span class="tile sm">${r.review ? svgIcon(STAR, { size: 17, stroke: 1.6, fill: 'currentColor' }) : svgIcon(LINK, { size: 17 })}</span>
      <div style="min-width:0"><div class="nm">${r.name}</div><div class="ad">${r.review ? 'Opens the Google review form' : `app.forkhr.com/l/${r.code}`}</div></div>
    </div>
    <span class="num">${r.n}</span>
  </div>`,
  ).join('')}`,
  ).join('')}
</div>

<div class="card" style="left:900px;top:222px;width:442px;padding:30px 34px 28px">
  <div class="title" style="font-size:27px">Counter stand</div>
  <div class="sub" style="font-size:17px">Main St · last 30 days</div>
  <div class="figs"><div><b>312</b><span>opens</span></div><div><b>298</b><span>by QR code</span></div></div>
  <div class="pl">Buttons pressed</div>
  ${PRESSES.map(
    ([label, n]) => `
  <div class="press">
    <div class="pt"><span>${label}</span><b>${n}</b></div>
    <div class="track"><i style="width:${Math.round((n / 120) * 100)}%"></i></div>
  </div>`,
  ).join('')}
</div>
`

const css = `
.new { height:44px; padding:0 18px 0 14px; border-radius:99px; background:var(--ink); color:#fff; display:inline-flex; align-items:center; gap:8px; font-size:17px; font-weight:650; }
.thead { margin-top:22px; display:grid; grid-template-columns:minmax(0,1fr) 180px; gap:14px; padding:0 0 10px; border-bottom:1.5px solid var(--hair); font-size:15px; font-weight:600; color:var(--faint); }
.thead .r, .num { text-align:right; }
.prow { display:grid; grid-template-columns:minmax(0,1fr) 180px; gap:14px; align-items:center; padding:15px 0; border-bottom:1.5px solid var(--hair); }
.pn { font-size:21px; font-weight:680; line-height:1.2; }
.pnum { font-size:24px; color:var(--ink); }
.lrow { display:grid; grid-template-columns:minmax(0,1fr) 180px; gap:14px; align-items:center; padding:11px 0 11px 22px; border-bottom:1.5px solid var(--hair); }
.lrow:last-child { border-bottom:0; }
.lrow.on { margin:0 -16px; padding:11px 16px 11px 38px; border-radius:18px; background:#F4F2EF; border-bottom-color:transparent; }
.corner { width:14px; height:24px; margin-top:-22px; border-left:1.5px solid var(--hair); border-bottom:1.5px solid var(--hair); border-bottom-left-radius:8px; flex-shrink:0; }
.lrow.on .corner { border-color:#D9D5CF; }
.tile.sm { width:38px; height:38px; border-radius:12px; }
.lname { display:flex; align-items:center; gap:14px; min-width:0; }
.tile { width:46px; height:46px; border-radius:14px; background:var(--warm-100); color:var(--ink-2); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }
.lrow.on .tile { background:#fff; }
.nm { font-size:18px; font-weight:580; line-height:1.2; }
.ad { margin-top:2px; font-size:15px; color:var(--muted); white-space:nowrap; }
.cell { font-size:16px; color:var(--muted); font-weight:500; white-space:nowrap; }
.num { font-size:20px; font-weight:600; color:var(--ink-2); }
.figs { margin-top:18px; display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.figs div { background:#F4F2EF; border-radius:16px; padding:12px 16px; }
.figs b { display:block; font-size:30px; font-weight:680; letter-spacing:-0.01em; line-height:1.1; }
.figs span { font-size:15.5px; color:var(--muted); font-weight:500; }
.pl { margin-top:20px; padding-top:16px; border-top:1.5px solid var(--hair); font-size:16px; font-weight:600; color:var(--muted); }
.press { margin-top:13px; }
.pt { display:flex; justify-content:space-between; align-items:baseline; font-size:18px; font-weight:560; }
.pt b { font-weight:650; color:var(--ink-2); }
.track { margin-top:7px; height:8px; border-radius:99px; background:var(--warm-100); overflow:hidden; }
.track i { display:block; height:100%; border-radius:99px; background:${BRAND}; }
`

module.exports = () => page('Every code, counted', body, css)
