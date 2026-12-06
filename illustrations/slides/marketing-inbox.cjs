// Marketing: the holiday hours email in Sam's inbox the next morning, and the page its Unsubscribe link
// opens. The email is drawn as the sending renderer draws it (backend/utils/marketingEmailHtml.js: the
// business's mark and name at the head, the blocks, a button in the business's colour, then the foot in
// grey: "{business} · {address}", the reason "You're getting this because you asked for news from
// {business}", and Unsubscribe; the "Hi {first name}" filled in for each person). The mail app's own
// Unsubscribe beside the sender is what List-Unsubscribe gives every inbox. The card is the public page
// (frontend/src/pages/marketing/UnsubscribePage.jsx): "Unsubscribe {masked email} from {business}'s
// emails?", "You'll get no more news or offers from {business}. Emails about an order of yours still
// arrive." and its one button.
const { page } = require('../kit.cjs')

const BRAND = '#1F6F5C'

// The holiday picture, as the builder draws it (marketing-write).
const picture = `
<svg viewBox="0 0 400 150" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="display:block">
  <rect width="400" height="150" fill="#E9DCC9"/>
  <rect y="104" width="400" height="46" fill="#D9C6AA"/>
  <circle cx="330" cy="30" r="46" fill="#F3E9D9"/>
  <ellipse cx="200" cy="112" rx="132" ry="16" fill="#B98E5E"/>
  <rect x="68" y="98" width="264" height="16" rx="8" fill="#C79E6C"/>
  <path d="M118 100 C116 58 160 44 196 44 C236 44 280 58 278 100 Z" fill="#B5733A"/>
  <path d="M132 96 C134 66 166 56 196 56 C228 56 262 66 264 96" fill="none" stroke="#9A5C2B" stroke-width="4"/>
  <g stroke="#E9C38E" stroke-width="5" stroke-linecap="round"><path d="M160 66 l14 18"/><path d="M190 60 l14 20"/><path d="M222 62 l14 20"/></g>
  <g transform="translate(250 30)"><path d="M0 22 C10 10 24 6 34 10" fill="none" stroke="#4C7A59" stroke-width="4"/><ellipse cx="12" cy="14" rx="9" ry="4" fill="#5E8C6A" transform="rotate(-30 12 14)"/><ellipse cx="26" cy="9" rx="9" ry="4" fill="#6F9E7A" transform="rotate(-10 26 9)"/><circle cx="8" cy="24" r="4.5" fill="#C0392B"/><circle cx="15" cy="27" r="4.5" fill="#D44A3A"/></g>
  ${[[40, 122], [348, 120], [372, 132]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -12 L3.5 -4 L12 -3.5 L5.5 2 L7.5 10.5 L0 6 L-7.5 10.5 L-5.5 2 L-12 -3.5 L-3.5 -4 Z" fill="#E7B76E" stroke="#C9934A" stroke-width="1.5"/>`).join('')}
</svg>`

const scene = `
<svg viewBox="0 0 640 628" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F7D9B5"/>
      <stop offset="1" stop-color="#FBEBD7"/>
    </linearGradient>
    <radialGradient id="sunup" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FFF1CF" stop-opacity="1"/>
      <stop offset="1" stop-color="#FFF1CF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="640" height="628" fill="#E9E1D6"/>

  <!-- A kitchen window at seven in the morning, roofs and a water tower outside -->
  <rect x="60" y="52" width="300" height="270" rx="6" fill="#F5EFE6"/>
  <rect x="76" y="68" width="268" height="238" fill="url(#dawn)"/>
  <circle cx="210" cy="250" r="90" fill="url(#sunup)"/>
  <circle cx="210" cy="252" r="26" fill="#FFE2A8"/>
  <g fill="#D9B999">
    <path d="M76 262 h70 v44 h-70 Z"/><path d="M150 248 h56 v58 h-56 Z"/><path d="M262 256 h82 v50 h-82 Z"/>
    <rect x="290" y="206" width="30" height="22" rx="3"/><path d="M286 206 l19 -14 l19 14 Z"/><rect x="294" y="228" width="4" height="28"/><rect x="312" y="228" width="4" height="28"/>
  </g>
  <rect x="206" y="68" width="8" height="238" fill="#F5EFE6"/>
  <rect x="76" y="183" width="268" height="8" fill="#F5EFE6"/>
  <rect x="48" y="318" width="324" height="16" rx="4" fill="#E2D6C6"/>
  <!-- A herb pot on the sill -->
  <g transform="translate(270 254)"><path d="M18 40 C8 28 4 14 10 2 C18 14 20 26 20 40 Z" fill="#6F9E7A"/><path d="M22 40 C26 24 36 12 46 8 C44 24 34 34 24 42 Z" fill="#5E8C6A"/><path d="M10 38 h36 l-5 26 h-26 Z" fill="#C96F4A"/></g>

  <!-- Upper cabinets -->
  <rect x="420" y="0" width="220" height="190" fill="#C9D3CB"/>
  <rect x="432" y="10" width="92" height="168" rx="6" fill="#D6DED7"/><rect x="536" y="10" width="92" height="168" rx="6" fill="#D6DED7"/>
  <rect x="510" y="140" width="6" height="26" rx="3" fill="#A5ADA6"/><rect x="544" y="140" width="6" height="26" rx="3" fill="#A5ADA6"/>

  <!-- Tiled wall and the counter -->
  <g fill="#F1ECE4">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${c * 46 + (r % 2 ? 23 : 0) - 23}" y="${334 + r * 18}" width="44" height="16" rx="2"/>`).join('')).join('')}</g>
  <rect y="440" width="640" height="24" fill="#BFA78A"/>
  <rect y="440" width="640" height="6" fill="#CDB89E"/>
  <rect y="464" width="640" height="164" fill="#8FA295"/>
  <g stroke="#7F9284" stroke-width="3"><path d="M212 476 V628"/><path d="M424 476 V628"/></g>
  <rect x="190" y="540" width="6" height="30" rx="3" fill="#E6DCCB"/><rect x="230" y="540" width="6" height="30" rx="3" fill="#E6DCCB"/>

  <!-- A kettle, a mug of coffee and toast -->
  <g transform="translate(28 352)">
    <path d="M14 88 C10 44 30 26 62 26 C94 26 114 44 110 88 Z" fill="#E7E2DA"/>
    <path d="M22 88 h80" stroke="#CFC7BC" stroke-width="5"/>
    <path d="M110 46 q22 -4 24 -22" fill="none" stroke="#E7E2DA" stroke-width="9" stroke-linecap="round"/>
    <rect x="44" y="12" width="36" height="12" rx="6" fill="#2D2926"/>
    <path d="M22 40 C26 8 98 8 102 40" fill="none" stroke="#2D2926" stroke-width="6"/>
  </g>
  <g transform="translate(184 384)">
    <path d="M0 0 h50 l-4 56 h-42 Z" fill="${BRAND}"/>
    <path d="M50 12 q18 2 16 18 q-2 12 -18 12" fill="none" stroke="${BRAND}" stroke-width="7"/>
    <ellipse cx="25" cy="2" rx="25" ry="5" fill="#6B4A33"/>
    <g fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.8"><path d="M16 -10 q-6 -10 2 -20"/><path d="M30 -12 q-6 -10 2 -20"/></g>
  </g>
  <ellipse cx="320" cy="438" rx="50" ry="7" fill="#F7F3EC"/>
  <path d="M290 432 q-2 -26 12 -28 q14 -14 30 -2 q14 0 12 30 Z" fill="#E3B575"/>
  <path d="M296 428 q-1 -18 8 -20 q12 -10 24 -1 q10 1 8 21 Z" fill="#F2D3A0"/>
</svg>`

const body = `
<div class="scene" style="left:57px;top:80px;width:640px;height:628px">${scene}</div>

<div class="phone" style="left:452px;top:62px;width:316px;height:664px">
  <div class="screen mail">
    <div class="island"></div>
    <div class="bar"><span class="back">‹ Inbox</span></div>
    <div class="subject">Holiday hours at Juniper</div>
    <div class="from">
      <span class="f-logo">J</span>
      <div class="f-who"><b>Juniper Coffee</b><small>to me · 9:00 AM</small></div>
      <span class="f-unsub">Unsubscribe</span>
    </div>
    <div class="ground">
      <div class="email">
        <div class="e-pic">${picture}</div>
        <div class="e-h">Holiday hours at Juniper</div>
        <div class="e-p">Hi Sam, we close early on Christmas Eve and take Christmas Day off. Come say hi before we do.</div>
        <div class="e-btn">See the holiday menu</div>
      </div>
      <div class="foot">
        Juniper Coffee · 214 Main St, Brooklyn, NY 11201<br>
        You’re getting this because you asked for news from Juniper Coffee.<br>
        <u>Unsubscribe</u>
      </div>
    </div>
  </div>
</div>

<div class="card unsub" style="left:836px;top:214px;width:500px;padding:34px 38px 36px">
  <div class="u-shop"><span class="u-logo">J</span>Juniper Coffee</div>
  <div class="u-h">Unsubscribe s•••@example.com from Juniper Coffee’s emails?</div>
  <p class="u-p">You’ll get no more news or offers from Juniper Coffee. Emails about an order of yours still arrive.</p>
  <span class="u-go">Unsubscribe</span>
</div>
`

const css = `
.screen.mail { background:#fff; }
.bar { padding:56px 18px 0; height:92px; }
.back { font-size:17px; font-weight:600; color:var(--blue); }
.subject { padding:0 18px; font-size:22px; font-weight:700; letter-spacing:-0.01em; line-height:1.15; }
.from { display:flex; align-items:center; gap:10px; padding:14px 18px 14px; border-bottom:1.5px solid var(--hair); }
.f-logo { width:38px; height:38px; border-radius:99px; background:${BRAND}; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:16px; font-weight:700; flex-shrink:0; }
.f-who { flex:1; min-width:0; }
.f-who b { display:block; white-space:nowrap; font-size:15.5px; font-weight:650; }
.f-who small { display:block; font-size:13.5px; color:var(--muted); }
.f-unsub { font-size:13.5px; font-weight:600; color:var(--blue); }
.ground { background:#F4F3F0; padding:14px 12px 20px; height:100%; }
.email { background:#fff; border-radius:14px; padding:14px 16px 18px; }
.e-pic { height:92px; border-radius:10px; overflow:hidden; }
.e-h { margin-top:12px; font-size:19px; font-weight:700; letter-spacing:-0.01em; }
.e-p { margin-top:6px; font-size:14.5px; line-height:1.45; color:#3F3B37; }
.e-btn { margin-top:12px; height:38px; border-radius:99px; background:${BRAND}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:14.5px; font-weight:640; }
.foot { margin-top:12px; padding:0 8px; text-align:center; font-size:11.5px; line-height:1.55; color:#8A857F; }
.foot u { text-underline-offset:2px; }

.u-shop { display:flex; align-items:center; gap:12px; font-size:19px; font-weight:640; }
.u-logo { width:44px; height:44px; border-radius:12px; background:${BRAND}; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:19px; font-weight:700; }
.u-h { margin-top:24px; font-size:28px; font-weight:680; letter-spacing:-0.015em; line-height:1.18; }
.u-p { margin:12px 0 0; font-size:18px; line-height:1.45; color:var(--muted); }
.u-go { margin-top:22px; display:inline-flex; align-items:center; height:50px; padding:0 26px; border-radius:99px; background:var(--ink); color:#fff; font-size:18px; font-weight:640; }
.u-note { margin-top:24px; padding-top:20px; border-top:1.5px solid var(--hair); font-size:16px; line-height:1.4; color:var(--muted); }
`

module.exports = () => page('In their inbox, under your name', body, css)
