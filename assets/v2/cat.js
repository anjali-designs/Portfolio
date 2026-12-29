/* The cat. One posable skeleton (body, head, four jointed legs, tail, ears, eyelids) and a small brain.
   She mostly minds her own business. Now and then she notices you, looks, maybe rolls her eyes,
   stretches and wanders over on her own terms. Pets, treats, scratches, rats and a fish toy.
   Loaded after main.js on every page. */
(() => {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const touch = !fine;
  const root = document.documentElement;
  const say = (m, ms) => { if (window.APsay) window.APsay(m, ms); };
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { } },
  };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const D2R = Math.PI / 180;
  const isNight = () => { const h = new Date().getHours(); return h >= 18 || h < 6; };
  let catOn = store.get("ap-cat") !== "off";

  /* ---------- Art ---------- */
  const K = "#0A0707", KF = "#191111", PINK = "#F2A0A3";
  const NS = "http://www.w3.org/2000/svg";
  if (!document.getElementById("ap-fur")) {
    const defs = document.createElementNS(NS, "svg");
    defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.setAttribute("aria-hidden", "true");
    defs.style.position = "absolute";
    defs.innerHTML = '<filter id="ap-fur" x="-14%" y="-14%" width="128%" height="128%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="a"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7.5" xChannelSelector="G" yChannelSelector="R" result="b"/><feComponentTransfer in="b" result="b2"><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode in="b2"/><feMergeNode in="a"/></feMerge></filter>'
      + '<filter id="ap-eye-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    document.body.appendChild(defs);
  }
  const FUR = 'filter="url(#ap-fur)"';
  const heartPath = "M12 21s-7-4.4-9.3-8.6C1 9 3 5.5 6.5 5.5c2 0 3.3 1 4.1 2.3.8-1.3 2.1-2.3 4.1-2.3 3.5 0 5.5 3.5 3.8 6.9C19 16.6 12 21 12 21z";
  const legEl = (id, col, w) => `<g class="lg-${id}"><path class="th" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path class="sh" stroke="${col}" stroke-width="${w - 1.6}" stroke-linecap="round" fill="none"/><ellipse class="pw" rx="${(w / 2 + 0.9).toFixed(1)}" ry="3" fill="${col}"/><g class="bn" opacity="0" fill="${PINK}"><circle r="1.7"/><circle cx="-2.1" cy="-2.4" r=".75"/><circle cx="0" cy="-3.1" r=".75"/><circle cx="2.1" cy="-2.4" r=".75"/></g></g>`;
  const eyeEl = (id, x, r) => `<g class="eye eye-${id}" data-x="${x}" data-r="${r}"><circle class="iris" cx="${x}" cy="0" r="${r}"/><g class="pup"><circle class="pupil" cx="${x}" cy="${(r * 0.08).toFixed(2)}" r="${(r * 0.66).toFixed(2)}"/></g><circle cx="${(x + r * 0.28).toFixed(2)}" cy="${(-r * 0.3).toFixed(2)}" r="${(r * 0.24).toFixed(2)}" fill="#FFFFFF"/><circle cx="${(x - r * 0.3).toFixed(2)}" cy="${(r * 0.32).toFixed(2)}" r="${(r * 0.1).toFixed(2)}" fill="#FFFFFF" opacity=".8"/></g>`;
  const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.5" fill="${PINK}" opacity=".9"/><circle cx="${x + 3.4}" cy="${y + 1.6}" r=".9" fill="${PINK}" opacity=".9"/>`;
  const whisk = (x, y, d) => `<path d="M${x} ${y} l${9 * d} -2 M${x} ${y + 1.6} l${10 * d} .4 M${x} ${y + 3.2} l${8 * d} 2.4" stroke="rgba(244,236,233,.38)" stroke-width=".5" stroke-linecap="round" fill="none"/>`;
  /* a grey rat, playing dead */
  const RAT = `<g class="rat-art"><path d="M-11 1 C -18 0, -22 6, -27 3" stroke="#E7A0A3" stroke-width="1.3" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="0" rx="10" ry="5.6" fill="#8F8481"/><ellipse cx="7.5" cy="-.6" rx="5.2" ry="4.2" fill="#9C918E"/><circle cx="4.5" cy="-4.6" r="2.6" fill="#9C918E"/><circle cx="4.5" cy="-4.6" r="1.4" fill="#E7A0A3"/><circle cx="12.6" cy="-.2" r="1.1" fill="#E7A0A3"/><path d="M7.4 -1.8 l1.6 1.4 M9 -1.8 l-1.6 1.4" stroke="#2A1E1C" stroke-width=".7" stroke-linecap="round"/><path d="M-6 5 l-1 2.4 M1 5.2 l.6 2.4" stroke="#8F8481" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const RIG = `
    <g class="rig">
      <g ${FUR}>
        ${legEl("fh", KF, 9.5)}${legEl("ff", KF, 9)}
        <path class="tail" stroke="${K}" stroke-width="8.5" stroke-linecap="round" fill="none"/>
        <circle class="tip" r="5.6" fill="${K}"/>
        <ellipse class="hip" fill="${K}"/><ellipse class="mid" fill="${K}"/><ellipse class="chest" fill="${K}"/>
      </g>
      <g class="head">
        <g ${FUR}>
          <ellipse cx="0" cy="0" rx="20.5" ry="18" fill="${K}"/>
          <g class="ear ear-l"><path d="M-17.5 -8 Q-20 -23 -9.5 -19.5 Q-6 -18 -4.5 -15 Z" fill="${K}"/><path d="M-15 -11 Q-16 -17.5 -10.5 -16.5 L-8 -14 Z" fill="${PINK}" opacity=".85"/></g>
          <g class="ear ear-r"><path d="M5.5 -16.5 Q11 -22.5 18 -22.5 Q19.5 -14 16.5 -8 Z" fill="${K}"/><path d="M9 -15.5 Q13 -19 16 -18.5 Q16.6 -14 15 -11.5 Z" fill="${PINK}" opacity=".85"/></g>
        </g>
        <g class="eyes-open">${eyeEl("l", -7, 5.8)}${eyeEl("r", 9.5, 5.4)}</g>
        <path class="eyes-shut" d="M-12.4 .6 q5.4 4.2 10.8 0 M4.4 .6 q5.2 4 10.4 0" fill="none" stroke="rgba(244,236,233,.72)" stroke-width="1.5" stroke-linecap="round" opacity="0"/>
        ${blush(-13, 8)}${blush(12.5, 8)}
        <path d="M0 5.5 h3 l-1.5 1.8 z" fill="#E98A8E"/>
        <path d="M1.5 7.3 q-.9 1.5 -2.3 1.1 M1.5 7.3 q.9 1.5 2.3 1.1" stroke="#3A2523" stroke-width=".6" fill="none" stroke-linecap="round"/>
        <ellipse class="mouth" cx="1.5" cy="10.2" rx="2.4" ry="0" fill="#7A2730"/>
        ${whisk(-16, 7, -1)}${whisk(18, 7, 1)}
        <g class="carry" transform="translate(3 13) rotate(78)" opacity="0">${RAT}</g>
      </g>
      <g ${FUR}>${legEl("nh", K, 10.5)}${legEl("nf", K, 10)}</g>
    </g>`;

  /* ---------- Poses ----------
     Local space: the ground is y = 0, x = 0 under the middle of the body, she faces +x.
     Legs: [a, b, s] = thigh angle from straight down (positive = forward), knee bend, length scale.
     Tail: ta = direction it leaves the body (degrees, 90 = up, 180 = straight back), tc = how much it curls. */
  const POSES = {
    stand: { hx: -14, hy: -26, hr: 15, cx: 14, cy: -27, cr: 15, bry: 16, nx: 36, ny: -44, ha: 0, fh: [-4, 8, 0.95], nh: [-6, 10, 0.95], ff: [3, -4, 0.95], nf: [1, -2, 0.95], ta: 112, tc: -70, tl: 32, ea: 0, eo: 1, ep: 1, mo: 0 },
    sit: { hx: -7, hy: -15, hr: 17, cx: 6, cy: -27, cr: 13.5, bry: 14, nx: 9, ny: -49, ha: 0, fh: [72, 22, 1], nh: [74, 18, 1], ff: [-2, 2, 1.18], nf: [3, -2, 1.18], ta: 190, tc: 165, tl: 32, ea: 0, eo: 1, ep: 1, mo: 0 },
    loaf: { hx: -13, hy: -14, hr: 14.5, cx: 11, cy: -15, cr: 14.5, bry: 15, nx: 30, ny: -26, ha: 0, fh: [88, 0, 0.45], nh: [88, 0, 0.45], ff: [86, 0, 0.5], nf: [86, 0, 0.5], ta: 196, tc: 90, tl: 30, ea: 0, eo: 1, ep: 1, mo: 0 },
    sleep: { hx: -12, hy: -13, hr: 14.5, cx: 9, cy: -13, cr: 14, bry: 14.5, nx: 24, ny: -17, ha: 18, fh: [88, 0, 0.4], nh: [88, 0, 0.4], ff: [86, 0, 0.4], nf: [86, 0, 0.4], ta: 195, tc: 200, tl: 34, ea: 12, eo: 0, ep: 1, mo: 0 },
    stretch: { hx: -16, hy: -31, hr: 14, cx: 15, cy: -12, cr: 12.5, bry: 13, nx: 34, ny: -17, ha: -12, fh: [-12, 6, 1.3], nh: [-14, 8, 1.3], ff: [86, -2, 1.4], nf: [88, -4, 1.45], ta: 100, tc: -40, tl: 34, ea: 8, eo: 0.25, ep: 1, mo: 0 },
    crouch: { hx: -15, hy: -19, hr: 14, cx: 12, cy: -15, cr: 14, bry: 14, nx: 34, ny: -24, ha: -2, fh: [48, -96, 1], nh: [44, -92, 1], ff: [-36, 62, 1], nf: [-30, 58, 1], ta: 176, tc: -6, tl: 34, ea: 26, eo: 1, ep: 1.5, mo: 0 },
    pounce: { hx: -21, hy: -34, hr: 13, cx: 16, cy: -40, cr: 13, bry: 13, nx: 37, ny: -54, ha: -8, fh: [-62, 12, 1.2], nh: [-58, 8, 1.2], ff: [92, -10, 1.3], nf: [100, -16, 1.35], ta: 172, tc: 4, tl: 36, ea: 28, eo: 1, ep: 1.6, mo: 0.3 },
    rear: { bn: 1, hx: -5, hy: -17, hr: 16, cx: 2, cy: -40, cr: 14, bry: 14, nx: 5, ny: -63, ha: -4, fh: [14, -26, 1], nh: [18, -30, 1], ff: [128, -8, 1.3], nf: [136, -14, 1.35], ta: 190, tc: 60, tl: 34, ea: 4, eo: 1, ep: 1.2, mo: 0 },
    belly: { lu: 1, hx: -14, hy: -14, hr: 14, cx: 12, cy: -14, cr: 14, bry: 14.5, nx: 34, ny: -15, ha: -165, fh: [172, 26, 1.12], nh: [180, 30, 1.12], ff: [188, -34, 1.12], nf: [196, -40, 1.12], ta: 184, tc: -50, tl: 32, ea: 0, eo: 1, ep: 1.25, mo: 0 },
    flop: { hx: -16, hy: -12, hr: 12.5, cx: 12, cy: -12, cr: 12.5, bry: 12.5, nx: 36, ny: -14, ha: -18, fh: [70, 14, 1.05], nh: [76, 10, 1.05], ff: [80, 12, 1.1], nf: [86, 8, 1.15], ta: 186, tc: 30, tl: 34, ea: 8, eo: 0.55, ep: 1, mo: 0 },
    beg: { bn: 1, hx: -7, hy: -15, hr: 17, cx: 5, cy: -28, cr: 13.5, bry: 14, nx: 9, ny: -51, ha: -12, fh: [72, 22, 1], nh: [74, 18, 1], ff: [-2, 2, 1.18], nf: [96, 70, 1.05], ta: 120, tc: -80, tl: 34, ea: -4, eo: 1, ep: 1.3, mo: 0 },
    groom: { bn: 1, hx: -7, hy: -15, hr: 17, cx: 6, cy: -27, cr: 13.5, bry: 14, nx: 8, ny: -47, ha: 14, fh: [72, 22, 1], nh: [74, 18, 1], ff: [-2, 2, 1.18], nf: [176, -4, 1.02], ta: 190, tc: 165, tl: 32, ea: 4, eo: 0, ep: 1, mo: 0 },
    eat: { hx: -14, hy: -24, hr: 15, cx: 13, cy: -21, cr: 14.5, bry: 15.5, nx: 34, ny: -21, ha: 22, fh: [-4, 8, 1], nh: [-6, 10, 1], ff: [10, -14, 0.9], nf: [8, -12, 0.9], ta: 108, tc: -80, tl: 32, ea: 0, eo: 0, ep: 1, mo: 0 },
  };
  const KEYS = ["bn", "lu", "hx", "hy", "hr", "cx", "cy", "cr", "bry", "nx", "ny", "ha", "ta", "tc", "tl", "ea", "eo", "ep", "mo"];
  const LEGS = ["fh", "nh", "ff", "nf"];
  const copyPose = (p) => { const o = {}; KEYS.forEach((k) => (o[k] = p[k] || 0)); LEGS.forEach((l) => (o[l] = p[l].slice())); return o; };

  /* walking: one cycle, u from 0 to 1, per leg; rk blends towards a trot */
  const PHASE = { fh: 0, ff: 0.25, nh: 0.5, nf: 0.75 };
  const lerp = (a, b, k) => a + (b - a) * k;
  const sstep = (v) => v * v * (3 - 2 * v);
  const walkLeg = (u, front, rk) => {
    const fwd = lerp(front ? 32 : 28, front ? 46 : 40, rk), back = lerp(front ? -30 : -32, front ? -38 : -44, rk),
      fold = lerp(front ? -50 : -36, front ? -70 : -60, rk), ST = lerp(0.6, 0.45, rk);
    if (u < ST) { const k = u / ST; return [fwd + (back - fwd) * k, 5 * Math.sin(Math.PI * k)]; }
    const v = (u - ST) / (1 - ST);
    return [back + (fwd - back) * sstep(v), fold * Math.sin(Math.PI * Math.min(1, v * 1.15))];
  };

  /* ---------- The element ---------- */
  const css = `
  .kitty { position: fixed; left: 0; top: 0; z-index: 60; width: 180px; height: 120px; pointer-events: none; will-change: transform; }
  .kitty.off { display: none; }
  .kitty .flip { position: absolute; inset: 0; transform-origin: 90px 105px; transition: transform .28s cubic-bezier(.4, 0, .2, 1); }
  .kitty.left .flip { transform: scaleX(-1); }
  .kitty.small .flip { transform: scale(.78); } .kitty.small.left .flip { transform: scale(-.78, .78); }
  .kitty svg.body { position: absolute; left: 0; top: 0; width: 180px; height: 120px; overflow: visible; filter: drop-shadow(0 0 .6px rgba(244, 236, 233, .3)) drop-shadow(0 8px 16px rgba(255, 74, 61, .28)); }
  .kitty .rig path, .kitty .rig ellipse, .kitty .rig circle { pointer-events: visiblePainted; cursor: pointer; }
  .kitty .iris { fill: #F4C24F; stroke: #C88A1F; stroke-width: .6; transition: fill .6s; }
  .kitty .pupil { fill: #070404; }
  .kitty.night .pupil { display: none; }
  .kitty.night .iris { fill: #FFD36B; filter: url(#ap-eye-glow); }
  .kitty .hearts { position: absolute; left: 86px; top: 22px; width: 60px; height: 40px; display: none; }
  .kitty.purr .hearts { display: block; }
  .kitty .hearts svg { position: absolute; width: 14px; height: 14px; animation: kHeart 1.4s ease-out infinite; }
  .kitty .hearts svg:nth-child(2) { left: 20px; top: -6px; width: 11px; height: 11px; animation-delay: .45s; }
  .kitty .hearts svg:nth-child(3) { left: 36px; top: 2px; animation-delay: .9s; }
  @keyframes kHeart { 0% { opacity: 0; transform: translateY(0) scale(.6); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-46px) scale(1.1); } }
  .kitty .zz { position: absolute; left: 120px; top: 26px; display: none; font: 600 12px/1 var(--body, sans-serif); color: #BFB2AE; }
  .kitty.sleeping .zz { display: block; }
  .kitty .zz i { position: absolute; font-style: normal; animation: kZ 2.4s ease-out infinite; opacity: 0; }
  .kitty .zz i:nth-child(2) { left: 7px; top: -7px; font-size: 10px; animation-delay: .8s; } .kitty .zz i:nth-child(3) { left: 13px; top: -14px; font-size: 8px; animation-delay: 1.6s; }
  @keyframes kZ { 0% { opacity: 0; transform: translate(0, 0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(14px, -24px); } }
  .kitty .bubble { position: absolute; left: 108px; top: -18px; width: 44px; height: 38px; border-radius: 18px 18px 18px 5px; background: #F4ECE9; display: grid; place-items: center; pointer-events: auto; cursor: pointer; transform-origin: 0 100%; transform: scale(0); opacity: 0; transition: transform .35s cubic-bezier(.34, 1.56, .64, 1), opacity .2s; box-shadow: 0 6px 18px rgba(0, 0, 0, .35); }
  .kitty .bubble svg { width: 28px; height: 20px; }
  .kitty.begging .bubble { transform: scale(1); opacity: 1; }
  .kitty.left .bubble { left: 28px; border-radius: 18px 18px 5px 18px; transform-origin: 100% 100%; }
  .kitty.small .bubble { left: 98px; top: -6px; } .kitty.small.left .bubble { left: 38px; }
  .kitty-fx { position: fixed; inset: 0; z-index: 59; pointer-events: none; overflow: hidden; }
  .kitty-fx .claw { position: absolute; left: 0; top: 0; width: 70px; height: 60px; overflow: visible; animation: kClaw 5.5s ease-out forwards; }
  @keyframes kClaw { 0% { opacity: 0; transform: var(--t) scale(.9); } 6% { opacity: 1; transform: var(--t) scale(1); } 70% { opacity: 1; } 100% { opacity: 0; transform: var(--t); } }
  .kitty-fx .rat { position: absolute; left: 0; top: 0; width: 60px; height: 30px; overflow: visible; pointer-events: auto; cursor: pointer; transition: opacity .6s; }
  .kitty-fx .treat { position: absolute; left: 0; top: 0; width: 22px; height: 14px; overflow: visible; }
  .kitty-toy { position: fixed; inset: 0; z-index: 61; pointer-events: none; overflow: visible; width: 100vw; height: 100vh; }
  .cat-toggle.toy-btn { left: 78px; right: auto; }
  .cat-toggle.toy-btn svg { width: 26px; height: 26px; }
  .cat-toggle.toy-btn[aria-pressed="true"] { color: #FF4A3D; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .09), 0 0 22px rgba(255, 74, 61, .45); }
  .gate-on .kitty { z-index: 210; animation: kIn .3s ease both; } .gate-off .kitty { z-index: 210; }
  @keyframes kIn { from { opacity: 0; } }
  @media (hover: none) { .cat-toggle.toy-btn { display: none !important; } }
  @media (prefers-reduced-motion: reduce) { .kitty, .kitty-fx, .kitty-toy { display: none !important; } }
  `;
  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const el = document.createElement("div");
  el.className = "kitty" + (catOn ? "" : " off") + (touch ? " small" : "");
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="flip"><svg class="body" viewBox="-90 -105 180 120">${RIG}</svg><div class="hearts">${[0, 1, 2].map(() => `<svg viewBox="0 0 24 24"><path d="${heartPath}" fill="#FF4A3D"/></svg>`).join("")}</div><div class="zz"><i>z</i><i>z</i><i>z</i></div></div>
    <div class="bubble" title="Give her a treat"><svg viewBox="0 0 28 20"><path d="M3 10 C 7 3, 16 2, 21 10 C 16 18, 7 17, 3 10 Z" fill="#E8833A"/><path d="M20 10 L 27 4 L 26 10 L 27 16 Z" fill="#E8833A"/><circle cx="8.5" cy="9" r="1.4" fill="#2A1E1C"/><path d="M12 6 q2 4 0 8" stroke="#C8622A" stroke-width="1.2" fill="none"/></svg></div>`;
  document.body.appendChild(el);
  const svg = el.querySelector("svg.body");
  const q = (s) => svg.querySelector(s);
  const R = {
    hip: q(".hip"), mid: q(".mid"), chest: q(".chest"), tail: q(".tail"), tip: q(".tip"), head: q(".head"),
    earL: q(".ear-l"), earR: q(".ear-r"), eyesOpen: q(".eyes-open"), eyesShut: q(".eyes-shut"), mouth: q(".mouth"), carry: q(".carry"),
    eyes: [...svg.querySelectorAll(".eye")].map((g) => ({ g, x: +g.dataset.x, pup: g.querySelector(".pup") })),
    legs: {},
  };
  LEGS.forEach((id) => { const g = q(".lg-" + id); R.legs[id] = { th: g.querySelector(".th"), sh: g.querySelector(".sh"), pw: g.querySelector(".pw"), bn: g.querySelector(".bn") }; });
  const bubble = el.querySelector(".bubble");
  const fx = document.createElement("div"); fx.className = "kitty-fx"; fx.setAttribute("aria-hidden", "true"); document.body.appendChild(fx);

  /* ---------- Drawing one frame ---------- */
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const legGeo = (ax, ay, L) => {
    const [a, b, s] = L, T = 8 * s, S = 7.6 * s;
    const kx = ax + T * Math.sin(a * D2R), ky = ay + T * Math.cos(a * D2R);
    const px = kx + S * Math.sin((a + b) * D2R), py = ky + S * Math.cos((a + b) * D2R);
    return [kx, ky, px, py, a + b];
  };
  const legAttach = (P, id) => {
    const rear = id[1] === "h", far = id[0] === "f";
    const up = P.lu || 0;
    return rear ? [P.hx + (far ? 3 : -2), P.hy + P.hr * lerp(0.5, -0.45, up) - (far ? 1 : 0)] : [P.cx + (far ? -1 : 4), P.cy + P.cr * lerp(0.52, -0.45, up) - (far ? 1 : 0)];
  };
  const paws = {};
  const draw = (P, gaze, shut) => {
    R.hip.setAttribute("cx", f1(P.hx)); R.hip.setAttribute("cy", f1(P.hy)); R.hip.setAttribute("rx", f1(P.hr * 1.08)); R.hip.setAttribute("ry", f1(P.hr));
    R.chest.setAttribute("cx", f1(P.cx)); R.chest.setAttribute("cy", f1(P.cy)); R.chest.setAttribute("rx", f1(P.cr)); R.chest.setAttribute("ry", f1(P.cr * 0.96));
    const mx = (P.hx + P.cx) / 2, my = (P.hy + P.cy) / 2, dx = P.cx - P.hx, dy = P.cy - P.hy, d = Math.hypot(dx, dy);
    R.mid.setAttribute("cx", f1(mx)); R.mid.setAttribute("cy", f1(my)); R.mid.setAttribute("rx", f1(d / 2 + (P.hr + P.cr) * 0.35)); R.mid.setAttribute("ry", f1(P.bry));
    R.mid.setAttribute("transform", `rotate(${f1(Math.atan2(dy, dx) / D2R)} ${f1(mx)} ${f1(my)})`);
    LEGS.forEach((id) => {
      const [ax, ay] = legAttach(P, id), [kx, ky, px, py, th] = legGeo(ax, ay, P[id]), E = R.legs[id];
      E.th.setAttribute("d", `M${f1(ax)} ${f1(ay)}L${f1(kx)} ${f1(ky)}`);
      E.sh.setAttribute("d", `M${f1(kx)} ${f1(ky)}L${f1(px)} ${f1(py)}`);
      const ox = px + 1.2 * Math.cos(th * D2R), oy = py - 1.2 * Math.sin(th * D2R);
      E.pw.setAttribute("cx", f1(ox)); E.pw.setAttribute("cy", f1(oy)); E.pw.setAttribute("transform", `rotate(${f1(-th)} ${f1(ox)} ${f1(oy)})`);
      const bo = id[0] === "n" ? Math.max(P.lu || 0, id === "nf" ? P.bn || 0 : 0) : 0;
      E.bn.setAttribute("opacity", bo.toFixed(2));
      if (bo > 0.02) E.bn.setAttribute("transform", `translate(${f1(ox)} ${f1(oy)}) rotate(${f1(180 - th)})`);
      paws[id] = [ox, oy];
    });
    /* tail: three segments that curl a little more along the way */
    const bx = P.hx - P.hr * 0.86, by = P.hy - P.hr * 0.3, l = P.tl / 3, pts = [[bx, by]];
    let ang = P.ta;
    for (let i = 0; i < 3; i++) {
      const [x, y] = pts[i];
      pts.push([x + l * Math.cos(ang * D2R), y - l * Math.sin(ang * D2R)]);
      ang += (P.tc / 3) * (i === 2 ? 1.25 : 1) + (P.tw || 0) * (i + 1) * 0.7;
    }
    let dd = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < 3; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(3, i + 2)];
      dd += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    R.tail.setAttribute("d", dd); R.tip.setAttribute("cx", f1(pts[3][0])); R.tip.setAttribute("cy", f1(pts[3][1]));
    R.head.setAttribute("transform", `translate(${f1(P.nx)} ${f1(P.ny)}) rotate(${f1(P.ha)})`);
    R.earL.setAttribute("transform", `rotate(${f1(-P.ea)} -10 -15)`); R.earR.setAttribute("transform", `rotate(${f1(P.ea)} 10 -14)`);
    const eo = clamp(P.eo, 0, 1), closed = shut || eo < 0.16;
    R.eyesOpen.setAttribute("opacity", closed ? "0" : "1"); R.eyesShut.setAttribute("opacity", closed ? "1" : "0");
    if (!closed) R.eyes.forEach((E) => {
      E.g.setAttribute("transform", `translate(0 ${f1(0)}) scale(1 ${eo.toFixed(2)})`);
      E.pup.setAttribute("transform", `translate(${f1(gaze[0] + E.x)} ${f1(gaze[1])}) scale(${P.ep.toFixed(2)}) translate(${f1(-E.x)} 0)`);
    });
    R.mouth.setAttribute("ry", f1(P.mo * 3.2)); R.mouth.setAttribute("rx", f1(1.6 + P.mo * 1.6));
  };

  /* ---------- Where she is and what she's up to ---------- */
  let VW = innerWidth, VH = innerHeight;
  addEventListener("resize", () => { VW = innerWidth; VH = innerHeight; }, { passive: true });
  const SC = touch ? 0.78 : 1;
  const rig = svg.querySelector(".rig");
  const opening = root.classList.contains("gate-on");
  let saved = null; try { saved = JSON.parse(sessionStorage.getItem("ap-cat-at")); } catch { }
  const bounds = () => touch
    ? { x0: 46, x1: VW - 46, y0: Math.max(140, VH * 0.42), y1: VH - 10 }
    : { x0: 70, x1: VW - 70, y0: 150, y1: VH - 12 };
  const clampPt = (x, y) => {
    const b = bounds(); x = clamp(x, b.x0, b.x1); y = clamp(y, b.y0, b.y1);
    if (!touch && x > VW - 260 && y > VH - 76) y = VH - 76; /* keep clear of the hosting badge */
    return [x, y];
  };
  const homeSpot = () => touch ? [64, VH - 12] : [110, VH - 22];
  const start = opening ? [VW / 2, VH / 2 + 48] : saved ? clampPt(saved[0], saved[1]) : homeSpot();
  const st = {
    x: start[0], y: start[1], left: false, flipT: 0, tgt: null, want: 0, speed: 0, walkU: 0, trot: 0,
    air: null, lift: 0, tilt: 0, look: null, roll: null, blinkAt: 0, blinkT: -1,
    mods: {}, purr: false, petting: false, petT: 0, carry: false, sleeping: false, begging: false,
    noticed: false, noticeCool: 0, interest: 0, forced: null,
    wanderAt: 0, ratAt: 0, scratchAt: 0, lastSocial: 0, restSince: 0, pets: 0,
  };
  addEventListener("pagehide", () => { try { sessionStorage.setItem("ap-cat-at", JSON.stringify([Math.round(st.x), Math.round(st.y)])); } catch { } });
  let T = performance.now() / 1000;
  st.wanderAt = T + rand(30, 60); st.ratAt = T + rand(70, 140); st.scratchAt = T + rand(90, 170); st.noticeCool = T + (opening ? 6 : 2);

  let cur = copyPose(POSES.sit), tgtP = POSES.sit, tau = 0.3, poseName = "sit";
  const setPose = (name, t = 0.3) => { poseName = name; tgtP = POSES[name]; tau = t; };
  const setLeft = (left) => {
    if (left === st.left || T - st.flipT < 0.35) return;
    st.left = left; st.flipT = T; el.classList.toggle("left", left);
  };
  const faceTo = (x) => { if (Math.abs(x - st.x) > 14) setLeft(x < st.x); };
  const sgn = () => (st.left ? -1 : 1);
  const toWorld = (lx, ly) => [st.x + sgn() * lx * SC, st.y - st.lift + ly * SC];
  const headPos = () => toWorld(cur.nx, cur.ny);
  const pawPos = () => toWorld(...(paws.nf || [20, -2]));

  /* ---------- You: the cursor ---------- */
  let mx = VW / 2, my = VH / 2, mMoved = 0, mLast = 0, mHere = false;
  const cursorPt = () => [mx, my];
  addEventListener("mousemove", (e) => {
    const d = Math.hypot(e.clientX - mx, e.clientY - my);
    mx = e.clientX; my = e.clientY; mMoved += d; mLast = T; mHere = true;
  }, { passive: true });
  document.addEventListener("mouseleave", () => { mHere = false; });
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  /* ---------- Things she leaves on the screen ---------- */
  const said = new Set((() => { try { return JSON.parse(sessionStorage.getItem("ap-cat-said")) || []; } catch { return []; } })());
  let lastSay = 0;
  const sayOnce = (key, msg, ms = 3000) => {
    if (said.has(key) || T - lastSay < 8) return;
    said.add(key); lastSay = T; say(msg, ms);
    try { sessionStorage.setItem("ap-cat-said", JSON.stringify([...said])); } catch { }
  };
  const claw = (x, y, ang = 0, size = 1) => {
    const g = document.createElementNS(NS, "svg");
    g.setAttribute("class", "claw"); g.setAttribute("viewBox", "-35 -30 70 60");
    const lines = [-11, 0, 11].map((o, i) => {
      const w = 2.6 - Math.abs(i - 1) * 0.5, j = rand(-2, 2);
      return `<path d="M${o - 6 + j} -22 Q${o + 1} 0 ${o + 5 + j} 22 L${o + 3.2 + j} 22 Q${o - 1.2} 0 ${o - 6 - w + j} -22 Z" fill="#2A0605"/><path d="M${o - 5 + j} -18 Q${o + 1} 0 ${o + 4 + j} 18" stroke="#FF4A3D" stroke-width=".9" fill="none" opacity=".9"/>`;
    }).join("");
    g.innerHTML = `<g style="filter:drop-shadow(0 0 4px rgba(255,74,61,.75))">${lines}</g><g fill="rgba(244,236,233,.5)">${[0, 1, 2, 3].map(() => `<circle cx="${rand(-16, 16).toFixed(1)}" cy="${rand(-24, 24).toFixed(1)}" r=".7"/>`).join("")}</g>`;
    g.style.setProperty("--t", `translate(${(x - 35).toFixed(0)}px, ${(y - 30).toFixed(0)}px) rotate(${ang.toFixed(0)}deg) scale(${size.toFixed(2)})`);
    fx.appendChild(g);
    setTimeout(() => g.remove(), 5600);
  };
  const dropRat = (x, y) => {
    const r = document.createElementNS(NS, "svg");
    r.setAttribute("class", "rat"); r.setAttribute("viewBox", "-30 -15 60 30");
    r.innerHTML = RAT;
    const flipR = st.left ? -1 : 1;
    let ry = y - 26;
    const fall = () => { ry = Math.min(y - 8, ry + 2.4); r.style.transform = `translate(${(x - 30).toFixed(0)}px, ${ry.toFixed(0)}px) scaleX(${flipR}) rotate(180deg)`; if (ry < y - 8) requestAnimationFrame(fall); };
    fall();
    fx.appendChild(r);
    let gone = false;
    const leave = (run) => {
      if (gone) return; gone = true;
      if (!run) { r.style.opacity = "0"; setTimeout(() => r.remove(), 700); return; }
      /* it was only pretending */
      const dir = x < VW / 2 ? -1 : 1, t0 = performance.now();
      const go = (now) => {
        const k = (now - t0) / 900, xx = x + dir * k * (VW * 0.7);
        r.style.transform = `translate(${(xx - 30).toFixed(0)}px, ${(y - 14 - Math.abs(Math.sin(k * 30)) * 3).toFixed(0)}px) scaleX(${dir})`;
        if (k < 1) requestAnimationFrame(go); else r.remove();
      };
      requestAnimationFrame(go);
      say("Turns out the rat was only pretending.", 2600);
      st.watchRun = T;
    };
    r.addEventListener("click", () => leave(true));
    r.addEventListener("touchstart", () => leave(true), { passive: true });
    setTimeout(() => leave(false), 16000);
  };
  const dropTreat = (x, y) => {
    const t = document.createElementNS(NS, "svg");
    t.setAttribute("class", "treat"); t.setAttribute("viewBox", "0 0 28 20");
    t.innerHTML = bubble.querySelector("svg").innerHTML;
    let ty = y - 70, vy = 0;
    const fall = () => { vy += 0.7; ty = Math.min(y - 10, ty + vy); t.style.transform = `translate(${(x - 11).toFixed(0)}px, ${ty.toFixed(0)}px)`; if (ty < y - 10) requestAnimationFrame(fall); };
    fall(); fx.appendChild(t);
    return t;
  };

  /* ---------- The fish toy: a string with real weight, swinging from your cursor ---------- */
  const toy = { on: false, N: 15, L: 9, p: [], caught: false };
  const toySvg = document.createElementNS(NS, "svg");
  toySvg.setAttribute("class", "kitty-toy"); toySvg.setAttribute("aria-hidden", "true"); toySvg.style.display = "none";
  toySvg.innerHTML = `<path class="str" stroke="rgba(244,236,233,.6)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <g class="fishy" style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.45)) drop-shadow(0 0 10px rgba(255,74,61,.35))">
      <g class="fbody"><path d="M0 2 C -8 6, -9 20, 0 27 C 9 20, 8 6, 0 2 Z" fill="#FF5A3C"/><path d="M0 26 L -7 36 L 0 33 L 7 36 Z" fill="#FF5A3C"/>
      <path d="M-5 13 q5 3 10 0 M-5.5 18 q5.5 3 11 0" stroke="#C7321F" stroke-width="1.2" fill="none"/><circle cx="-2.6" cy="8" r="1.5" fill="#1A0A08"/><circle cx="2.6" cy="8" r="1.5" fill="#1A0A08"/>
      <path d="M-6 11 L -11 9 L -7 15 Z M6 11 L 11 9 L 7 15 Z" fill="#F4ECE9" opacity=".85"/></g>
      <circle r="1.6" fill="#F4ECE9"/>
    </g>`;
  document.body.appendChild(toySvg);
  const strEl = toySvg.querySelector(".str"), fishEl = toySvg.querySelector(".fishy"), fBody = toySvg.querySelector(".fbody");
  const toyReset = () => { toy.p = Array.from({ length: toy.N }, (_, i) => ({ x: mx, y: my + i * toy.L, px: mx, py: my + i * toy.L })); toy.caught = false; };
  const toyEnd = () => { const e = toy.p[toy.N - 1]; return [e.x, e.y + 14]; };
  const toyStep = (dt) => {
    const sub = 3, h = Math.min(dt, 1 / 30) / sub, g = 1500;
    for (let s = 0; s < sub; s++) {
      for (let i = 1; i < toy.N; i++) {
        const q = toy.p[i], drag = i === toy.N - 1 ? 0.972 : 0.986;
        const vx = (q.x - q.px) * drag, vy = (q.y - q.py) * drag;
        q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + g * h * h;
      }
      const a = toy.p[0]; a.x = a.px = mx; a.y = a.py = my;
      if (toy.caught) { const [px, py] = pawPos(), e = toy.p[toy.N - 1]; e.x = px; e.y = py - 10; }
      for (let it = 0; it < 10; it++) {
        for (let i = 0; i < toy.N - 1; i++) {
          const p1 = toy.p[i], p2 = toy.p[i + 1], dx = p2.x - p1.x, dy = p2.y - p1.y, d = Math.hypot(dx, dy) || 0.001, diff = (d - toy.L) / d;
          const w1 = i === 0 ? 0 : 0.5, w2 = i === 0 ? 1 : 0.5;
          p1.x += dx * diff * w1; p1.y += dy * diff * w1; p2.x -= dx * diff * w2; p2.y -= dy * diff * w2;
        }
        if (toy.caught) { const [px, py] = pawPos(), e = toy.p[toy.N - 1]; e.x = px; e.y = py - 10; }
      }
    }
  };
  const toyDraw = () => {
    const P = toy.p;
    let d = `M${f1(P[0].x)} ${f1(P[0].y)}`;
    for (let i = 1; i < P.length - 1; i++) { const xc = (P[i].x + P[i + 1].x) / 2, yc = (P[i].y + P[i + 1].y) / 2; d += `Q${f1(P[i].x)} ${f1(P[i].y)} ${f1(xc)} ${f1(yc)}`; }
    const e = P[P.length - 1], b = P[P.length - 3];
    d += `L${f1(e.x)} ${f1(e.y)}`;
    strEl.setAttribute("d", d);
    const ang = Math.atan2(e.y - b.y, e.x - b.x) / D2R - 90, sp = Math.hypot(e.x - e.px, e.y - e.py);
    fishEl.setAttribute("transform", `translate(${f1(e.x)} ${f1(e.y)}) rotate(${f1(ang)})`);
    fBody.setAttribute("transform", `rotate(${f1(Math.sin(T * 14) * Math.min(14, sp * 3))} 0 4)`);
  };
  const toyBat = (ix, iy) => { for (let i = toy.N - 4; i < toy.N; i++) { const k = (i - toy.N + 5) / 4; toy.p[i].px -= ix * k; toy.p[i].py -= iy * k; } };

  /* ---------- Behaviours. Each one runs a frame at a time and hands back control with yield. ---------- */
  function* wait(s, until) { const end = T + s; while (T < end) { if (until && until()) return false; yield; } return true; }
  const busy = () => toy.on || st.petting;
  function* walkTo(x, y, o = {}) {
    const [tx, ty] = o.free ? [x, y] : clampPt(x, y);
    setPose(o.pose || "stand", 0.22); st.want = (o.speed || 44) * SC; st.tgt = [tx, ty];
    st.sleeping = false; el.classList.remove("sleeping");
    let nextPause = T + rand(1.4, 3);
    while (st.tgt) {
      if (o.until && o.until()) { st.tgt = null; return false; }
      if (o.pauses && T > nextPause) {
        nextPause = T + rand(2.2, 4.5);
        if (Math.random() < o.pauses) {
          const keep = st.tgt; st.tgt = null;
          setPose(Math.random() < 0.6 ? "sit" : "stand", 0.3);
          if (Math.random() < 0.5) st.look = cursorPt;
          const ok = yield* wait(rand(0.7, 2), o.until);
          st.look = o.look || null;
          if (!ok) return false;
          if (Math.random() < (o.giveUp || 0)) return false;
          setPose(o.pose || "stand", 0.22); st.tgt = keep;
        }
      }
      yield;
    }
    return true;
  }
  function* eyeRoll() { if (isNight()) { yield* slowBlink(); return; } st.roll = T; yield* wait(1.35); }
  function* slowBlink() { st.mods.slow = T; yield* wait(1.6); delete st.mods.slow; }
  function* meow() { st.mods.meow = T; yield* wait(0.75); }
  function* stretch() {
    setPose("stretch", 0.5); st.mods.yawn = T + 0.4; yield* wait(1.9);
    delete st.mods.yawn; setPose("stand", 0.35); yield* wait(0.35);
  }
  function* swipe(atPt, marks = true) {
    st.mods.swipe = T; let struck = false;
    while (T - st.mods.swipe < 0.5) {
      if (!struck && T - st.mods.swipe > 0.22) {
        struck = true;
        const pp = pawPos(), tgt = atPt ? atPt() : pp;
        if (marks && dist(pp, tgt) < 120) claw(tgt[0], tgt[1], rand(-30, 10) * sgn(), 1);
        else if (marks) claw(pp[0] + sgn() * 10, pp[1] - 10, rand(-30, 10) * sgn(), 0.75);
      }
      yield;
    }
    delete st.mods.swipe;
  }

  function* hello() {
    setPose("sit", 0.2); st.look = null;
    yield* wait(0.45); yield* meow();
    while (root.classList.contains("gate-on")) yield;
    yield* wait(0.6);
    yield* walkTo(...homeSpot(), { speed: 52 });
  }

  function* rest() {
    const idle = T - mLast;
    let p;
    if (touch) p = pick(["sleep", "sleep", "loaf", "sit", "groom", "flop"]);
    else if (idle > 25 && Math.random() < 0.6) p = "sleep";
    else p = pick(["sit", "sit", "loaf", "loaf", "groom", "flop", "sleep"]);
    if (p === "groom") {
      setPose("groom", 0.4); st.mods.lick = true;
      yield* wait(rand(2.4, 4.2), () => busy() || st.noticed);
      delete st.mods.lick; p = "sit";
    }
    setPose(p, p === "sleep" ? 0.9 : 0.5);
    st.sleeping = p === "sleep"; el.classList.toggle("sleeping", st.sleeping);
    st.restSince = st.restSince || T;
    const end = T + rand(6, 12);
    let glanceAt = T + rand(1.5, 4);
    while (T < end) {
      if (busy() || st.noticed || T > st.wanderAt || T > st.ratAt || T > st.scratchAt) break;
      if (!st.sleeping && T > glanceAt) {
        glanceAt = T + rand(2, 5);
        const r = Math.random();
        st.look = r < 0.35 && mHere ? cursorPt : r < 0.7 ? (() => { const pt = [st.x + rand(-300, 300), st.y + rand(-200, 60)]; return () => pt; })() : null;
      }
      yield;
    }
    st.look = null;
    if (st.sleeping) {
      st.sleeping = false; el.classList.remove("sleeping");
      setPose("loaf", 0.8); yield* wait(rand(0.8, 1.6));
      if (!st.noticed && !busy() && Math.random() < 0.7) yield* stretch();
      st.restSince = 0;
    }
  }

  function* wander() {
    st.wanderAt = T + rand(touch ? 26 : 35, touch ? 50 : 75);
    const b = bounds();
    let x = clamp(st.x + rand(-520, 520), b.x0, b.x1), y = clamp(st.y + rand(-300, 300), b.y0, b.y1);
    if (touch && Math.random() < 0.55) [x, y] = homeSpot();
    if (Math.random() < 0.35) yield* stretch();
    yield* walkTo(x, y, { speed: rand(32, 44), pauses: 0.35, until: busy });
    st.restSince = 0;
  }

  function* scratchScreen() {
    st.scratchAt = T + rand(120, 220);
    const b = bounds();
    yield* walkTo(st.x + rand(-260, 260), st.y + rand(-140, 80), { speed: 42, pauses: 0.2, until: busy });
    if (busy()) return;
    if (Math.random() < 0.5) setLeft(!st.left);
    setPose("rear", 0.45); yield* wait(0.5, busy);
    st.mods.scratch = T; let next = T + 0.2, n = 0;
    while (T - st.mods.scratch < rand(1.8, 2.4) && !busy()) {
      if (T > next) {
        next = T + 0.34; n++;
        const leg = n % 2 ? "nf" : "ff", p0 = toWorld(...(paws[leg] || [10, -60]));
        claw(p0[0] + sgn() * 6, p0[1] + 8, sgn() * rand(-12, 6), 0.7);
      }
      yield;
    }
    delete st.mods.scratch;
    sayOnce("scratch", touch ? "She's sharpening her claws on your screen. Sorry about that." : "She's using your screen as a scratching post. Sorry about that.");
    setPose("sit", 0.4); yield* wait(0.6);
    setPose("groom", 0.4); st.mods.lick = true; yield* wait(rand(1.6, 2.6), busy); delete st.mods.lick;
  }

  function* bringRat() {
    st.ratAt = T + rand(170, 320);
    const side = st.x < VW / 2 ? -1 : 1, ex = side < 0 ? -110 : VW + 110;
    yield* walkTo(ex, st.y, { speed: 68, free: true, until: () => toy.on });
    if (toy.on) return;
    yield* wait(rand(2.5, 4.5), () => toy.on);
    if (toy.on) { st.x = clampPt(st.x, st.y)[0]; return; }
    st.carry = true;
    const goal = touch ? [VW * rand(0.35, 0.65), VH - rand(14, 40)] : mHere ? [mx + (side < 0 ? -70 : 70), my + 36] : [VW * rand(0.3, 0.7), VH - 60];
    yield* walkTo(goal[0], goal[1], { speed: 62, pauses: 0.1, until: () => toy.on });
    st.carry = false;
    if (toy.on) return;
    setPose("sit", 0.35); yield* wait(0.35);
    const [rx] = toWorld(30, 0); dropRat(rx, st.y);
    st.mods.proud = true;
    if (mHere) st.look = cursorPt;
    yield* meow();
    say(pick(["She brought you a rat. In cat, that means you're family.", "A gift. She caught it herself. Please act impressed."]), 3600);
    yield* wait(rand(3, 5), busy);
    delete st.mods.proud; st.look = null;
  }

  function* notice() {
    st.noticeCool = T + rand(14, 30);
    let stretched = false;
    if (st.sleeping || poseName === "sleep") {
      st.sleeping = false; el.classList.remove("sleeping");
      setPose("loaf", 0.9); yield* wait(rand(1, 1.8), busy);
      st.look = cursorPt; yield* wait(rand(0.8, 1.4), busy);
      stretched = Math.random() < 0.5;
    }
    if (poseName === "stand" || poseName === "flop") setPose("sit", 0.4);
    st.look = cursorPt; st.mods.perk = true;
    faceTo(mx);
    const ok = yield* wait(rand(1.1, 2.4), busy);
    delete st.mods.perk;
    if (!ok) return;
    const r = Math.random();
    if (r < 0.3) {
      yield* eyeRoll();
      st.look = null; setPose(pick(["loaf", "sit"]), 0.5);
      if (!said.has("roll")) sayOnce("roll", "She saw you. She's choosing not to care.", 2600);
      return;
    }
    if (r < 0.44) {
      st.mods.flick = true; yield* wait(rand(2.5, 4.5), busy); delete st.mods.flick;
      st.look = null; return;
    }
    if (!stretched && (st.restSince && T - st.restSince > 8 || Math.random() < 0.4)) yield* stretch();
    st.restSince = 0;
    const there = yield* approach();
    if (there) yield* social();
    st.look = null; st.noticeCool = T + rand(20, 45);
  }
  const nearYou = () => { const side = st.x < mx ? -1 : 1; return [mx + side * rand(60, 84), my + 34]; };
  function* approach() {
    for (let i = 0; i < 3; i++) {
      const goal = nearYou();
      st.look = cursorPt;
      const ok = yield* walkTo(goal[0], goal[1], { speed: rand(36, 50), pauses: 0.35, giveUp: 0.12, look: cursorPt, until: () => busy() || dist([mx, my + 34], goal) > 230 || !mHere });
      if (busy()) return false;
      if (ok) { faceTo(mx); return true; }
      setPose("sit", 0.35);
      if (Math.random() < 0.4) { yield* eyeRoll(); return false; }
      yield* wait(rand(0.6, 1.4), busy);
    }
    return false;
  }
  function* social() {
    st.look = cursorPt; faceTo(mx);
    const r = Math.random();
    if (r < 0.26) yield* weave();
    else if (r < 0.46) yield* askPets();
    else if (r < 0.64) yield* askTreat();
    else if (r < 0.82) yield* swatYou();
    else yield* stare();
    st.lastSocial = T;
  }
  function* weave() {
    sayOnce("weave", "She's circling your feet. That's cat for \"you're mine now\".", 3200);
    const loops = rand(1.1, 1.7), n = Math.round(loops * 9);
    for (let i = 0; i <= n && !busy() && mHere; i++) {
      const a = (i / 9) * Math.PI * 2 * (st.x < mx ? 1 : -1) + Math.PI;
      st.mods.rub = true;
      yield* walkTo(mx + Math.cos(a) * 62, my + 102 + Math.sin(a) * 14, { speed: 40, until: busy });
    }
    delete st.mods.rub;
    if (busy()) return;
    faceTo(mx); setPose("flop", 0.6); st.look = cursorPt;
    yield* wait(rand(3.5, 6), busy);
  }
  function* askPets() {
    setPose("belly", 0.45); st.mods.paddle = true;
    sayOnce("belly", "She's showing you her belly. Hover over her to give rubs.", 3200);
    const ok = yield* wait(rand(6, 9), () => st.petting || toy.on);
    delete st.mods.paddle;
    if (!ok) return;
    setPose("sit", 0.4);
    if (!isNight() && Math.random() < 0.6) yield* eyeRoll();
    yield* walkTo(st.x + sgn() * -rand(80, 160), st.y + rand(-30, 30), { speed: 40 });
  }
  let treatGiven = false;
  function* askTreat() {
    setPose("beg", 0.4); st.begging = true; el.classList.add("begging"); treatGiven = false;
    sayOnce("treat", touch ? "She wants a treat. Tap the bubble." : "She wants a treat. Click the bubble.", 3000);
    let meowAt = T + 0.6;
    const end = T + rand(7, 9);
    while (T < end && !treatGiven && !toy.on) {
      if (T > meowAt) { meowAt = T + rand(1.4, 2.2); st.mods.meow = T; }
      yield;
    }
    st.begging = false; el.classList.remove("begging");
    if (treatGiven) {
      const [tx] = toWorld(34, 0), tr = dropTreat(tx, st.y);
      yield* wait(0.55);
      setPose("eat", 0.3); st.mods.chomp = true; st.purr = true;
      yield* wait(2.2);
      tr.remove(); delete st.mods.chomp;
      setPose("sit", 0.4); yield* wait(rand(1.6, 2.6), busy); st.purr = false;
      say("Treat accepted. She'll remember this.", 2400);
      return;
    }
    if (toy.on) return;
    setPose("sit", 0.35); yield* eyeRoll();
    sayOnce("notreat", "No treat? Noted.", 2000);
    yield* walkTo(st.x + sgn() * -rand(90, 180), st.y + rand(-30, 30), { speed: 42 });
  }
  function* swatYou() {
    setPose("crouch", 0.25); faceTo(mx); st.mods.flick = true;
    yield* wait(0.6, busy);
    st.mods.wiggle = true; yield* wait(rand(0.4, 0.7), busy); delete st.mods.wiggle;
    if (busy()) { delete st.mods.flick; return; }
    setPose("sit", 0.18);
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) { yield* swipe(cursorPt); yield* wait(rand(0.15, 0.35)); }
    delete st.mods.flick;
    sayOnce("swat", "She scratched you. Well, the screen. Same thing to her.", 2800);
    setPose("groom", 0.4); st.mods.lick = true; yield* wait(rand(1.6, 2.4), busy); delete st.mods.lick;
    setPose("sit", 0.4);
  }
  function* stare() {
    setPose("sit", 0.4); st.look = cursorPt;
    yield* wait(rand(1.5, 2.5), busy);
    yield* slowBlink();
    sayOnce("blink", "A slow blink. In cat, that's \"I trust you\".", 2800);
    yield* wait(rand(1.5, 3), busy);
  }

  function* petted() {
    st.tgt = null; st.speed = 0; st.sleeping = false; el.classList.remove("sleeping");
    const wasBelly = poseName === "belly";
    if (!wasBelly && poseName !== "sit" && poseName !== "loaf" && poseName !== "flop") setPose("sit", 0.35);
    st.purr = true; st.petT = T;
    let decided = false;
    while (st.petting) {
      if (!decided && T - st.petT > 4.5) {
        decided = true;
        const r = Math.random();
        if (r < 0.3 && poseName !== "belly") { setPose("belly", 0.5); st.mods.paddle = true; }
        else if (r < 0.48 || (wasBelly && r < 0.6)) {
          st.purr = false;
          yield* swipe(cursorPt);
          say(poseName === "belly" ? "Belly rubs were a trap. Classic." : "Enough pets. She has boundaries.", 2600);
          setPose("sit", 0.3);
          yield* wait(0.4);
          delete st.mods.paddle;
          const away = [st.x - sgn() * rand(110, 200), st.y + rand(-40, 40)];
          st.petting = false;
          yield* walkTo(...away, { speed: 52 });
          return;
        }
      }
      yield;
    }
    yield* wait(rand(0.9, 1.6), () => st.petting);
    st.purr = false; delete st.mods.paddle;
    if (poseName === "belly") setPose("sit", 0.5);
  }

  /* ---------- Playing with the fish ---------- */
  const fishPt = () => toyEnd();
  function* play() {
    sayOnce("toy", "Fish toy out. She's pretending she isn't interested.", 2800);
    let started = T, budget = rand(26, 44);
    st.sleeping = false; el.classList.remove("sleeping");
    if (poseName === "sleep") { setPose("loaf", 0.6); yield* wait(1); }
    st.look = fishPt;
    yield* wait(rand(0.6, 1.4), () => !toy.on);
    while (toy.on) {
      if (T - started > budget) {
        setPose("flop", 0.7); st.look = fishPt;
        sayOnce("tired", "She's tired. Five more minutes and she'll be back.", 2600);
        yield* wait(rand(10, 18), () => !toy.on);
        started = T; budget = rand(24, 40); continue;
      }
      const F = fishPt(), H = headPos(), d = dist(F, H);
      st.look = fishPt; faceTo(F[0]);
      if (d < 78 && F[1] < st.y - 18) {
        setPose("sit", 0.22);
        const n = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n && toy.on; i++) {
          st.mods.swipe = T; st.mods.swipeUp = true; let hit = false;
          while (T - st.mods.swipe < 0.5) {
            if (!hit && T - st.mods.swipe > 0.22) { hit = true; if (dist(pawPos(), fishPt()) < 60) toyBat(sgn() * rand(9, 15), rand(-12, -4)); }
            yield;
          }
          delete st.mods.swipe; delete st.mods.swipeUp;
          yield* wait(rand(0.15, 0.5), () => !toy.on);
        }
        continue;
      }
      if (d < 300) {
        const start = fishPt();
        st.mods.flick = true;
        const ok = yield* walkTo(F[0] - Math.sign(F[0] - st.x || 1) * 105, F[1] + 26, { speed: 24, pose: "crouch", look: fishPt, until: () => !toy.on || dist(fishPt(), start) > 150 });
        if (!toy.on) break;
        if (!ok) { delete st.mods.flick; continue; }
        faceTo(fishPt()[0]); setPose("crouch", 0.2);
        st.mods.wiggle = true; yield* wait(rand(0.45, 1.1), () => !toy.on); delete st.mods.wiggle; delete st.mods.flick;
        if (!toy.on) break;
        yield* pounce();
        continue;
      }
      yield* walkTo(F[0] - Math.sign(F[0] - st.x || 1) * 190, F[1] + 26, { speed: 74, look: fishPt, until: () => !toy.on || dist(fishPt(), F) > 220 });
      if (Math.random() < 0.3 && toy.on) { setPose("sit", 0.3); yield* wait(rand(0.7, 1.8), () => !toy.on); }
    }
    st.look = null; delete st.mods.flick; delete st.mods.wiggle;
  }
  function* pounce() {
    const F = fishPt(), dir = Math.sign(F[0] - st.x) || 1;
    const [lx, ly] = clampPt(F[0] - dir * 26, F[1] + 24);
    const D = Math.hypot(lx - st.x, ly - st.y);
    st.air = { t0: T, dur: 0.42 + D / 1100, x0: st.x, y0: st.y, x1: lx, y1: ly, h: 26 + D * 0.16 };
    setPose("pounce", 0.08); faceTo(lx);
    while (st.air) yield;
    setPose("crouch", 0.1);
    const pp = pawPos();
    if (toy.on && dist(pp, fishPt()) < 46) {
      toy.caught = true; st.mods.hold = true; st.mods.chomp = true;
      sayOnce("catch", "Got it! She'd like you to know she meant to do that.", 2800);
      const t0 = T, hold = rand(0.9, 2.2);
      while (toy.on && T - t0 < hold && dist(cursorPt(), pawPos()) < 230) yield;
      toy.caught = false; delete st.mods.hold; delete st.mods.chomp;
      toyBat(rand(-6, 6), -10);
      setPose("sit", 0.25); yield* wait(rand(0.4, 0.9), () => !toy.on);
    } else {
      yield* wait(0.25);
      setPose("sit", 0.3);
      if (Math.random() < 0.5) { st.mods.lick = true; setPose("groom", 0.35); yield* wait(1.1, () => !toy.on); delete st.mods.lick; }
      sayOnce("miss", "Missed. She's acting like she wasn't even trying.", 2600);
    }
  }

  function* life(first) {
    if (first && opening) yield* hello();
    for (;;) {
      if (st.petting) { yield* petted(); continue; }
      if (toy.on) { yield* play(); continue; }
      if (st.noticed) { st.noticed = false; yield* notice(); continue; }
      if (T > st.ratAt) { yield* bringRat(); continue; }
      if (T > st.scratchAt) { yield* scratchScreen(); continue; }
      if (T > st.wanderAt) { yield* wander(); continue; }
      yield* rest();
    }
  }
  let job = life(true);
  const resetMods = () => {
    st.tgt = null; st.mods = {}; st.carry = false; st.begging = false; el.classList.remove("begging", "sleeping"); st.sleeping = false; toy.caught = false;
  };
  const run = (gen) => { resetMods(); st.forced = true; job = (function* () { yield* gen; st.forced = null; yield* life(false); })(); };

  /* ---------- Senses: noticing you ---------- */
  const senses = (dt) => {
    if (touch) return;
    const moved = mMoved; mMoved = 0;
    st.interest = Math.max(0, st.interest - dt * 0.25);
    if (!mHere || toy.on || st.forced || st.petting || T < st.noticeCool) return;
    if (moved > 0) {
      const d = dist([mx, my], headPos()), near = d < 380 ? 1.6 : d < 700 ? 0.9 : 0.45;
      st.interest += Math.min(moved, 80) * near * (st.sleeping ? 0.00035 : 0.0008);
    }
    if (st.interest > 1 + Math.random() * 0.4) { st.interest = 0; st.noticed = true; }
  };

  /* ---------- Hands on: pets, treats, belly rubs ---------- */
  const hitCat = (e) => e.target.closest && e.target.closest(".rig");
  svg.addEventListener("mouseover", (e) => { if (hitCat(e) && !st.air && !touch) { st.petting = true; st.petOver = T; } });
  svg.addEventListener("mouseout", (e) => { if (!touch && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".rig"))) st.petting = false; });
  const giveTreat = () => { if (st.begging) { treatGiven = true; return true; } return false; };
  bubble.addEventListener("click", (e) => { e.stopPropagation(); giveTreat(); });
  svg.addEventListener("click", () => {
    if (giveTreat()) return;
    st.pets++;
    st.mods.meow = T;
    if (st.pets === 3) say(isNight() ? "Her eyes glow at night. She sees everything." : "She's purring. You're doing great.", 2600);
    if (st.pets === 7) say("Seven pets. You are officially her favourite recruiter.", 3000);
  });
  svg.addEventListener("dblclick", (e) => {
    e.preventDefault();
    run((function* () { setPose("belly", 0.4); st.mods.paddle = true; say("Belly rubs unlocked. Careful, it might be a trap.", 2600); yield* wait(7, () => toy.on); delete st.mods.paddle; setPose("sit", 0.5); })());
  });
  if (touch) {
    let lastTap = 0;
    svg.addEventListener("touchstart", (e) => {
      if (!hitCat(e)) return;
      if (giveTreat()) return;
      const t = T;
      if (t - lastTap < 0.32) run((function* () { setPose("belly", 0.4); st.mods.paddle = true; st.purr = true; say("Belly rubs unlocked.", 2000); yield* wait(6); st.purr = false; delete st.mods.paddle; setPose("sit", 0.5); })());
      else run((function* () { st.tgt = null; if (poseName === "sleep") { setPose("loaf", 0.6); } else if (poseName === "stand") setPose("sit", 0.3); st.purr = true; st.mods.meow = T; yield* wait(1.8); st.purr = false; })());
      lastTap = t;
    }, { passive: true });
    bubble.addEventListener("touchstart", (e) => { e.stopPropagation(); giveTreat(); }, { passive: true });
    addEventListener("touchstart", (e) => {
      const tt = e.touches[0]; if (!tt || hitCat(e) || st.forced || st.begging) return;
      const pt = [tt.clientX, tt.clientY];
      if (Math.random() < 0.3) { st.look = () => pt; setTimeout(() => { if (st.look && st.look() === pt) st.look = null; }, 1800); }
      if (Math.random() < 0.08 && !st.sleeping) run((function* () { yield* walkTo(pt[0], pt[1] + 30, { speed: 40, pauses: 0.3 }); setPose("sit", 0.4); st.look = () => pt; yield* wait(2); st.look = null; })());
    }, { passive: true });
  }

  /* ---------- Buttons: wake/sleep, and the fish toy ---------- */
  const toggle = document.createElement("button");
  toggle.className = "cat-toggle"; toggle.type = "button";
  toggle.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="12" cy="16" rx="4.6" ry="3.8"/><circle cx="6.2" cy="10.4" r="2"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="7" r="2"/><circle cx="17.8" cy="10.4" r="2"/></svg>`;
  const toyBtn = document.createElement("button");
  toyBtn.className = "cat-toggle toy-btn"; toyBtn.type = "button";
  toyBtn.innerHTML = `<svg viewBox="4 3 16 20" aria-hidden="true"><path d="M5 2 Q 9 6 12 9" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M12 9 C 8 12, 8 18, 12 21 C 16 18, 16 12, 12 9 Z" fill="currentColor"/><path d="M12 20.5 L 9.5 23.5 L 12 22.6 L 14.5 23.5 Z" fill="currentColor"/></svg>`;
  const setButtons = () => {
    toggle.setAttribute("aria-pressed", catOn ? "false" : "true");
    toggle.setAttribute("aria-label", catOn ? "Send the cat to sleep" : "Wake the cat up");
    toggle.title = catOn ? "Send the cat to sleep" : "Wake the cat up";
    toyBtn.setAttribute("aria-pressed", toy.on ? "true" : "false");
    toyBtn.setAttribute("aria-label", toy.on ? "Put the fish toy away" : "Play with her: fish toy");
    toyBtn.title = toy.on ? "Put the fish toy away" : "Play with her";
    toyBtn.style.display = catOn ? "" : "none";
  };
  const setToy = (on) => {
    toy.on = on && catOn && !touch; toySvg.style.display = toy.on ? "" : "none";
    if (toy.on) { toyReset(); if (!st.forced) { resetMods(); job = life(false); } }
    setButtons();
  };
  toggle.addEventListener("click", () => {
    catOn = !catOn; store.set("ap-cat", catOn ? "on" : "off");
    el.classList.toggle("off", !catOn); fx.style.display = catOn ? "" : "none";
    if (!catOn) setToy(false);
    setButtons();
    say(catOn ? "The cat is back on duty." : "The cat is taking a nap. Tap the paw to wake her.");
  });
  toyBtn.addEventListener("click", () => setToy(!toy.on));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && toy.on) setToy(false); });
  setButtons();
  document.body.appendChild(toggle);
  if (!touch) document.body.appendChild(toyBtn);
  if (!catOn) fx.style.display = "none";

  /* ---------- Hooks for the rest of the site ---------- */
  window.APCat = {
    deliver(rect) {
      if (!catOn) return false;
      run((function* () {
        yield* walkTo(rect.left + rect.width / 2, rect.bottom + 46, { speed: 70 });
        setPose("sit", 0.3); yield* meow(); yield* wait(1.4);
      })());
      return true;
    },
    showOff() {
      if (!catOn) { catOn = true; store.set("ap-cat", "on"); el.classList.remove("off"); fx.style.display = ""; setButtons(); }
      run((function* () {
        setPose("crouch", 0.15); yield* wait(0.3);
        st.air = { t0: T, dur: 0.8, x0: st.x, y0: st.y, x1: st.x, y1: st.y, h: 60, spin: true };
        setPose("pounce", 0.1);
        while (st.air) yield;
        setPose("sit", 0.2); yield* meow(); yield* wait(1);
      })());
    },
  };

  /* ---------- Every frame ---------- */
  const night = () => el.classList.toggle("night", isNight());
  night(); setInterval(night, 60000);
  let last = performance.now(), frame = 0, lastTf = "";
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; T = now / 1000; frame++;
    if (!catOn) { requestAnimationFrame(tick); return; }
    senses(dt);
    try { job.next(); } catch (err) { job = life(false); }

    /* moving */
    let step = 0;
    if (st.air) {
      const A = st.air, k = Math.min(1, (T - A.t0) / A.dur);
      st.x = lerp(A.x0, A.x1, k); st.y = lerp(A.y0, A.y1, k);
      st.lift = A.h * 4 * k * (1 - k) * SC; st.tilt = A.spin ? -360 * sstep(k) : lerp(-14, 16, k);
      if (k >= 1) { st.air = null; st.lift = 0; st.tilt = 0; }
      st.speed = 0;
    } else if (st.tgt) {
      const dx = st.tgt[0] - st.x, dy = st.tgt[1] - st.y, d = Math.hypot(dx, dy);
      if (d < 2.5) { st.tgt = null; }
      else {
        const v = Math.min(st.want, Math.sqrt(2 * 110 * d));
        st.speed += clamp(v - st.speed, -260 * dt, 120 * dt);
        step = Math.min(d, Math.max(0, st.speed) * dt);
        st.x += (dx / d) * step; st.y += (dy / d) * step;
        if (Math.abs(dx) > 3 && st.speed > 6) setLeft(dx < 0);
      }
    } else st.speed = Math.max(0, st.speed - 300 * dt);
    if (!st.tgt && !st.air && st.look && poseName !== "belly" && poseName !== "flop" && poseName !== "sleep") {
      const L = st.look(); if (L && Math.abs(L[0] - st.x) > 60) setLeft(L[0] < st.x);
    }
    const w = clamp(st.speed / (16 * SC), 0, 1);
    st.trot = clamp((st.speed / SC - 52) / 30, 0, 1);
    st.walkU = (st.walkU + step / (lerp(19, 30, st.trot) * SC)) % 1;

    /* blend towards the pose */
    const k = 1 - Math.exp(-dt / Math.max(0.04, tau));
    KEYS.forEach((key) => { cur[key] += ((tgtP[key] || 0) - cur[key]) * k; });
    LEGS.forEach((l) => { for (let i = 0; i < 3; i++) cur[l][i] += (tgtP[l][i] - cur[l][i]) * k; });
    const P = copyPose(cur);

    /* walking legs, a little bob and rock */
    if (w > 0.01) {
      const crouched = poseName === "crouch";
      LEGS.forEach((l) => {
        const [a, b] = walkLeg((st.walkU + PHASE[l]) % 1, l[1] === "f", st.trot);
        if (crouched) { P[l][0] += a * 0.55 * w; P[l][1] += b * 0.35 * w; }
        else { P[l][0] = lerp(P[l][0], a, w); P[l][1] = lerp(P[l][1], b, w); }
      });
      const u = st.walkU, bob = lerp(-1.4 * (0.5 - 0.5 * Math.cos(4 * Math.PI * u)), -3.6 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)), st.trot) * w;
      P.hy += bob; P.cy += bob + lerp(0.6, 2, st.trot) * Math.sin(2 * Math.PI * u) * w; P.ny += bob * 0.7; P.nx += 0.5 * Math.sin(2 * Math.PI * u) * w;
      P.ha += 2.2 * Math.sin(2 * Math.PI * u + 0.6) * w;
    }
    /* breathing */
    const sl = poseName === "sleep", br = Math.sin(T * 2 * Math.PI / (sl ? 3.6 : 2.8));
    P.hr *= 1 + (sl ? 0.035 : 0.016) * br; P.cr *= 1 + (sl ? 0.03 : 0.02) * br; P.ny -= (sl ? 0.6 : 0.3) * br;
    /* tail: lazy sway, happy question mark, hunting twitch */
    let tw = Math.sin(T * 1.7) * 5 + Math.sin(T * 0.63) * 3;
    if (st.mods.flick || st.mods.wiggle) tw += Math.sin(T * 17) * 9 * (0.6 + 0.4 * Math.sin(T * 3));
    if (st.purr || st.mods.proud || st.mods.rub) { P.ta = lerp(P.ta, 96, 0.7); P.tc = lerp(P.tc, -95, 0.7); tw *= 0.6; }
    if (sl) tw *= 0.25;
    P.tw = tw;
    /* ears */
    if (st.mods.perk) P.ea -= 6;
    if (st.mods.rub) { P.ha += 12; P.ny += 4; P.eo = Math.min(P.eo, 0.45); }
    /* paws and mouth */
    if (st.mods.swipe !== undefined) {
      const k2 = clamp((T - st.mods.swipe) / 0.5, 0, 1), up = st.mods.swipeUp;
      const raise = k2 < 0.4 ? sstep(k2 / 0.4) : k2 < 0.6 ? 1 - sstep((k2 - 0.4) / 0.2) * 0.9 : 0.1 * (1 - sstep((k2 - 0.6) / 0.4));
      P.nf = [lerp(P.nf[0], up ? 150 : 118, raise), lerp(P.nf[1], up ? -30 : -62, raise), 1.12]; P.bn = Math.max(P.bn, raise);
      if (!up && k2 > 0.4 && k2 < 0.6) P.nf[0] = lerp(118, 62, (k2 - 0.4) / 0.2);
      P.ea += 12 * raise; P.cx += 1.5 * raise;
    }
    if (st.mods.scratch !== undefined) {
      const s1 = 0.5 + 0.5 * Math.sin(T * 18), s2 = 0.5 + 0.5 * Math.sin(T * 18 + Math.PI);
      P.nf[0] -= 34 * s1; P.ff[0] -= 34 * s2; P.ea += 10; P.eo = Math.min(P.eo, 0.6);
    }
    if (st.mods.paddle) { P.nf[0] += 14 * Math.sin(T * 7); P.ff[0] += 14 * Math.sin(T * 7 + 1.7); P.nh[0] += 8 * Math.sin(T * 5 + 0.8); P.fh[0] += 8 * Math.sin(T * 5 + 2.4); }
    if (st.mods.wiggle) { const wg = Math.sin(T * 30); P.hx += 1.8 * wg; P.hy -= 1.2 + 0.6 * Math.abs(wg); }
    if (st.mods.lick) { P.nf[0] += 6 * Math.sin(T * 8); P.ha += 3 * Math.sin(T * 8 + 0.7); P.mo = 0.15 + 0.15 * Math.sin(T * 8); }
    if (st.mods.chomp) { P.mo = Math.max(0, Math.sin(T * 13)) * 0.7; P.ny += Math.sin(T * 13) * 1; }
    if (st.mods.hold) { P.nf = [74, 18, 1.1]; P.ff = [70, 20, 1.1]; P.bn = 1; }
    if (st.mods.meow !== undefined) { const k3 = (T - st.mods.meow) / 0.7; if (k3 < 1) { const s = Math.sin(Math.PI * k3); P.mo = Math.max(P.mo, s * 0.9); P.ha -= 5 * s; } else delete st.mods.meow; }
    let shut = false;
    if (st.mods.yawn !== undefined && T > st.mods.yawn) { const k4 = (T - st.mods.yawn) / 1.1; if (k4 < 1) { const s = Math.sin(Math.PI * k4); P.mo = Math.max(P.mo, s * 1.4); P.ha -= 8 * s; shut = s > 0.3; } }
    if (st.mods.slow !== undefined) { const k5 = (T - st.mods.slow) / 1.5; P.eo *= k5 < 1 ? 1 - Math.sin(Math.PI * k5) * 0.95 : 1; }
    if (st.purr) shut = true;
    /* blinking */
    if (T > st.blinkAt) { st.blinkT = T; st.blinkAt = T + rand(2.5, 6); }
    if (T - st.blinkT < 0.14) P.eo *= 0.08;
    /* where she looks */
    let gaze = [0, 0];
    if (st.roll) {
      const k6 = (T - st.roll) / 1.15;
      if (k6 >= 1.2) st.roll = null;
      else { const a = Math.PI - Math.PI * Math.min(1, k6); gaze = [Math.cos(a) * 1.3, -Math.abs(Math.sin(a)) * 1.6 - (k6 > 1 ? 1 : 0)]; P.ha -= 6 * Math.sin(Math.PI * Math.min(1, k6)); P.eo = Math.min(P.eo, 0.82); }
    } else {
      const L = st.look ? st.look() : null;
      if (L) {
        const H = toWorld(P.nx, P.ny), dx = (L[0] - H[0]) * sgn(), dy = L[1] - H[1], d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 140);
        gaze = [(dx / d) * 2 * m, (dy / d) * 1.6 * m];
        if (poseName !== "belly") P.ha += clamp(Math.atan2(dy, Math.abs(dx) + 40) / D2R * 0.25, -9, 9);
      }
    }
    if (st.carry) { P.ha -= 6; P.ny -= 1; }
    if (poseName === "belly") gaze = [gaze[0] * -1, gaze[1] * -1];

    /* draw: skip every other frame when she's just sitting there breathing */
    const still = !st.tgt && !st.air && w < 0.01 && Object.keys(st.mods).length === 0 && !st.purr && !st.look;
    if (!still || frame % 2 === 0) {
      draw(P, gaze, shut);
      R.carry.setAttribute("opacity", st.carry ? "1" : "0");
      rig.setAttribute("transform", st.tilt ? `rotate(${f1(st.tilt)} 0 -26)` : "");
      el.classList.toggle("purr", st.purr);
    }
    const tf = `translate3d(${(st.x - 90).toFixed(1)}px, ${(st.y - 105 - st.lift).toFixed(1)}px, 0)`;
    if (tf !== lastTf) { el.style.transform = tf; lastTf = tf; }
    if (toy.on) { toyStep(dt); toyDraw(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* ---------- Testing hooks ---------- */
  window.APCatDebug = { st, POSES, setPose, run, wait, walkTo, setToy, toy, get pose() { return poseName; }, notice: () => { st.noticed = true; st.noticeCool = 0; }, behaviours: { notice, approach, social, weave, askPets, askTreat, swatYou, stare, bringRat, scratchScreen, wander, stretch, eyeRoll, play, pounce } };
})();
