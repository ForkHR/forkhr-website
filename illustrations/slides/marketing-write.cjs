// Marketing: the builder with Sauce's draft of Juniper Coffee's holiday hours email. Labels are the app's
// (frontend/src/pages/marketing, backend/utils/marketingBlocks.js): "Add a block" with its eight kinds
// (Heading, Text, Image, Button, Offer, Hours and address, Social links, Divider), "Saved just now",
// "Send test" and "Send to N", the "Write with Sauce" bar in Sauce's peach holding "Sauce's draft. It
// isn't in your email until you use it." with Discard and Use this draft, the first name as a field,
// an Hours and address block ("Dec 24 · 7 AM to 2 PM" in the owner's own words), and the Details
// panel's "Who gets it" rows with how many are subscribed and "Uses N emails. You have N." The ask is
// the Docs' own example (backend/assets/knowledgeBase/marketing.js). Sauce leaves the photo to the
// person: the image block here is the picture they added.
const { page } = require('../kit.cjs')

const BRAND = '#1F6F5C'

const sauce = (size) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;flex-shrink:0"><rect width="100" height="100" rx="50" fill="#FFE4D6"/><path d="M56 19C52 26 30 44 30 61A20 20 0 0 0 70 61C70 46 58 32 56 19Z" fill="#E5462B"/><path d="M37 55Q38 49 42.5 45.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/><ellipse cx="43" cy="61" rx="3.2" ry="4.4" fill="#16181D"/><ellipse cx="57" cy="61" rx="3.2" ry="4.4" fill="#16181D"/><circle cx="44" cy="59.4" r="1.1" fill="#fff"/><circle cx="58" cy="59.4" r="1.1" fill="#fff"/><path d="M44.5 68.5Q50 73.5 55.5 68.5" fill="none" stroke="#16181D" stroke-width="3" stroke-linecap="round"/><path d="M75 26C75.7 30 77 31.3 81 32C77 32.7 75.7 34 75 38C74.3 34 73 32.7 69 32C73 31.3 74.3 30 75 26Z" fill="#E89B0C"/></svg>`

const ico = (paths, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`

const BLOCKS = [
  ['Heading', '<path d="M6 4v16M18 4v16M6 12h12"/>'],
  ['Text', '<path d="M4 6h16M4 12h16M4 18h10"/>'],
  ['Image', '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'],
  ['Button', '<rect x="3" y="7" width="18" height="10" rx="5"/>'],
  ['Offer', '<path d="M3 9a3 3 0 0 0 0 6v3h18v-3a3 3 0 0 0 0-6V6H3Z"/><path d="M13 6v12"/>'],
  ['Hours and address', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  ['Social links', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>'],
  ['Divider', '<path d="M4 12h16"/>'],
]

// The holiday picture the owner added: a loaf with a sprig and star cookies on a board.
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

const body = `
<div class="card builder" style="left:57px;top:70px;width:868px;height:648px;padding:0">
  <div class="b-top">
    <div><div class="b-name">Holiday hours</div><div class="b-saved">Saved just now</div></div>
    <div class="b-acts"><span class="o-btn">Send test</span><span class="i-btn">Send to 1,086</span></div>
  </div>
  <div class="b-body">
    <div class="rail">
      <div class="r-head">Add a block</div>
      ${BLOCKS.map(([name, paths]) => `<div class="r-item"><span class="r-ic">${ico(paths, 18)}</span>${name}</div>`).join('')}
    </div>
    <div class="canvas">
      <div class="sauce-bar">
        ${sauce(34)}
        <span class="sb-text">Sauce’s draft. It isn’t in your email until you use it.</span>
        <span class="sb-discard">Discard</span>
        <span class="sb-use">Use this draft</span>
      </div>
      <div class="mail">
        <div class="m-head"><span class="m-logo">J</span>Juniper Coffee</div>
        <div class="m-pic">${picture}</div>
        <div class="m-h">Holiday hours at Juniper</div>
        <div class="m-p">Hi <span class="field">First name</span>, we close early on Christmas Eve and take Christmas Day off. Come say hi before we do.</div>
        <div class="m-hours"><b>Main St</b><span>Dec 24 · 7 AM to 2 PM</span><small>214 Main St, Brooklyn, NY 11201 · Directions</small></div>
        <div class="m-btn">See the holiday menu</div>
      </div>
    </div>
  </div>
</div>

<div class="card side" style="left:960px;top:118px;width:384px;padding:28px 30px 26px">
  <div class="ask-head">${sauce(30)}<span>What is the email about?</span></div>
  <div class="ask">Tell our regulars we close at 2 PM on Christmas Eve and take Christmas Day off.</div>
  <div class="note">Your photo is kept. Give the button its link: no web address was named.</div>
  <div class="who">Who gets it</div>
  <div class="w-row on"><span class="tick">${ico('<path d="M20 6 9 17l-5-5"/>', 16)}</span><span class="w-name">Guests</span><span class="w-n">1,086</span></div>
  <div class="w-row"><span class="tick"></span><span class="w-name">Wholesale customers</span><span class="w-n">87</span></div>
  <div class="w-row"><span class="tick"></span><span class="w-name">Vendors</span><span class="w-n">14</span></div>
  <div class="uses">Uses 1,086 emails. You have 3,000.</div>
</div>
`

const css = `
.builder { overflow:hidden; display:flex; flex-direction:column; }
.b-top { display:flex; align-items:center; justify-content:space-between; padding:22px 28px; border-bottom:1.5px solid var(--hair); }
.b-name { font-size:24px; font-weight:650; }
.b-saved { margin-top:2px; font-size:15px; color:var(--faint); }
.b-acts { display:flex; gap:10px; }
.o-btn, .i-btn { height:44px; padding:0 20px; border-radius:99px; display:inline-flex; align-items:center; font-size:17px; font-weight:620; }
.o-btn { border:1.5px solid var(--warm-200); color:var(--ink); }
.i-btn { background:var(--ink); color:#fff; }
.b-body { flex:1; display:flex; min-height:0; }
.rail { width:244px; flex-shrink:0; padding:18px 16px; border-right:1.5px solid var(--hair); }
.r-head { font-size:15px; font-weight:620; color:var(--muted); padding:0 8px 10px; }
.r-item { white-space:nowrap; display:flex; align-items:center; gap:12px; height:46px; padding:0 8px; border-radius:12px; font-size:16.5px; font-weight:560; color:var(--ink-2); }
.r-ic { width:32px; height:32px; border-radius:9px; background:var(--warm-100); display:inline-flex; align-items:center; justify-content:center; color:#59554F; }
.canvas { flex:1; background:var(--warm-100); padding:20px 34px 0; overflow:hidden; position:relative; }
.canvas::after { content:''; position:absolute; left:0; right:0; bottom:0; height:34px; background:linear-gradient(to bottom, rgba(242,240,237,0), rgba(242,240,237,1)); }
.sauce-bar { display:flex; align-items:center; gap:12px; padding:9px 10px 9px 12px; border-radius:18px; background:#FFE4D6; }
.sb-text { flex:1; font-size:15.5px; font-weight:560; color:#5A2A1C; line-height:1.25; }
.sb-discard { font-size:15px; font-weight:620; color:#5A2A1C; padding:0 6px; }
.sb-use { height:38px; padding:0 16px; border-radius:99px; background:var(--ink); color:#fff; display:inline-flex; align-items:center; font-size:15px; font-weight:640; white-space:nowrap; }
.mail { margin:14px auto 0; width:440px; background:#fff; border-radius:16px; padding:18px 26px 22px; box-shadow:0 10px 30px -18px rgba(45,38,30,0.35); }
.m-head { display:flex; align-items:center; gap:10px; font-size:16px; font-weight:620; }
.m-logo { width:30px; height:30px; border-radius:8px; background:${BRAND}; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:14px; font-weight:700; }
.m-pic { margin-top:14px; height:108px; border-radius:12px; overflow:hidden; outline:2.5px solid var(--blue); outline-offset:3px; }
.m-h { margin-top:16px; font-size:23px; font-weight:680; letter-spacing:-0.01em; }
.m-p { margin-top:8px; font-size:16px; line-height:1.45; color:#3F3B37; }
.field { display:inline-flex; align-items:center; height:24px; padding:0 8px; border-radius:6px; background:var(--blue-50); color:var(--blue-700); font-size:14px; font-weight:620; }
.m-hours { margin-top:12px; padding:10px 14px; border-radius:12px; background:var(--warm-50); border:1.5px solid var(--hair); }
.m-hours b { display:block; font-size:16px; font-weight:650; }
.m-hours span { display:block; font-size:16px; color:var(--ink-2); }
.m-hours small { display:block; margin-top:2px; font-size:13.5px; color:var(--muted); }
.m-btn { margin-top:12px; height:42px; border-radius:99px; background:${BRAND}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:640; }

.ask-head { display:flex; align-items:center; gap:10px; font-size:16px; font-weight:620; color:var(--muted); }
.ask { margin-top:12px; padding:14px 16px; border-radius:18px 18px 18px 6px; background:var(--warm-100); font-size:17.5px; line-height:1.4; color:var(--ink); font-weight:520; }
.note { margin-top:12px; font-size:15px; line-height:1.4; color:var(--muted); }
.who { margin-top:22px; padding-top:20px; border-top:1.5px solid var(--hair); font-size:18px; font-weight:650; }
.w-row { display:flex; align-items:center; gap:12px; padding:11px 0; font-size:17px; }
.tick { width:26px; height:26px; border-radius:8px; border:2px solid var(--warm-200); display:inline-flex; align-items:center; justify-content:center; color:#fff; }
.w-row.on .tick { background:var(--ink); border-color:var(--ink); }
.w-name { flex:1; font-weight:560; }
.w-n { font-weight:600; color:var(--muted); }
.uses { margin-top:12px; padding:12px 14px; border-radius:12px; background:var(--green-50); color:var(--green-700); font-size:15.5px; font-weight:600; }
`

module.exports = () => page('Write it from blocks, or ask Sauce', body, css)
