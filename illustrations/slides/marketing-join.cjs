// Marketing: Sam Ortiz scans the window table's code at Juniper Coffee's Main St, gives an email for the
// Wi-Fi password and lands in Contacts. The phone draws the location page's Wi-Fi sheet as the API draws
// it when the piece asks for an email first (backend/utils/linkPageHtml.js: the sheet titled with the
// piece's label, "Enter your email to see the password for {network}.", the box with "Show password",
// "{business} will email you news and offers. Unsubscribe any time.", "Skip and show the password" while
// the email is not required). The card is Marketing → Contacts (frontend/src/pages/marketing): the tabs
// All · Guests · Wholesale · Storefront · Vendors, each row the name over the email, the source line
// ("Wi-Fi · Window table", the QR code's name), the kind and Subscribed in the success tone.
const { page } = require('../kit.cjs')

const BRAND = '#1F6F5C'

// A small drawn QR code (decorative), as locations-counter draws it.
const qr = (x, y, size, ink = '#1B1A19') => {
  const n = 13
  const c = size / n
  let seed = 41
  const cells = []
  for (let i = 0; i < n * n; i += 1) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    const cx = i % n
    const cy = Math.floor(i / n)
    const inFinder = (cx < 4 && cy < 4) || (cx > n - 5 && cy < 4) || (cx < 4 && cy > n - 5)
    if (seed % 5 < 2 && !inFinder) cells.push(`<rect x="${(cx * c).toFixed(2)}" y="${(cy * c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}"/>`)
  }
  const finder = (fx, fy) => `<rect x="${fx * c}" y="${fy * c}" width="${c * 3}" height="${c * 3}"/><rect x="${(fx + 0.6) * c}" y="${(fy + 0.6) * c}" width="${c * 1.8}" height="${c * 1.8}" fill="#fff"/><rect x="${(fx + 1) * c}" y="${(fy + 1) * c}" width="${c}" height="${c}"/>`
  return `<g transform="translate(${x} ${y})" fill="${ink}"><rect width="${size}" height="${size}" fill="#fff"/>${cells.join('')}${finder(0, 0)}${finder(n - 3, 0)}${finder(0, n - 3)}</g>`
}

const scene = `
<svg viewBox="0 0 640 628" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#CFE3EC"/>
      <stop offset="1" stop-color="#EEF3EC"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FFF4C9" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#FFF4C9" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="640" height="628" fill="#EAE4DD"/>

  <!-- The front window: the street outside -->
  <rect x="0" y="0" width="640" height="372" fill="url(#sky)"/>
  <circle cx="520" cy="70" r="110" fill="url(#sun)"/>
  <g fill="#BFCFC7">
    <rect x="18" y="128" width="120" height="244"/><rect x="148" y="96" width="96" height="276"/>
    <rect x="390" y="150" width="112" height="222"/><rect x="512" y="112" width="128" height="260"/>
  </g>
  <g fill="#E1EAE5">
    ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${32 + c * 34}" y="${150 + r * 46}" width="22" height="28" rx="2"/>`).join('')).join('')}
    ${[0, 1, 2, 3, 4].map((r) => [0, 1].map((c) => `<rect x="${164 + c * 40}" y="${116 + r * 46}" width="26" height="30" rx="2"/>`).join('')).join('')}
    ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${528 + c * 36}" y="${136 + r * 52}" width="22" height="32" rx="2"/>`).join('')).join('')}
  </g>
  <!-- A tree on the sidewalk -->
  <rect x="300" y="230" width="12" height="142" fill="#8C7660"/>
  <circle cx="306" cy="206" r="62" fill="#9DBE9E"/><circle cx="270" cy="232" r="40" fill="#8DB18F"/><circle cx="344" cy="228" r="44" fill="#A9C8A8"/>
  <!-- Window frame and the café's name in gold letters, seen from inside -->
  <rect x="0" y="0" width="640" height="16" fill="#2D2926"/>
  <rect x="312" y="0" width="16" height="372" fill="#2D2926"/>
  <rect x="0" y="364" width="640" height="16" fill="#2D2926"/>
  <text x="160" y="72" text-anchor="middle" font-family="Bricolage" font-size="30" font-weight="700" fill="#D4A017" opacity="0.7" transform="scale(-1 1) translate(-320 0)">JUNIPER</text>

  <!-- The window ledge where people sit -->
  <rect x="0" y="380" width="640" height="34" fill="#C9B59C"/>
  <rect x="0" y="380" width="640" height="7" fill="#D8C6AE"/>
  <rect x="0" y="414" width="640" height="214" fill="#D9CFC3"/>
  <g stroke="#CDC2B5" stroke-width="3">${Array.from({ length: 14 }, (_, k) => `<path d="M${20 + k * 48} 430 V628"/>`).join('')}</g>

  <!-- Stools under the ledge -->
  <g transform="translate(110 0)"><rect x="-40" y="470" width="80" height="16" rx="8" fill="#2D2926"/><rect x="-36" y="486" width="7" height="142" fill="#3F3A35" transform="rotate(6 -32 486)"/><rect x="29" y="486" width="7" height="142" fill="#3F3A35" transform="rotate(-6 32 486)"/><rect x="-30" y="560" width="60" height="6" rx="3" fill="#3F3A35"/></g>
  <g transform="translate(300 0)"><rect x="-40" y="470" width="80" height="16" rx="8" fill="#2D2926"/><rect x="-36" y="486" width="7" height="142" fill="#3F3A35" transform="rotate(6 -32 486)"/><rect x="29" y="486" width="7" height="142" fill="#3F3A35" transform="rotate(-6 32 486)"/><rect x="-30" y="560" width="60" height="6" rx="3" fill="#3F3A35"/></g>
  <!-- A latte and a saucer on the ledge -->
  <ellipse cx="70" cy="392" rx="54" ry="10" fill="#FFFFFF"/>
  <path d="M38 344 h64 l-6 44 h-52 Z" fill="#FFFFFF"/>
  <path d="M102 352 q22 2 18 18 q-3 12 -21 12" fill="none" stroke="#FFFFFF" stroke-width="8"/>
  <ellipse cx="70" cy="346" rx="32" ry="7" fill="#C49A6C"/>
  <path d="M62 345 q8 -6 16 0 q-8 5 -16 0" fill="#F4E6D3"/>

  <!-- A pastry on a plate -->
  <ellipse cx="368" cy="394" rx="44" ry="8" fill="#F2EEE8"/>
  <path d="M338 388 c6 -26 54 -26 60 0 Z" fill="#D9A55E"/>
  <path d="M350 386 c4 -14 32 -14 36 0" fill="none" stroke="#C38B45" stroke-width="3"/>

  <!-- The table tent with the Wi-Fi code -->
  <g transform="translate(-216 0)">
  <ellipse cx="452" cy="398" rx="86" ry="8" fill="#B8A891"/>
  <path d="M378 394 L392 218 H512 L526 394 Z" fill="#FFFFFF" opacity="0.5"/>
  <path d="M386 388 L398 226 H506 L518 388 Z" fill="#FFFFFF" stroke="#DAD3CA" stroke-width="2"/>
  <circle cx="452" cy="250" r="13" fill="${BRAND}"/>
  <text x="452" y="255" text-anchor="middle" font-family="Bricolage" font-size="14" font-weight="700" fill="#fff">J</text>
  <text x="452" y="284" text-anchor="middle" font-family="Bricolage" font-size="17" font-weight="680" fill="#1B1A19">Free Wi-Fi</text>
  ${qr(408, 296, 88)}

  </g>
</svg>`

const ROWS = [
  { n: 'Sam Ortiz', tone: 'blue', mail: 'sam@example.com', line: 'Wi-Fi · Window table', kind: 'Guest', fresh: true, when: 'Just now' },
  { n: 'Priya Nair', tone: 'violet', mail: 'priya@example.com', line: 'Get updates · Counter stand', kind: 'Guest', when: '2 h ago' },
  { n: 'Leah Park', tone: 'amber', mail: 'leah@example.com', line: 'Surprise bag checkout', kind: 'Guest', when: 'Yesterday' },
  { n: 'Park Slope Yoga', tone: 'green', mail: 'orders@example.com', line: 'Customers', kind: 'Wholesale', when: 'Nov 2' },
]

const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

const body = `
<div class="scene" style="left:57px;top:80px;width:640px;height:628px">${scene}</div>

<div class="phone" style="left:452px;top:62px;width:316px;height:664px">
  <div class="screen lp">
    <div class="island"></div>
    <div class="page">
      <div class="mark">J</div>
      <div class="h1">Juniper Coffee</div>
      <div class="place"><b>Main St</b>214 Main St, Brooklyn, NY 11201</div>
      <div class="btn first">Review us on Google</div>
      <div class="btn">Get directions</div>
    </div>
    <div class="dim"></div>
    <div class="sheet">
      <div class="grab"></div>
      <div class="s-title">Wi-Fi</div>
      <p class="lead">Enter your email to see the password for <b>Juniper Guest</b>.</p>
      <div class="box"><span>sam@example.com</span><i></i></div>
      <div class="go">Show password</div>
      <p class="note">Juniper Coffee will email you news and offers. Unsubscribe any time.</p>
      <div class="skip">Skip and show the password</div>
    </div>
  </div>
</div>

<div class="card contacts" style="left:826px;top:160px;width:518px;padding:30px 32px 16px">
  <div class="c-head">
    <div class="title">Contacts</div>
    <span class="count">1,086 subscribed</span>
  </div>
  <div class="tabs"><span class="on">All</span><span>Guests</span><span>Wholesale</span><span>Storefront</span><span>Vendors</span></div>
  <div class="list">
    ${ROWS.map(
      (r) => `
    <div class="c-row${r.fresh ? ' fresh' : ''}">
      <span class="avatar ${r.tone}" style="width:46px;height:46px;font-size:16px">${initials(r.n)}</span>
      <div class="grow">
        <div class="name">${r.n}</div>
        <div class="meta">${r.line}</div>
      </div>
      <div class="end">
        <span class="kind">${r.kind}</span>
        <span class="when">${r.when}</span>
      </div>
    </div>`,
    ).join('')}
  </div>
</div>
`

const css = `
.screen.lp { background:#F6F6F7; }
.page { display:flex; flex-direction:column; align-items:center; padding:60px 18px 0; }
.mark { width:58px; height:58px; border-radius:99px; background:${BRAND}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:25px; font-weight:650; }
.h1 { margin-top:10px; font-size:21px; font-weight:650; }
.place { margin-top:8px; text-align:center; font-size:14px; color:#6B6B70; line-height:1.35; }
.place b { display:block; color:#111; font-size:15.5px; font-weight:650; }
.btn { width:100%; margin-top:9px; height:42px; border-radius:99px; border:1.5px solid #E2E2E5; background:#fff; display:flex; align-items:center; justify-content:center; font-size:15px; font-weight:620; color:#111; }
.btn.first { margin-top:16px; background:${BRAND}; border-color:${BRAND}; color:#fff; }
.dim { position:absolute; inset:0; background:rgba(17,17,17,0.38); }
.sheet { position:absolute; left:0; right:0; bottom:0; padding:12px 20px 30px; background:#fff; border-radius:28px 28px 0 0; }
.grab { width:44px; height:5px; border-radius:99px; background:#DCDCE0; margin:0 auto 14px; }
.s-title { font-size:21px; font-weight:680; }
.lead { margin:8px 0 0; font-size:15.5px; line-height:1.35; color:#3F3F45; }
.lead b { color:#111; font-weight:650; }
.box { margin-top:14px; height:46px; border-radius:14px; border:2px solid ${BRAND}; display:flex; align-items:center; padding:0 14px; font-size:15.5px; color:#111; }
.box i { display:inline-block; width:2px; height:20px; background:${BRAND}; margin-left:2px; }
.go { margin-top:10px; height:46px; border-radius:99px; background:${BRAND}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:640; }
.note { margin:11px 0 0; font-size:13.5px; line-height:1.35; color:#6B6B70; text-align:center; }
.skip { margin-top:10px; text-align:center; font-size:14.5px; font-weight:600; color:#3F3F45; text-decoration:underline; text-underline-offset:3px; }

.c-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; }
.count { font-size:18px; font-weight:520; color:var(--muted); }
.tabs { margin-top:18px; display:flex; gap:6px; }
.tabs span { height:34px; padding:0 12px; border-radius:99px; display:inline-flex; align-items:center; font-size:15px; font-weight:580; color:#59554F; border:1.5px solid var(--warm-200); }
.tabs span.on { background:var(--ink); color:#fff; border-color:var(--ink); }
.list { margin-top:16px; border-top:1.5px solid var(--hair); }
.c-row { display:flex; align-items:center; gap:16px; padding:15px 12px; margin:0 -12px; border-bottom:1.5px solid var(--hair); border-radius:14px; }
.c-row.fresh { background:var(--green-50); border-bottom-color:transparent; }
.c-row:last-child { border-bottom:0; }
.c-row .grow { flex:1; min-width:0; }
.c-row .name { font-size:20px; font-weight:600; line-height:1.2; }
.c-row .meta { margin-top:3px; font-size:16px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.end { display:flex; flex-direction:column; align-items:flex-end; gap:4px; }
.kind { font-size:16px; font-weight:600; color:var(--ink-2); }
.when { font-size:14.5px; color:var(--faint); }
.foot { display:flex; align-items:center; gap:12px; padding:16px 0 6px; font-size:16px; color:var(--muted); }
`

module.exports = () => page('Guests join from the Wi-Fi', body, css)
