// Marketing: one email's numbers, the holiday hours email a day after it left. The page is the app's
// (frontend/src/pages/marketing/EmailReport.jsx, EmailSummary.jsx; the Docs' "A marketing email's
// numbers"): under the title when it left, who it went to and how many ("Tue, Dec 15 at 9:00 AM ·
// Guests · 1,086 people"), six figures (Delivered, Opened (about), Clicked, Orders after, Unsubscribed,
// Bounced), View email · Use again · Export, the tabs All · Clicked · Opened · Not opened · Bounced, a
// row a person with Joined from, Opened, Clicked (the link they pressed) and Ordered after; the Summary
// column: First 48 hours (opens and clicks), What they clicked (a bar a link) and Who clicked, by
// where they joined. Orders after counts orders made through Fork in the 7 days after (here surprise
// bags paid with the same address: Sam's two pastry bags are the $13.49 of the surprise bags story).
// Amounts show to an owner or a job that sees sales.
const { page } = require('../kit.cjs')

const FIGS = [
  ['1,071', 'Delivered'],
  ['48%', 'Opened (about)'],
  ['9.6%', 'Clicked'],
  ['12 · $114', 'Orders after'],
  ['3', 'Unsubscribed'],
  ['15', 'Bounced'],
]

const PEOPLE = [
  { n: 'Sam Ortiz', tone: 'blue', from: 'Surprise bag checkout', opened: '9:14 AM', clicked: 'See the holiday menu', orders: '1 · $13.49' },
  { n: 'Priya Nair', tone: 'violet', from: 'Get updates', opened: '9:02 AM', clicked: 'Get directions', orders: '–' },
  { n: 'Leah Park', tone: 'amber', from: 'Surprise bag checkout', opened: '11:40 AM', clicked: 'See the holiday menu', orders: '1 · $7.49' },
  { n: 'Omar Khalil', tone: 'green', from: 'Wi-Fi', opened: '12:05 PM', clicked: '–', orders: '–' },
  { n: 'Dana Ruiz', tone: 'red', from: 'Wi-Fi', opened: '–', clicked: '–', orders: '–' },
]

const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

// First 48 hours: opens and clicks in steps of two hours, as the report's series.
const opens = [0, 210, 118, 64, 38, 22, 14, 9, 6, 4, 3, 6, 9, 5, 3, 2, 1, 1, 1, 0, 1, 0, 0, 0]
const clicks = [0, 41, 24, 12, 8, 5, 3, 2, 1, 1, 1, 1, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]
const chart = (() => {
  const w = 360
  const h = 120
  const max = 220
  const x = (i) => (i / (opens.length - 1)) * w
  const y = (v) => h - (v / max) * h
  const line = (vals) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
  const area = (vals) => `${line(vals)} L${w} ${h} L0 ${h} Z`
  return `<svg viewBox="0 -6 ${w} ${h + 30}" width="100%" style="display:block">
    ${[0, 0.5, 1].map((t) => `<line x1="0" x2="${w}" y1="${(h * t).toFixed(1)}" y2="${(h * t).toFixed(1)}" stroke="#EEECE8" stroke-width="1.5"/>`).join('')}
    <path d="${area(opens)}" fill="#2563EB" opacity="0.12"/>
    <path d="${line(opens)}" fill="none" stroke="#2563EB" stroke-width="3" stroke-linejoin="round"/>
    <path d="${area(clicks)}" fill="#10B981" opacity="0.14"/>
    <path d="${line(clicks)}" fill="none" stroke="#10B981" stroke-width="3" stroke-linejoin="round"/>
    <text x="0" y="${h + 22}" font-family="Bricolage" font-size="13" fill="#A8A39D">9 AM Tue</text>
    <text x="${w / 2}" y="${h + 22}" text-anchor="middle" font-family="Bricolage" font-size="13" fill="#A8A39D">Wed</text>
    <text x="${w}" y="${h + 22}" text-anchor="end" font-family="Bricolage" font-size="13" fill="#A8A39D">Thu</text>
  </svg>`
})()

const LINKS = [
  ['See the holiday menu', 71],
  ['Get directions', 38],
  ['Instagram', 9],
]

const SOURCES = [
  ['Wi-Fi', 44, '#2563EB'],
  ['Surprise bag checkout', 31, '#F59E0B'],
  ['Get updates', 28, '#7C3AED'],
]

const donut = (() => {
  const total = SOURCES.reduce((sum, s) => sum + s[1], 0)
  const r = 34
  const c = 2 * Math.PI * r
  let at = 0
  return `<svg viewBox="0 0 92 92" width="92" height="92" style="display:block;flex-shrink:0;transform:rotate(-90deg)">
    ${SOURCES.map(([, n, color]) => {
      const len = (n / total) * c
      const seg = `<circle cx="46" cy="46" r="${r}" fill="none" stroke="${color}" stroke-width="16" stroke-dasharray="${(len - 2).toFixed(1)} ${(c - len + 2).toFixed(1)}" stroke-dashoffset="${(-at).toFixed(1)}"/>`
      at += len
      return seg
    }).join('')}
  </svg>`
})()

const body = `
<div class="card report" style="left:50px;top:88px;width:852px;padding:28px 32px 10px">
  <div class="r-top">
    <div>
      <div class="title">Holiday hours</div>
      <div class="sub" style="font-size:17px">Tue, Dec 15 at 9:00 AM · Guests · 1,086 people</div>
    </div>
    <div class="r-acts"><span>View email</span><span>Use again</span></div>
  </div>
  <div class="figs">${FIGS.map(([v, l]) => `<div class="fig"><b>${v}</b><small>${l}</small></div>`).join('')}</div>
  <div class="tabs"><span class="on">All</span><span>Clicked</span><span>Opened</span><span>Not opened</span><span>Bounced</span></div>
  <div class="thead"><span>Contact</span><span>Joined from</span><span>Opened</span><span>Clicked</span><span class="r">Ordered after</span></div>
  ${PEOPLE.map(
    (p) => `
  <div class="p-row">
    <span class="who"><span class="avatar ${p.tone}" style="width:38px;height:38px;font-size:14px">${initials(p.n)}</span><b>${p.n}</b></span>
    <span class="dim">${p.from}</span>
    <span>${p.opened}</span>
    <span class="${p.clicked === '–' ? 'dim' : 'link'}">${p.clicked}</span>
    <span class="r ${p.orders === '–' ? 'dim' : 'strong'}">${p.orders}</span>
  </div>`,
  ).join('')}
</div>

<div class="card summary" style="left:930px;top:88px;width:420px;padding:26px 30px 24px">
  <div class="s-title">Summary</div>
  <div class="s-h">First 48 hours</div>
  <div class="legend"><span><i style="background:#2563EB"></i>Opened</span><span><i style="background:#10B981"></i>Clicked</span></div>
  ${chart}
  <div class="s-h" style="margin-top:14px">What they clicked</div>
  ${LINKS.map(([l, n]) => `<div class="bar"><div class="bar-top"><span>${l}</span><b>${n}</b></div><div class="track"><i style="width:${(n / 71) * 100}%"></i></div></div>`).join('')}
  <div class="s-h" style="margin-top:16px">Who clicked, by where they joined</div>
  <div class="src">
    ${donut}
    <div class="src-list">${SOURCES.map(([l, n, color]) => `<div><i style="background:${color}"></i><span>${l}</span><b>${n}</b></div>`).join('')}</div>
  </div>
</div>
`

const css = `
.r-top { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; }
.r-acts { display:flex; gap:8px; }
.r-acts span { height:40px; padding:0 16px; border-radius:99px; border:1.5px solid var(--warm-200); display:inline-flex; align-items:center; font-size:15.5px; font-weight:600; }
.figs { margin-top:20px; display:grid; grid-template-columns:repeat(6, 1fr); border:1.5px solid var(--hair); border-radius:18px; }
.fig { padding:14px 14px 12px; border-left:1.5px solid var(--hair); }
.fig:first-child { border-left:0; }
.fig b { display:block; font-size:24px; font-weight:680; letter-spacing:-0.01em; white-space:nowrap; }
.fig small { display:block; margin-top:2px; font-size:14px; color:var(--muted); white-space:nowrap; }
.tabs { margin-top:18px; display:flex; gap:6px; }
.tabs span { height:34px; padding:0 13px; border-radius:99px; display:inline-flex; align-items:center; font-size:15px; font-weight:580; color:#59554F; border:1.5px solid var(--warm-200); }
.tabs span.on { background:var(--ink); color:#fff; border-color:var(--ink); }
.thead, .p-row { display:grid; grid-template-columns:1.15fr 1.45fr 0.75fr 1.35fr 0.9fr; gap:12px; align-items:center; }
.thead { margin-top:14px; padding-bottom:8px; border-bottom:1.5px solid var(--hair); font-size:14px; font-weight:600; color:var(--faint); }
.p-row { padding:11px 0; border-bottom:1.5px solid var(--hair); font-size:16px; color:var(--ink-2); }
.p-row:last-child { border-bottom:0; }
.p-row > span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.who { display:flex; align-items:center; gap:10px; }
.who b { font-weight:600; color:var(--ink); }
.dim { color:var(--muted); }
.link { color:var(--blue-700); font-weight:560; }
.strong { font-weight:650; color:var(--ink); }
.r { text-align:right; }

.s-title { font-size:22px; font-weight:670; }
.s-h { margin-top:16px; font-size:16px; font-weight:640; }
.legend { margin:6px 0 8px; display:flex; gap:16px; font-size:14px; color:var(--muted); }
.legend i, .src-list i { display:inline-block; width:10px; height:10px; border-radius:99px; margin-right:6px; }
.bar { margin-top:10px; }
.bar-top { display:flex; justify-content:space-between; font-size:15px; color:var(--ink-2); }
.bar-top b { font-weight:640; }
.track { margin-top:5px; height:9px; border-radius:99px; background:var(--warm-100); overflow:hidden; }
.track i { display:block; height:100%; border-radius:99px; background:var(--ink); }
.src { margin-top:10px; display:flex; align-items:center; gap:20px; }
.src-list { flex:1; display:flex; flex-direction:column; gap:8px; font-size:15px; }
.src-list div { display:flex; align-items:center; }
.src-list span { flex:1; color:var(--ink-2); }
.src-list b { font-weight:640; }
`

module.exports = () => page('See what each email brought in', body, css)
