// Marketing → Automations: 7:00 AM at Main St, when today's surprise bags go on sale, and the list of
// automations with Surprise bags are up just sent. Names, "when" lines and "Goes to" are the API's
// (backend/utils/marketingRules.js AUTOMATIONS: "Welcome a guest" · "Right after someone joins from Wi-Fi,
// Get updates or a surprise bag checkout", "A week later" · "7 days after a guest joins", "Surprise bags
// are up" · "When today's bags go on sale, to people who asked to hear", "Welcome a wholesale customer",
// "Haven't ordered in a while" · "A wholesale customer with no order in 30 days", "Thanks after a first
// storefront order"); the page's head is "N sent in the last 30 days" (AutomationsPage.jsx); each row's
// On switch. It fires when a bag's sales open (7 AM unless the bag says otherwise), once a day a person.
const { page } = require('../kit.cjs')

const BRAND = '#1F6F5C'


const scene = `
<svg viewBox="0 0 480 628" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="morning" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF1D8"/>
      <stop offset="1" stop-color="#EFE3D3"/>
    </linearGradient>
  </defs>
  <rect width="480" height="628" fill="url(#morning)"/>
  <!-- Morning light through the front window, across the back wall -->
  <path d="M0 0 H200 L420 420 H0 Z" fill="#FFFFFF" opacity="0.28"/>

  <!-- Wall clock at seven -->
  <circle cx="352" cy="118" r="62" fill="#FFFFFF" stroke="#2D2926" stroke-width="8"/>
  ${Array.from({ length: 12 }, (_, k) => {
    const a = (k * Math.PI) / 6
    return `<line x1="${352 + Math.sin(a) * 46}" y1="${118 - Math.cos(a) * 46}" x2="${352 + Math.sin(a) * 52}" y2="${118 - Math.cos(a) * 52}" stroke="#2D2926" stroke-width="${k % 3 ? 2.5 : 4}" stroke-linecap="round"/>`
  }).join('')}
  <line x1="352" y1="118" x2="${352 + Math.sin((7 * Math.PI) / 6) * 26}" y2="${118 - Math.cos((7 * Math.PI) / 6) * 26}" stroke="#2D2926" stroke-width="6" stroke-linecap="round"/>
  <line x1="352" y1="118" x2="352" y2="78" stroke="#2D2926" stroke-width="4" stroke-linecap="round"/>
  <circle cx="352" cy="118" r="5" fill="${BRAND}"/>

  <!-- Menu board -->
  <rect x="40" y="52" width="196" height="132" rx="10" fill="#2D2926"/>
  <rect x="60" y="74" width="92" height="9" rx="4.5" fill="#F1ECE5" opacity="0.9"/>
  ${[0, 1, 2, 3].map((k) => `<rect x="60" y="${98 + k * 18}" width="${118 - k * 12}" height="6" rx="3" fill="#F1ECE5" opacity="0.55"/><rect x="${200 - 22}" y="${98 + k * 18}" width="22" height="6" rx="3" fill="#F1ECE5" opacity="0.55"/>`).join('')}

  <!-- Shelf -->
  <rect x="24" y="250" width="432" height="10" rx="4" fill="#B79C7E"/>
  <g fill="#D9C2A5"><rect x="44" y="214" width="34" height="36" rx="5"/><rect x="86" y="222" width="28" height="28" rx="5"/><rect x="330" y="208" width="40" height="42" rx="5"/><rect x="378" y="218" width="30" height="32" rx="5"/></g>
  <g transform="translate(176 196)"><path d="M22 50 C10 36 4 22 10 8 C18 22 22 34 24 50 Z" fill="#5E8C6A"/><path d="M26 50 C30 30 40 16 52 10 C50 28 40 40 28 52 Z" fill="#4C7A59"/><path d="M8 50 h40 l-4 4 h-32 Z" fill="#C96F4A"/></g>

  <!-- Opening: the pastry case full, the day's bags still folded flat beside it -->
  <rect x="0" y="404" width="480" height="18" fill="#DCCFBF"/>
  <rect x="0" y="404" width="480" height="5" fill="#E8DED1"/>
  <rect x="28" y="296" width="290" height="108" rx="8" fill="#FFFFFF" opacity="0.5" stroke="#FFFFFF" stroke-width="3"/>
  <rect x="40" y="346" width="266" height="6" rx="3" fill="#E3D3BB"/>
  <path d="M50 342 c6 -20 30 -20 36 0 Z" fill="#D9A55E"/><path d="M92 342 c6 -20 30 -20 36 0 Z" fill="#CF9A52"/><path d="M134 342 c6 -20 30 -20 36 0 Z" fill="#E0B06A"/><path d="M176 342 c6 -20 30 -20 36 0 Z" fill="#D9A55E"/><path d="M218 342 c6 -20 30 -20 36 0 Z" fill="#CF9A52"/><path d="M260 342 c6 -20 30 -20 36 0 Z" fill="#E0B06A"/>
  <path d="M54 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M51 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/><path d="M98 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M95 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/><path d="M142 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M139 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/><path d="M186 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M183 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/><path d="M230 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M227 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/><path d="M272 380 h26 l-3 16 h-20 Z" fill="#E9DCC9"/><path d="M269 381 c2 -16 30 -16 32 0 Z" fill="#9A5C2B"/>
  <rect x="40" y="396" width="266" height="6" rx="3" fill="#E3D3BB"/>
  <g transform="translate(340 344)">
    <rect x="0" y="44" width="110" height="16" rx="3" fill="#C7A27A"/>
    <rect x="4" y="30" width="104" height="15" rx="3" fill="#BE986F"/>
    <rect x="-2" y="16" width="108" height="15" rx="3" fill="#C7A27A"/>
    <rect x="6" y="2" width="100" height="15" rx="3" fill="#B89470"/>
    <circle cx="56" cy="9.5" r="6" fill="${BRAND}"/>
  </g>
  <!-- Counter front -->
  <rect y="422" width="480" height="206" fill="#C0B19F"/>
  <g stroke="#B1A18D" stroke-width="3"><path d="M160 434 V628"/><path d="M320 434 V628"/></g>
</svg>`

const ROWS = [
  { name: 'Welcome a guest', when: 'Right after someone joins from Wi-Fi, Get updates or a surprise bag checkout', to: 'Guests', sent: '212', on: true },
  { name: 'A week later', when: '7 days after a guest joins', to: 'Guests', sent: '164', on: true },
  { name: 'Surprise bags are up', when: 'When today’s bags go on sale, to people who asked to hear', to: 'Guests', sent: '38', on: true, now: true },
  { name: 'Welcome a wholesale customer', when: 'When a new customer joins your contacts', to: 'Wholesale', sent: '3', on: false },
  { name: 'Haven’t ordered in a while', when: 'A wholesale customer with no order in 30 days', to: 'Wholesale', sent: '11', on: true },
  { name: 'Thanks after a first storefront order', when: 'The day after a storefront customer’s first order is delivered', to: 'Storefront', sent: '–', on: false },
]

const body = `
<div class="scene" style="left:57px;top:80px;width:480px;height:628px">${scene}</div>
<div class="abs at" style="left:96px;top:640px"><span class="pill white">7:00 AM · Today’s bags go on sale</span></div>

<div class="card autos" style="left:574px;top:70px;width:770px;padding:28px 34px 10px">
  <div class="a-head">
    <div class="title">Automations</div>
    <span class="figs"><b>386</b> sent in the last 30 days · <b>4</b> on</span>
  </div>
  <div class="thead"><span>Automation</span><span>Goes to</span><span class="r">Sent</span><span class="r">On</span></div>
  ${ROWS.map(
    (r) => `
  <div class="a-row${r.now ? ' now' : ''}">
    <div class="a-name"><b>${r.name}</b><small>${r.when}</small></div>
    <span class="a-to">${r.to}</span>
    <span class="a-sent">${r.sent}</span>
    <span class="sw${r.on ? ' on' : ''}"><i></i></span>
  </div>`,
  ).join('')}
</div>
`

const css = `
.at .pill { height:42px; padding:0 18px; font-size:17px; }
.a-head { display:flex; align-items:baseline; justify-content:space-between; gap:16px; }
.figs { font-size:18px; color:var(--muted); }
.figs b { color:var(--ink); font-weight:650; }
.thead { margin-top:22px; display:grid; grid-template-columns:1fr 110px 64px 64px; gap:16px; padding:0 0 10px; border-bottom:1.5px solid var(--hair); font-size:15px; font-weight:600; color:var(--faint); }
.thead .r { text-align:right; }
.a-row { display:grid; grid-template-columns:1fr 110px 64px 64px; gap:16px; align-items:center; padding:13px 14px; margin:0 -14px; border-bottom:1.5px solid var(--hair); border-radius:14px; }
.a-row:last-child { border-bottom:0; }
.a-row.now { background:var(--green-50); border-bottom-color:transparent; }
.a-name b { display:block; font-size:19px; font-weight:620; }
.a-name small { display:block; margin-top:3px; font-size:15.5px; line-height:1.3; color:var(--muted); }
.a-to { font-size:16.5px; font-weight:540; color:var(--ink-2); }
.a-sent { text-align:right; font-size:18px; font-weight:620; }
.sw { justify-self:end; width:50px; height:30px; border-radius:99px; background:var(--warm-200); position:relative; }
.sw i { position:absolute; top:3px; left:3px; width:24px; height:24px; border-radius:99px; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,0.2); }
.sw.on { background:var(--green); }
.sw.on i { left:23px; }
`

module.exports = () => page('Automations that write by themselves', body, css)
