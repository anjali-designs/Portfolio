(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const SITE = "assets/";

  /* ---------- Toast ---------- */
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  let toastT;
  const say = (msg, ms = 2600) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), ms);
  };

  /* ---------- Hero: fit the 2560 x 1440 stage into the section ---------- */
  const hero = $("#hero");
  const stage = $("#stage");
  let S = 0.65;
  const fit = () => {
    if (!hero || !stage) return;
    const W = hero.clientWidth, H = hero.clientHeight;
    const narrow = W < 721;
    /* phones: zoom so the whole desk (laptop to cup) fits the width; larger screens: fill the frame */
    S = narrow ? Math.max(W / 1560, H / 1440) : Math.max(W / 2560, H / 1440);
    const sw = 2560 * S, sh = 1440 * S;
    const focusX = narrow ? 0.5 : 0.53;
    const ox = Math.min(0, Math.max(W - sw, W / 2 - focusX * sw));
    const focusY = narrow ? 0.49 : 0.63;
    const oy = Math.min(0, Math.max(H - sh, H / 2 - focusY * sh));
    stage.style.setProperty("--s", S.toFixed(5));
    stage.style.setProperty("--ox", ox.toFixed(1) + "px");
    stage.style.setProperty("--oy", oy.toFixed(1) + "px");
  };
  if (hero) {
    fit();
    new ResizeObserver(fit).observe(hero);
  }

  /* Monitor feed: four columns of work tiles scrolling past */
  const feed = $("#feed");
  if (feed) {
    const img = p => ({ img: SITE + p });
    const cols = [
      { dur: "30s", tiles: [img("Lumi%20Screens/Employee%20Dashboard.webp"), { t: "Approval flow", bg: "linear-gradient(150deg,#8E1116,#2A0A0B)" }, img("Lumi%20Screens/Admin%20Dashboard.webp"), { t: "Dark mode tokens", bg: "#161212" }, { t: "Admin dashboard", bg: "#221B1B" }] },
      { dur: "38s", rev: true, tiles: [img("Meeting%20room/MacBook%20Pro%2016_%20-%2011%201.webp"), { t: "Book a room", bg: "#1E1818" }, { t: "Wireframes", bg: "#2A2121" }, img("Meeting%20room/MacBook%20Pro%2016_%20-%2013%201.webp"), { t: "User interviews", bg: "linear-gradient(150deg,#4A0B10,#160E0E)" }] },
      { dur: "33s", tiles: [img("Novel%20Office/screencapture-noveloffice-in-2026-04-22-14_32_54%202.webp"), { t: "Heatmaps", bg: "#1E1818" }, { t: "Sticky notes", bg: "#2A2121" }, img("Lumi%20Screens/TL%20Dashboard.webp"), { t: "Usability test", bg: "#161212" }] },
      { dur: "42s", rev: true, tiles: [{ t: "Moodboard", bg: "#1E1818" }, img("Lumi%20Screens/New%20chat.webp"), { t: "Portfolio v2", bg: "linear-gradient(150deg,#B81D1D,#3A0A0C)" }, { t: "Cat doodles", bg: "#221B1B" }, img("Meeting%20room/MacBook%20Pro%2016_%20-%2012%201.webp")] },
    ];
    const tileHTML = x => x.img
      ? `<div class="tile img" style="background-image:url('${x.img}')"></div>`
      : `<div class="tile" style="background:${x.bg}"><span><i></i><i></i></span><b>${x.t}</b></div>`;
    feed.innerHTML = cols.map(c =>
      `<div class="col${c.rev ? " rev" : ""}" style="--dur:${c.dur}"><div class="col-track">${c.tiles.concat(c.tiles).map(tileHTML).join("")}</div></div>`
    ).join("");
  }

  /* Labels: a dot on the thing, a line, then the label */
  const labels = $("#labels");
  if (labels) {
    const L = [
      { dx: 300, dy: 600, lx: 420, ly: 780, text: "to-do wall" },
      { dx: 1110, dy: 548, lx: 1000, ly: 548, text: "the cat committee, 4 members", end: true },
      { dx: 1662, dy: 568, lx: 1720, ly: 620, text: "where the pixels happen" },
      { dx: 838, dy: 1020, lx: 900, ly: 1150, text: "laptop on a stand, posture era" },
      { dx: 1604, dy: 1054, lx: 1700, ly: 1150, text: "notebook, ideas start here" },
      { dx: 1803, dy: 907, lx: 2060, ly: 905, text: "water, stay hydrated" },
    ];
    let svg = `<svg viewBox="0 0 2560 1440" preserveAspectRatio="none">`;
    let html = "";
    L.forEach((l, i) => {
      const d = (0.5 + i * 0.14).toFixed(2) + "s";
      const len = Math.hypot(l.lx - l.dx, l.ly - l.dy).toFixed(0);
      svg += `<line x1="${l.dx}" y1="${l.dy}" x2="${l.lx}" y2="${l.ly}" style="--len:${len};--d:${d}" stroke-width="2.4"/>`;
      svg += `<circle class="ring" cx="${l.dx}" cy="${l.dy}" r="14"/><circle class="core" cx="${l.dx}" cy="${l.dy}" r="7"/>`;
      html += `<span class="label${l.end ? " end" : ""}" style="left:${l.lx}px; top:${l.ly}px; --d:${d}">${l.text}</span>`;
    });
    labels.innerHTML = svg + "</svg>" + html;
  }

  /* Laptop clock, Bengaluru time */
  const clock = $("#clock");
  if (clock) {
    const tick = () => {
      try { clock.textContent = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()); } catch { }
    };
    tick();
    setInterval(tick, 20000);
  }

  /* Desk easter eggs */
  let catMsg = 0, sips = 0;
  const catLines = ["The cat committee approves this portfolio.", "Meow? Translation: hire her.", "This one only judges kerning.", "Four cats on a monitor. Zero cats on deadline."];
  $$("[data-say]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.say;
    if (k === "notes") say("My real to-do wall. Yes, every single note has cats on it.", 3000);
    if (k === "cats") say(catLines[catMsg++ % catLines.length]);
    if (k === "water") { sips++; say(sips % 4 === 0 ? "Refill time. You should drink some water too." : "Sip. Stay hydrated."); }
    if (k === "lamp") {
      const off = hero.classList.toggle("lamp-off");
      b.setAttribute("aria-label", off ? "Turn the sunset lamp on" : "Turn the sunset lamp off");
      say(off ? "Lights off. Just the screen glow now." : "Lamp on. Mood: restored.");
    }
  }));

  /* ---------- Parallax ---------- */
  const layers = $$("[data-depth]");
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  const pTarget = { x: 0, y: 0 }, pNow = { x: 0, y: 0 };
  let heroVisible = true;
  if (hero && "IntersectionObserver" in window) new IntersectionObserver((es) => { heroVisible = es[0].isIntersecting; hero.classList.toggle("paused", !heroVisible); }).observe(hero);
  const applyParallax = () => {
    if (!heroVisible || !layers.length) return;
    const ex = pTarget.x - pNow.x, ey = pTarget.y - pNow.y;
    if (Math.abs(ex) < 0.0005 && Math.abs(ey) < 0.0005) return;
    pNow.x += ex * 0.07;
    pNow.y += ey * 0.07;
    layers.forEach(l => {
      const d = parseFloat(l.dataset.depth);
      l.style.transform = `translate(${(-pNow.x * d / S).toFixed(2)}px, ${(-pNow.y * d * 0.6 / S).toFixed(2)}px) scale(1.035)`;
    });
  };
  layers.forEach(l => { l.style.transform = "scale(1.035)"; });

  /* ---------- Nav ---------- */
  const nav = $(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Expertise: one skill at a time ---------- */
  const skills = $$(".skill");
  const wide = window.matchMedia("(min-width: 1001px)");
  let skillTimer, userPicked = false;
  const pick = (i) => {
    skills.forEach((s, j) => {
      s.classList.toggle("on", i === j);
      $(".skill-name", s).setAttribute("aria-expanded", i === j ? "true" : "false");
    });
  };
  skills.forEach((s, i) => {
    const b = $(".skill-name", s);
    const choose = () => { if (!wide.matches) return; userPicked = true; clearInterval(skillTimer); pick(i); };
    b.addEventListener("mouseenter", choose);
    b.addEventListener("focus", choose);
    b.addEventListener("click", choose);
  });
  const skillsEl = $("#skills");
  if (skillsEl && "IntersectionObserver" in window && !reduce) {
    new IntersectionObserver(([e]) => {
      clearInterval(skillTimer);
      if (e.isIntersecting && !userPicked && wide.matches) {
        skillTimer = setInterval(() => {
          const cur = skills.findIndex(s => s.classList.contains("on"));
          pick((cur + 1) % skills.length);
        }, 4200);
      }
    }, { threshold: 0.4 }).observe(skillsEl);
  }

  /* ---------- Reveal on scroll ---------- */
  const items = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("in"));
  }
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- The cat ---------- */
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { } },
  };
  const catOK = !reduce;
  const touchMode = !fine;
  /* eyes glow only at night (visitor's local time) */
  const glowDefs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  glowDefs.setAttribute("width", "0"); glowDefs.setAttribute("height", "0"); glowDefs.setAttribute("aria-hidden", "true");
  glowDefs.style.position = "absolute";
  glowDefs.innerHTML = '<filter id="ap-fur" x="-14%" y="-14%" width="128%" height="128%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="a"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7.5" xChannelSelector="G" yChannelSelector="R" result="b"/><feComponentTransfer in="b" result="b2"><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode in="b2"/><feMergeNode in="a"/></feMerge></filter>'
    + '<radialGradient id="ap-coat" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#2C2321"/><stop offset=".45" stop-color="#110C0B"/><stop offset="1" stop-color="#030202"/></radialGradient>'
    + '<radialGradient id="ap-ruff" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3A2E2B"/><stop offset=".6" stop-color="#171110"/><stop offset="1" stop-color="#070505"/></radialGradient>'
    + '<filter id="ap-eye-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
  document.body.appendChild(glowDefs);
  const isNight = () => { const h = new Date().getHours(); return h >= 18 || h < 6; };
  let cat = null, catOn = store.get("ap-cat") !== "off";
  /* opening: she sits in the middle and says hi, then goes about her day. On other pages she keeps her place. */
  const opening = document.documentElement.classList.contains("gate-on");
  let at = null; try { at = JSON.parse(sessionStorage.getItem("ap-cat-at")); } catch { }
  if (opening) at = [window.innerWidth / 2 - (touchMode ? 48 : 60), window.innerHeight / 2 - 32];
  window.addEventListener("pagehide", () => { try { sessionStorage.setItem("ap-cat-at", JSON.stringify([cs.x, cs.y])); } catch { } });
  const cs = { x: at ? at[0] : 80, y: at ? Math.min(at[1], window.innerHeight - 80) : window.innerHeight - 140, mode: "sit", rest: "sit", belly: 0, nextWander: Date.now() + 25000 + Math.random() * 20000, left: false, last: Date.now(), petting: false, override: null, pets: 0, hopLock: false, zoom: null, nextZoom: Date.now() + 9000 + Math.random() * 12000, nextDart: Date.now() + 5000 + Math.random() * 6000, nextLeap: 0 };

  const heartPath = "M12 21s-7-4.4-9.3-8.6C1 9 3 5.5 6.5 5.5c2 0 3.3 1 4.1 2.3.8-1.3 2.1-2.3 4.1-2.3 3.5 0 5.5 3.5 3.8 6.9C19 16.6 12 21 12 21z";
  /* A round, fluffy little black cat: big head, big gold eyes, pink blush, soft grainy fur edges.
     Walking: each short leg has a hip and a knee, posed every frame by poseWalk() from how far she moved,
     so her paws plant instead of sliding, and her round body bobs as she toddles. */
  const FUR = 'filter="url(#ap-fur)"', K = "#0A0707", KF = "#181010", PINK = "#F2A0A3";
  const eyeHTML = (x, y, r = 6) => `<g class="eye"><circle class="iris" cx="${x}" cy="${y}" r="${r}"/><circle class="pupil" cx="${x}" cy="${y + r * 0.08}" r="${(r * 0.66).toFixed(2)}"/><circle cx="${(x + r * 0.28).toFixed(2)}" cy="${(y - r * 0.3).toFixed(2)}" r="${(r * 0.24).toFixed(2)}" fill="#FFFFFF"/><circle cx="${(x - r * 0.3).toFixed(2)}" cy="${(y + r * 0.32).toFixed(2)}" r="${(r * 0.1).toFixed(2)}" fill="#FFFFFF" opacity=".8"/></g>`;
  const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.5" fill="${PINK}" opacity=".9"/><circle cx="${x + 3.4}" cy="${y + 1.6}" r=".9" fill="${PINK}" opacity=".9"/>`;
  const nose = (x, y) => `<path d="M${x - 1.5} ${y} h3 l-1.5 1.8 z" fill="#E98A8E"/><path d="M${x} ${y + 1.8} q-.9 1.5 -2.3 1.1 M${x} ${y + 1.8} q.9 1.5 2.3 1.1" stroke="#3A2523" stroke-width=".6" fill="none" stroke-linecap="round"/>`;
  const whisk = (x, y, d) => `<path d="M${x} ${y} l${9 * d} -2 M${x} ${y + 1.6} l${10 * d} .4 M${x} ${y + 3.2} l${8 * d} 2.4" stroke="rgba(244,236,233,.38)" stroke-width=".5" stroke-linecap="round" fill="none"/>`;
  const ear = (d, inner) => `<path d="${d}" fill="${K}"/><path d="${inner}" fill="${PINK}" opacity=".85"/>`;
  const leg = (cls, x, y, col, w) => `<g class="lg ${cls}" data-x="${x}" data-y="${y}"><g class="th"><path d="M${x} ${y} L${x} ${y + 7}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><g class="sh"><path d="M${x} ${y + 7} L${x} ${y + 13}" stroke="${col}" stroke-width="${w - 1.5}" stroke-linecap="round"/><ellipse cx="${x + 1.2}" cy="${y + 15}" rx="${(w / 2 + 0.8).toFixed(1)}" ry="2.9" fill="${col}"/></g></g></g>`;
  const walkSVG = `
    <g class="wbody">
      <g ${FUR}>
        ${leg("fh", 37, 61, KF, 9)}${leg("ff", 66, 61, KF, 8.5)}
        <g class="wtail"><path d="M26 50 C 15 44, 14 30, 21 21" fill="none" stroke="${K}" stroke-width="8.5" stroke-linecap="round"/><circle cx="21.5" cy="19" r="6.5" fill="${K}"/></g>
        <ellipse cx="51" cy="54" rx="29" ry="16.5" fill="${K}"/>
      </g>
      <g class="whead">
        <g ${FUR}>
          <ellipse cx="86" cy="38" rx="20.5" ry="18" fill="${K}"/>
          ${ear("M68.5 30 Q66 15 76.5 18.5 Q80 20 81.5 23 Z", "M71 27 Q70 20.5 75.5 21.5 L78 24 Z")}
          ${ear("M91.5 21.5 Q97 15.5 104 15.5 Q105.5 24 102.5 30 Z", "M95 22.5 Q99 19 102 19.5 Q102.6 24 101 26.5 Z")}
        </g>
        ${eyeHTML(79, 38, 5.8)}${eyeHTML(95.5, 38, 5.4)}
        ${blush(73, 46)}${blush(98.5, 46)}
        ${nose(87.5, 43.5)}
        ${whisk(70, 45, -1)}${whisk(104, 45, 1)}
      </g>
      <g ${FUR}>${leg("nh", 32, 62, K, 10)}${leg("nf", 71, 62, K, 9.5)}</g>
    </g>`;
  /* one walk cycle, u from 0 to 1: paw down and pushing back, then lifted, folded and swung forward */
  const PHASE = { fh: 0, ff: 0.25, nh: 0.5, nf: 0.75 };
  /* running: a bound, the back paws push off together, then the front paws reach and land together */
  const RPHASE = { fh: 0, nh: 0.08, ff: 0.5, nf: 0.58 };
  const lerp = (a, b, k) => a + (b - a) * k;
  const sstep = (v) => v * v * (3 - 2 * v);
  const legAngles = (u, front, rk = 0) => {
    const fwd = lerp(front ? -32 : -28, front ? -52 : -44, rk), back = lerp(front ? 30 : 32, front ? 42 : 52, rk),
      fold = lerp(front ? 50 : 36, front ? 88 : 72, rk), ST = lerp(0.6, 0.38, rk);
    if (u < ST) { const k = u / ST; return [fwd + (back - fwd) * k, -5 * Math.sin(Math.PI * k)]; }
    const v = (u - ST) / (1 - ST);
    return [back + (fwd - back) * sstep(v), fold * Math.sin(Math.PI * Math.min(1, v * 1.15))];
  };
  const walkParts = new WeakMap();
  const poseWalk = (svg, u, t, rk = 0) => {
    let P = walkParts.get(svg);
    if (!P) {
      P = { legs: [...svg.querySelectorAll(".lg")].map((g) => ({ g, th: g.querySelector(".th"), sh: g.querySelector(".sh"), x: +g.dataset.x, y: +g.dataset.y, ph: PHASE[g.classList[1]], rph: RPHASE[g.classList[1]], front: /f$/.test(g.classList[1]) })), body: svg.querySelector(".wbody"), head: svg.querySelector(".whead"), tail: svg.querySelector(".wtail") };
      walkParts.set(svg, P);
    }
    P.legs.forEach((L) => {
      const [a, b] = legAngles((u + lerp(L.ph, L.rph, rk)) % 1, L.front, rk);
      L.th.setAttribute("transform", `rotate(${a.toFixed(1)} ${L.x} ${L.y})`);
      L.sh.setAttribute("transform", `rotate(${b.toFixed(1)} ${L.x} ${L.y + 7})`);
    });
    /* the body dips a little each time a paw takes the weight, the head nods with the stride */
    /* a round cat waddles: she dips as each paw takes her weight and rocks a little from back to front */
    /* running: her back stretches and bunches with each bound, she lifts off a little, and her tail streams back */
    const bob = lerp(-1.6 * (0.5 - 0.5 * Math.cos(4 * Math.PI * u)), -4.5 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)), rk);
    const rock = lerp(1.4 * Math.sin(2 * Math.PI * u), 7 * Math.sin(2 * Math.PI * u + 0.4), rk);
    P.body.setAttribute("transform", `translate(0 ${bob.toFixed(2)}) rotate(${rock.toFixed(2)} 52 70)`);
    P.head.setAttribute("transform", `rotate(${lerp(2.4 * Math.sin(2 * Math.PI * u + 0.6), -3 * Math.sin(2 * Math.PI * u + 0.4), rk).toFixed(2)} 80 54)`);
    P.tail.setAttribute("transform", `rotate(${lerp(9 * Math.sin(t / 480), -34 + 8 * Math.sin(2 * Math.PI * u), rk).toFixed(2)} 26 50)`);
  };
  let walkU = 0, runK = 0;
  const STRIDE = 20, RSTRIDE = 46;

  if (catOK) {
    cat = document.createElement("div");
    cat.className = "cat sit" + (catOn ? "" : " off");
    cat.setAttribute("aria-hidden", "true");
    cat.innerHTML = `
      <div class="cat-body"><div class="cat-face">
        <svg class="s-walk" viewBox="0 0 120 80">${walkSVG}</svg>
        <svg class="s-sit" viewBox="0 0 120 80">
          <g ${FUR}>
            <path class="tail-s" d="M78 74 C 92 76, 97 66, 92 59" fill="none" stroke="${K}" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="92.5" cy="58" r="5" fill="${K}"/>
            <path d="M34 78.5 C 30 62, 38 47, 57 46 C 76 47, 84 62, 80 78.5 Z" fill="${K}"/>
            <ellipse cx="57" cy="34" rx="22.5" ry="19.5" fill="${K}"/>
            ${ear("M36.5 27 Q33 11 44 14 Q48 16 50 20 Z", "M39 24 Q37.5 16.5 43.5 17.5 L46.5 20.5 Z")}
            ${ear("M64 20 Q68 14.5 75 12.5 Q79 22 77.5 28 Z", "M67.5 19.5 Q71 16.5 74 16 Q75.6 21 74.8 24.5 Z")}
          </g>
          <path d="M47 77.5 q3 -3.2 6 0 M61 77.5 q3 -3.2 6 0" stroke="rgba(244,236,233,.16)" stroke-width=".8" fill="none" stroke-linecap="round"/>
          <path d="M54.5 77.8 V60 M59.5 77.8 V60" stroke="rgba(244,236,233,.07)" stroke-width=".7"/>
          ${eyeHTML(48, 34, 6.3)}${eyeHTML(66, 34, 6.3)}
          ${blush(39.5, 43)}${blush(70.5, 43)}
          ${nose(57, 40.5)}
          ${whisk(37, 41, -1)}${whisk(77, 41, 1)}
        </svg>
        <svg class="s-loaf" viewBox="0 0 120 80">
          <g ${FUR}>
            <g class="tail-s"><path d="M98 58 C 106 48, 98 38, 104 30" fill="none" stroke="${K}" stroke-width="7.5" stroke-linecap="round"/><circle cx="104.5" cy="28.5" r="5" fill="${K}"/></g>
            <ellipse cx="74" cy="62" rx="32" ry="17.5" fill="${K}"/>
            <ellipse cx="47" cy="58" rx="27" ry="21" fill="${K}"/>
            ${ear("M24.5 47 Q20.5 32 32 35 Q35.5 37 36.5 40.5 Z", "M27 44 Q25 37 30.8 37.8 L33.5 40.5 Z")}
            ${ear("M57 38.5 Q62 34 69 33.5 Q70.6 42 68 48 Z", "M60.5 38.8 Q64 36.4 67.2 36.2 Q68.2 40.5 67 44 Z")}
          </g>
          ${eyeHTML(38.5, 58, 6)}${eyeHTML(56, 58, 6)}
          ${blush(30.5, 67)}${blush(59.5, 67)}
          ${nose(47.3, 64.5)}
          ${whisk(27, 65, -1)}${whisk(67, 65, 1)}
        </svg>
        <svg class="s-groom" viewBox="0 0 120 80">
          <g ${FUR}>
            <path class="tail-s" d="M78 74 C 92 76, 97 66, 92 59" fill="none" stroke="${K}" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="92.5" cy="58" r="5" fill="${K}"/>
            <path d="M34 78.5 C 30 62, 38 47, 57 46 C 76 47, 84 62, 80 78.5 Z" fill="${K}"/>
          </g>
          <g class="groom-head">
            <g ${FUR}>
              <ellipse cx="57" cy="34" rx="22.5" ry="19.5" fill="${K}"/>
              ${ear("M36.5 27 Q33 11 44 14 Q48 16 50 20 Z", "M39 24 Q37.5 16.5 43.5 17.5 L46.5 20.5 Z")}
              ${ear("M64 20 Q68 14.5 75 12.5 Q79 22 77.5 28 Z", "M67.5 19.5 Q71 16.5 74 16 Q75.6 21 74.8 24.5 Z")}
            </g>
            <path d="M42.5 34.5 q5 4 10 0 M61 34.5 q5 4 10 0" fill="none" stroke="rgba(244,236,233,.75)" stroke-width="1.5" stroke-linecap="round"/>
            ${blush(39.5, 42)}${blush(70.5, 42)}
            <path d="M55.5 39.6 h3 l-1.5 1.8 z" fill="#E98A8E"/>
            <path d="M55.6 42.4 q1.4 3.4 2.8 0 z" fill="#E86F7A"/>
          </g>
          <g class="groom-paw" ${FUR}>
            <path d="M49 66 C 45 58, 45 52, 49 47" fill="none" stroke="${K}" stroke-width="8.5" stroke-linecap="round"/>
            <ellipse cx="50" cy="45" rx="5.6" ry="5" fill="${K}"/>
          </g>
          <circle cx="50.5" cy="44" r="1.6" fill="${PINK}" opacity=".9"/>
        </svg>
        <svg class="s-belly" viewBox="0 0 120 80">
          <g class="roll">
            <g ${FUR}>
              <g class="tail-s"><path d="M96 66 C 108 67, 112 60, 109 53" fill="none" stroke="${K}" stroke-width="7.5" stroke-linecap="round"/><circle cx="109" cy="51" r="5" fill="${K}"/></g>
              <g class="paws-up">
                <g class="pu a"><path d="M47 52 C 46 46, 46 43, 48 40" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><ellipse cx="48.5" cy="38.5" rx="5" ry="4.4" fill="${K}"/></g>
                <g class="pu b"><path d="M58 50 C 58 45, 58 42, 60 39" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><ellipse cx="60.5" cy="37.5" rx="5" ry="4.4" fill="${K}"/></g>
                <g class="pu a"><path d="M83 51 C 84 45, 84 42, 87 39" fill="none" stroke="${K}" stroke-width="8.5" stroke-linecap="round"/><ellipse cx="87.5" cy="37.5" rx="5.2" ry="4.5" fill="${K}"/></g>
                <g class="pu b"><path d="M92 55 C 95 49, 96 46, 99 44" fill="none" stroke="${K}" stroke-width="8.5" stroke-linecap="round"/><ellipse cx="99.5" cy="42.5" rx="5.2" ry="4.5" fill="${K}"/></g>
              </g>
              <ellipse cx="70" cy="62" rx="31" ry="16" fill="${K}"/>
              <ellipse cx="31" cy="57" rx="20" ry="22" fill="${K}"/>
              ${ear("M15.5 44 Q6 38 10.5 30.5 Q16 30 22 36.5 Z", "M15.8 40.6 Q10 37.5 12.2 33 Q15.6 33 19 36.5 Z")}
              ${ear("M15.5 70 Q6 76 10.5 83.5 Q16 84 22 77.5 Z", "M15.8 73.4 Q10 76.5 12.2 81 Q15.6 81 19 77.5 Z")}
            </g>
            <g class="beans" fill="${PINK}" opacity=".9">
              <circle cx="48.5" cy="38.6" r="1.6"/><circle cx="46.6" cy="36" r=".7"/><circle cx="48.6" cy="35.2" r=".7"/><circle cx="50.6" cy="36" r=".7"/>
              <circle cx="87.5" cy="37.6" r="1.6"/><circle cx="85.6" cy="35" r=".7"/><circle cx="87.6" cy="34.2" r=".7"/><circle cx="89.6" cy="35" r=".7"/>
              <circle cx="60.5" cy="37.6" r="1.4"/><circle cx="99.5" cy="42.6" r="1.4"/>
            </g>
            ${eyeHTML(32, 47, 6)}${eyeHTML(32, 65, 6)}
            ${blush(40, 41)}${blush(40, 70)}
            <path d="M38.6 55.4 v3 l1.8 -1.5 z" fill="#E98A8E"/>
          </g>
        </svg>
        <svg class="s-sleep" viewBox="0 0 120 80">
          <g class="breathe">
            <g ${FUR}>
              <ellipse cx="56" cy="64" rx="33" ry="15" fill="${K}"/>
              <path d="M26 69 C 25 80, 70 81, 84 77" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
              <ellipse cx="84" cy="63" rx="19" ry="15.5" fill="${K}"/>
              ${ear("M69 54 Q66 42 75 44 Q78 46 79 49 Z", "M71.2 51.4 Q69.8 46 74.2 46.8 L76.6 49.2 Z")}
              ${ear("M89 48 Q94 43 100 43 Q101.4 51 99 56 Z", "M92 48.4 Q95.4 46 98.4 45.8 Q99.2 50 98 52.6 Z")}
            </g>
            <path d="M74 63.5 q3.5 2.8 7 0 M87.5 63.5 q3.5 2.8 7 0" fill="none" stroke="rgba(244,236,233,.6)" stroke-width="1.3" stroke-linecap="round"/>
            ${blush(72, 69)}${blush(92, 69)}
            <path d="M83.3 67.5 h2.4 l-1.2 1.4 z" fill="#E98A8E"/>
          </g>
          <text class="z" x="98" y="40" font-size="12">z</text>
          <text class="z z2" x="104" y="32" font-size="10">z</text>
          <text class="z z3" x="110" y="24" font-size="8">z</text>
        </svg>
      </div></div>
      <div class="hearts">${[0, 1, 2].map(() => `<svg viewBox="0 0 24 24"><path d="${heartPath}" fill="#FF4A3D"/></svg>`).join("")}</div>`;
    document.body.appendChild(cat);
    if (opening) { cs.override = { x: cs.x, y: cs.y, until: Date.now() + 2100 }; cat.style.transform = `translate3d(${cs.x}px, ${cs.y}px, 0)`; }
    if (touchMode) {
      cat.classList.add("touch");
      if (!opening) { cs.x = 8; cs.y = window.innerHeight - 78; }
      cs.rest = opening ? "sit" : "sleep"; cs.nextPose = Date.now() + 9000; cs.nextWander = Date.now() + 18000 + Math.random() * 15000;
      /* tap to pet, double tap for belly rubs */
      let lastTap = 0;
      cat.addEventListener("touchstart", () => {
        const t = Date.now();
        cat.classList.add("purr"); clearTimeout(cs.purrT); cs.purrT = setTimeout(() => { if (Date.now() >= cs.belly) cat.classList.remove("purr"); }, 1600);
        if (t - lastTap < 320) { cs.belly = t + 7000; cs.override = null; say("Belly rubs unlocked.", 2000); }
        else if (cs.mode === "sleep") { cs.rest = "sit"; cs.nextPose = t + 6000; }
        lastTap = t;
      }, { passive: true });
    }

    cat.addEventListener("mouseenter", () => { cs.petting = true; cs.last = Date.now(); cat.classList.add("purr"); });
    cat.addEventListener("mouseleave", () => { cs.petting = false; if (Date.now() >= cs.belly) cat.classList.remove("purr"); });
    cat.addEventListener("dblclick", (e) => {
      e.preventDefault();
      cs.belly = Date.now() + 7000; cs.override = null; cs.zoom = null;
      cat.classList.add("purr");
      say("Belly rubs unlocked. Careful, it might be a trap.", 2600);
    });
    cat.addEventListener("click", () => {
      if (Date.now() < cs.belly) { cs.belly = Date.now() + 7000; return; }
      cs.pets++;
      if (cs.pets === 1) say("Prrrr.");
      if (cs.pets === 3) { if (isNight()) say("Her eyes are glowing. She sees everything at night."); else { rollEyes(); say("She rolled her eyes at you. That means she likes you."); } }
      if (cs.pets === 5) say("Five pets. You are officially the cat’s favourite recruiter.", 3200);
    });

    const toggle = document.createElement("button");
    toggle.className = "cat-toggle";
    toggle.type = "button";
    const setToggle = () => {
      toggle.setAttribute("aria-pressed", catOn ? "false" : "true");
      toggle.setAttribute("aria-label", catOn ? "Send the cat to sleep" : "Wake the cat up");
      toggle.title = catOn ? "Send the cat to sleep" : "Wake the cat up";
    };
    toggle.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="12" cy="16" rx="4.6" ry="3.8"/><circle cx="6.2" cy="10.4" r="2"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="7" r="2"/><circle cx="17.8" cy="10.4" r="2"/></svg>`;
    setToggle();
    toggle.addEventListener("click", () => {
      catOn = !catOn;
      store.set("ap-cat", catOn ? "on" : "off");
      cat.classList.toggle("off", !catOn);
      setToggle();
      say(catOn ? "The cat is back on duty." : "The cat is taking a nap. Tap the paw to wake her.");
    });
    document.body.appendChild(toggle);
  }

  const setMode = (m) => {
    if (cs.mode === m) return;
    if (cs.mode === "belly") playOnce("getup", 600);
    cat.classList.remove("walk", "sit", "sleep", "loaf", "groom", "belly");
    cat.classList.add(m);
    cs.mode = m;
  };
  const playOnce = (cls, ms) => {
    cat.classList.remove(cls);
    void cat.offsetWidth;
    cat.classList.add(cls);
    setTimeout(() => cat.classList.remove(cls), ms);
  };

  let VW = window.innerWidth, VH = window.innerHeight;
  window.addEventListener("resize", () => { VW = window.innerWidth; VH = window.innerHeight; }, { passive: true });
  window.addEventListener("mousemove", e => {
    const jump = Math.abs(e.clientX - mx) + Math.abs(e.clientY - my);
    mx = e.clientX; my = e.clientY;
    cs.last = Date.now();
    pTarget.x = (mx / VW) * 2 - 1;
    pTarget.y = (my / VH) * 2 - 1;
    if (cat && catOn && jump > 140 && !cs.hopLock && cs.mode !== "sleep") {
      cs.hopLock = true;
      playOnce("hop", 450);
      setTimeout(() => { cs.hopLock = false; }, 1200);
    }
  }, { passive: true });
  document.addEventListener("mouseleave", () => { pTarget.x = 0; pTarget.y = 0; });

  let pupils = null, lastPupil = "", lastCatTf = "";
  let roll = null, nextRoll = performance.now() + 9000 + Math.random() * 8000;
  function rollEyes() { roll = { t0: performance.now() }; }
  const setNight = () => { if (cat) cat.classList.toggle("night", isNight()); };
  setNight(); setInterval(setNight, 60000);
  const lookAt = () => {
    if (!cat || !catOn) return;
    const now = performance.now();
    let px, py;
    if (roll) {
      const k = (now - roll.t0) / 1100;
      if (k >= 1.35) { roll = null; nextRoll = now + 12000 + Math.random() * 12000; }
      else { const a = Math.PI - Math.PI * Math.min(1, k); px = Math.cos(a) * 1.2; py = -Math.abs(Math.sin(a)) * 1.25 - (k > 1 ? 1.1 : 0); }
    }
    if (!roll) {
      if ((cs.mode === "sit" || cs.mode === "loaf") && now > nextRoll && !isNight()) rollEyes();
      const sitting = cs.mode !== "walk";
      const loafing = cs.mode === "loaf", fx = loafing ? 47 : sitting ? 57 : 87;
      const hx = cs.x + (cs.left ? 120 - fx : fx), hy = cs.y + (loafing ? 57 : sitting ? 34 : 38);
      const dx = mx - hx, dy = my - hy, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 160);
      px = (dx / d) * 1.9 * m * (cs.left ? -1 : 1); py = (dy / d) * 1.5 * m;
    }
    const tf = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
    if (tf === lastPupil) return;
    lastPupil = tf;
    if (!pupils) pupils = Array.from(cat.querySelectorAll(".pupil"));
    pupils.forEach((el) => { el.style.transform = tf; });
  };
  let catWalkSvg = null;
  const loop = () => {
    if (!reduce && fine) applyParallax();
    if (cat && catOn) {
      if (touchMode && (VW !== window.innerWidth || VH !== window.innerHeight)) { VW = window.innerWidth; VH = window.innerHeight; }
      const now = Date.now();
      const catCx = cs.x + 60;
      let tx, ty;
      const onBelly = now < cs.belly;
      if (!onBelly && cat.classList.contains("purr") && !cs.petting) cat.classList.remove("purr");

      /* now and then she stops following and wanders off to sit somewhere */
      if (!cs.override && !onBelly && !cs.petting && now > cs.nextWander) {
        cs.override = touchMode
          ? { x: 10 + Math.random() * (VW - 120), y: VH * 0.35 + Math.random() * (VH * 0.65 - 80), until: now + 10000 + Math.random() * 8000, wander: true }
          : { x: 40 + Math.random() * (VW - 200), y: 120 + Math.random() * (VH - 240), until: now + 9000 + Math.random() * 7000, wander: true };
        cs.nextWander = now + (touchMode ? 25000 + Math.random() * 25000 : 40000 + Math.random() * 40000);
      }
      /* zoomies: every so often she suddenly races between a few spots on the screen, leaping, then acts like nothing happened */
      const awake = !onBelly && !cs.petting && cs.mode !== "sleep";
      if (!cs.zoom && awake && now > cs.nextZoom) {
        const n = 3 + Math.floor(Math.random() * 3), top = touchMode ? VH * 0.3 : 90;
        cs.zoom = { pts: Array.from({ length: n }, () => [10 + Math.random() * (VW - 140), top + Math.random() * (VH - top - 90)]), i: 0 };
        cs.nextZoom = now + 16000 + Math.random() * 22000;
        playOnce("leap", 560); cs.nextLeap = now + 700;
        if (!cs.zoomSaid) { cs.zoomSaid = true; say("Zoomies. Nobody knows why, not even her."); }
      }
      /* while following you, now and then she darts off past you */
      if (!cs.zoom && !cs.override && awake && !touchMode && now > cs.nextDart) {
        const side = Math.random() < 0.5 ? -1 : 1;
        cs.override = { x: mx + side * (140 + Math.random() * 260), y: my - 40 + (Math.random() - 0.5) * 240, until: now + 1300, run: true };
        cs.nextDart = now + 6000 + Math.random() * 9000;
      }
      if (cs.zoom) {
        const pt = cs.zoom.pts[cs.zoom.i];
        if (Math.hypot(pt[0] - cs.x, pt[1] - cs.y) < 16) {
          cs.zoom.i++;
          if (Math.random() < 0.55) { playOnce("leap", 560); cs.nextLeap = now + 700; }
          if (cs.zoom.i >= cs.zoom.pts.length) {
            cs.zoom = null; const r = Math.random(); cs.rest = r < 0.4 ? "sit" : r < 0.75 ? "groom" : "loaf";
            cs.override = { x: cs.x, y: cs.y, until: now + 2200 + Math.random() * 1800 }; cs.last = now;
          }
        }
      }
      if (cs.override && now >= cs.override.until) cs.override = null;
      if (cs.zoom) { const pt = cs.zoom.pts[cs.zoom.i]; tx = pt[0]; ty = pt[1]; }
      else if (cs.override) { tx = cs.override.x; ty = cs.override.y; }
      else if (touchMode) { tx = 8; ty = VH - 78; }
      else { tx = mx < catCx ? mx + 24 : mx - 150; ty = my - 40; }
      tx = Math.max(0, Math.min(VW - 120, tx));
      ty = Math.max(70, Math.min(VH - (touchMode ? 78 : 80), ty));
      const dx = tx - cs.x, dy = ty - cs.y;
      let moving = false;
      if (!cs.petting && !onBelly && Math.hypot(dx, dy) > 6) {
        /* far away, darting or zooming: she runs. Close by: a quick little trot */
        const dist = Math.hypot(dx, dy), wantRun = cs.zoom || (cs.override && cs.override.run) || (!(cs.override && cs.override.wander) && dist > 230);
        runK += ((wantRun ? 1 : 0) - runK) * 0.1;
        let sx = dx * 0.08, sy = dy * 0.08;
        const walkCap = cs.override && cs.override.wander ? (touchMode ? 1.3 : 1.6) : (touchMode ? 1.8 : 2.6);
        const m = Math.hypot(sx, sy), cap = lerp(walkCap, touchMode ? 5 : 7.5, runK);
        if (m > cap) { sx = sx / m * cap; sy = sy / m * cap; }
        cs.x += sx; cs.y += sy;
        moving = m > 0.35;
        walkU = (walkU + Math.hypot(sx, sy) / lerp(STRIDE, RSTRIDE, runK)) % 1;
        if (runK > 0.7 && now > (cs.nextLeap || 0)) { playOnce("leap", 560); cs.nextLeap = now + 1100 + Math.random() * 2200; }
      }
      if (moving && cs.mode !== "walk") { const r = Math.random(); cs.rest = r < 0.45 ? "sit" : r < 0.8 ? "loaf" : "groom"; }
      if (touchMode && !moving && now > (cs.nextPose || 0)) {
        const poses = ["sleep", "sleep", "groom", "loaf", "sit"];
        cs.rest = poses[Math.floor(Math.random() * poses.length)];
        cs.nextPose = now + 8000 + Math.random() * 7000;
      }
      const idle = !touchMode && now - cs.last > 9000 && !cs.petting && !(cs.override && cs.override.wander);
      if (!moving) runK *= 0.8;
      setMode(onBelly ? "belly" : moving ? "walk" : idle ? "sleep" : cs.rest);
      const left = moving ? (Math.abs(dx) > 3 ? dx < 0 : cs.left) : (cs.override || onBelly || touchMode ? cs.left : mx < cs.x + 60);
      if (left !== cs.left) { cs.left = left; cat.classList.toggle("left", left); }
      const ctf = `translate3d(${cs.x.toFixed(1)}px, ${cs.y.toFixed(1)}px, 0)`;
      if (ctf !== lastCatTf) { cat.style.transform = ctf; lastCatTf = ctf; }
      if (cs.mode === "walk") { if (!catWalkSvg) catWalkSvg = cat.querySelector(".s-walk"); poseWalk(catWalkSvg, walkU, now, moving ? runK : 0); }
      if (cs.mode === "sit" || cs.mode === "loaf" || cs.mode === "walk") lookAt();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* Email: copy it, and the cat walks over to "deliver" it */
  $$("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        btn.classList.add("is-copied");
        setTimeout(() => btn.classList.remove("is-copied"), 2200);
        if (cat && catOn) {
          const r = btn.getBoundingClientRect();
          cs.override = { x: r.left + r.width / 2 - 60, y: r.bottom + 6, until: Date.now() + 2600 };
          say("Email copied. The cat will deliver it personally.");
        } else {
          say("Email copied.");
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  /* Logo: five quick clicks and the cat shows off */
  const logo = $(".logo");
  let logoClicks = 0, logoT;
  if (logo) logo.addEventListener("click", e => {
    const onHome = /index\.html$|\/$/.test(location.pathname);
    if (!onHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    logoClicks++;
    clearTimeout(logoT);
    logoT = setTimeout(() => { logoClicks = 0; }, 1500);
    if (logoClicks >= 5 && cat) {
      logoClicks = 0;
      if (!catOn) { catOn = true; cat.classList.remove("off"); store.set("ap-cat", "on"); }
      playOnce("spin", 1900);
      say("You found the logo trick. The cat is showing off now.");
    }
  });

  /* "black cat" in the intro: one crosses your path */
  const egg = $("#egg");
  let crossing = false;
  const crossPath = () => {
    if (crossing || reduce) return;
    crossing = true;
    const c = document.createElement("div");
    c.className = "crosser" + (isNight() ? " night" : "");
    c.setAttribute("aria-hidden", "true");
    c.innerHTML = `<svg viewBox="0 0 120 80">${walkSVG}</svg>`;
    c.style.transform = "translateX(-160px)";
    document.body.appendChild(c);
    say("A black cat just crossed your path. Around here, that means good luck.", 3200);
    const csvg = c.querySelector("svg"), dist = window.innerWidth + 200, dur = Math.max(8000, dist / 0.11), t0 = performance.now();
    const stepX = () => {
      const k = Math.min(1, (performance.now() - t0) / dur), x = -160 + dist * k;
      c.style.transform = `translateX(${x.toFixed(1)}px)`;
      poseWalk(csvg, ((x + 160) / 20) % 1, performance.now());
      if (k < 1) requestAnimationFrame(stepX); else { c.remove(); crossing = false; }
    };
    requestAnimationFrame(stepX);
  };
  if (egg) { egg.addEventListener("mouseenter", crossPath); egg.addEventListener("focus", crossPath); egg.addEventListener("click", crossPath); }

  /* ---------- "View" cursor ---------- */
  const viewTargets = $$(".project[href], .fig a, .portrait, .next, .cover:not(.art)");
  if (fine && !reduce && viewTargets.length) {
    const vc = document.createElement("div");
    vc.className = "view-cursor"; vc.setAttribute("aria-hidden", "true"); vc.textContent = "View";
    document.body.appendChild(vc);
    let vx = -200, vy = -200, vtx = -200, vty = -200, on = false, scale = 0.4;
    viewTargets.forEach((el) => {
      el.classList.add("has-view");
      el.addEventListener("mouseenter", () => { on = true; vc.classList.add("on"); vc.textContent = el.matches(".project, .next") ? "View project" : "View"; vc.style.fontSize = el.matches(".project, .next") ? "12px" : "14px"; });
      el.addEventListener("mouseleave", () => { on = false; vc.classList.remove("on"); });
    });
    let running = false;
    const tick = () => {
      vx += (vtx - vx) * 0.22; vy += (vty - vy) * 0.22;
      scale += ((on ? 1 : 0.4) - scale) * 0.2;
      vc.style.transform = `translate3d(${vx.toFixed(1)}px, ${vy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      if (Math.abs(vtx - vx) + Math.abs(vty - vy) < 0.3 && Math.abs((on ? 1 : 0.4) - scale) < 0.002) { running = false; return; }
      requestAnimationFrame(tick);
    };
    const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
    window.addEventListener("mousemove", (e) => { vtx = e.clientX; vty = e.clientY; if (vx < -100) { vx = vtx; vy = vty; } if (on || scale > 0.41) wake(); }, { passive: true });
    viewTargets.forEach((el) => { el.addEventListener("mouseenter", wake); el.addEventListener("mouseleave", wake); });
  }

  /* ---------- Lightbox: view pictures, go back and forth ---------- */
  const lbItems = [];
  $$(".cover:not(.art)").forEach((c) => { const img = $("img", c); if (img) lbItems.push({ trigger: c, src: img.src, alt: img.alt, cap: img.alt }); });
  $$(".fig a").forEach((a) => { const img = $("img", a); if (img) lbItems.push({ trigger: a, src: a.getAttribute("href") || img.src, alt: img.alt, cap: ($("figcaption", a.parentElement) || {}).textContent || img.alt, diagram: !!a.closest(".hscroll") }); });
  $$(".portrait").forEach((p) => { const img = $("img", p); if (img) lbItems.push({ trigger: p, src: img.src, alt: img.alt, cap: img.alt }); });
  if (lbItems.length) {
    const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image preview");
    lb.innerHTML = `<div class="lb-stage"><img alt=""><button class="lb-btn lb-side lb-prev" type="button" aria-label="Previous image">${icon("M15 18l-6-6 6-6")}</button><button class="lb-btn lb-side lb-next" type="button" aria-label="Next image">${icon("M9 18l6-6-6-6")}</button><button class="lb-btn lb-close" type="button" aria-label="Close preview">${icon("M18 6L6 18M6 6l12 12")}</button></div><div class="lb-bar"><button class="lb-btn lb-prev" type="button" aria-label="Previous image">${icon("M15 18l-6-6 6-6")}</button><span class="count"></span><span class="lb-cap"></span><button class="lb-btn lb-zoom" type="button" aria-label="Zoom to full size" aria-pressed="false">${icon("M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-4.2-4.2M11 8v6M8 11h6")}</button><button class="lb-btn lb-next" type="button" aria-label="Next image">${icon("M9 18l6-6-6-6")}</button></div>`;
    document.body.appendChild(lb);
    const lbImg = $(".lb-stage img", lb), lbCount = $(".count", lb), lbCap = $(".lb-cap", lb);
    let cur = 0, lastFocus = null;
    const lbStage = $(".lb-stage", lb), zoomBtn = $(".lb-zoom", lb);
    const setZoom = (on, cx, cy) => {
      if (on && !lb.classList.contains("zoomable")) return;
      const r = lbImg.getBoundingClientRect();
      const rx = cx === undefined ? 0.5 : (cx - r.left) / r.width, ry = cy === undefined ? 0 : (cy - r.top) / r.height;
      lbStage.classList.toggle("zoom", on);
      lb.classList.toggle("zoomed", on);
      zoomBtn.setAttribute("aria-pressed", on ? "true" : "false");
      zoomBtn.setAttribute("aria-label", on ? "Fit to screen" : "Zoom to full size");
      if (on) {
        const sr = lbStage.getBoundingClientRect(), nr = lbImg.getBoundingClientRect();
        const px = cx === undefined ? sr.left + sr.width / 2 : cx, py = cy === undefined ? sr.top + 80 : cy;
        lbStage.scrollLeft += (nr.left + rx * nr.width) - px;
        lbStage.scrollTop += (nr.top + ry * nr.height) - py;
      }
    };
    lbImg.addEventListener("click", (e) => { e.stopPropagation(); setZoom(!lbStage.classList.contains("zoom"), e.clientX, e.clientY); });
    zoomBtn.addEventListener("click", () => setZoom(!lbStage.classList.contains("zoom")));
    const showLb = (i) => {
      cur = (i + lbItems.length) % lbItems.length;
      const it = lbItems[cur];
      lbImg.classList.remove("ready");
      const stage = lbImg.parentElement;
      setZoom(false);
      const fit = () => {
        const nw = lbImg.naturalWidth || 1, nh = lbImg.naturalHeight || 1;
        const cs = getComputedStyle(stage), aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const fitScale = Math.min(aw / nw, (window.innerHeight - 170) / nh, 1);
        stage.classList.toggle("long", nh > nw * 1.6 || fitScale < 0.8);
        stage.scrollTop = 0; stage.scrollLeft = 0;
        requestAnimationFrame(() => lb.classList.toggle("zoomable", lbImg.getBoundingClientRect().width < nw * 0.92));
      };
      lbImg.onload = () => { fit(); lbImg.classList.add("ready"); };
      lbImg.src = it.src; lbImg.alt = it.alt || "";
      if (lbImg.complete) { fit(); lbImg.classList.add("ready"); }
      lbCount.textContent = `${cur + 1} / ${lbItems.length}`;
      lbCap.textContent = it.cap || "";
      const next = lbItems[(cur + 1) % lbItems.length]; if (next) { const pre = new Image(); pre.src = next.src; }
    };
    const openLb = (i) => { lastFocus = document.activeElement; showLb(i); lb.classList.add("open"); document.body.classList.add("lb-lock"); $(".lb-close", lb).focus(); };
    const closeLb = () => { lb.classList.remove("open"); document.body.classList.remove("lb-lock"); if (lastFocus) lastFocus.focus(); };
    lbItems.forEach((it, i) => {
      it.trigger.addEventListener("click", (e) => { e.preventDefault(); openLb(i); });
      if (!it.trigger.matches("a, button")) { it.trigger.setAttribute("tabindex", "0"); it.trigger.setAttribute("role", "button"); it.trigger.setAttribute("aria-label", "View " + (it.alt || "image")); it.trigger.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(i); } }); }
    });
    $$(".lb-prev", lb).forEach((b) => b.addEventListener("click", () => showLb(cur - 1)));
    $$(".lb-next", lb).forEach((b) => b.addEventListener("click", () => showLb(cur + 1)));
    $(".lb-close", lb).addEventListener("click", closeLb);
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") { if (lbStage.classList.contains("zoom")) setZoom(false); else closeLb(); }
      if (e.key === "ArrowRight") showLb(cur + 1);
      if (e.key === "ArrowLeft") showLb(cur - 1);
      if (e.key === "Tab") { const f = $$("button", lb); const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    });
    let sx = null;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (sx === null || lbStage.classList.contains("zoom")) { sx = null; return; } const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) showLb(cur + (d < 0 ? 1 : -1)); sx = null; });
  }

  /* ---- Outside work: stacked cards ---- */
  (function () {
    const deck = document.getElementById("deck");
    if (!deck) return;
    let cards = Array.from(deck.querySelectorAll(".card-h"));
    const copy = document.getElementById("odCopy"), t = document.getElementById("odTitle"), l = document.getElementById("odLine");
    const render = () => cards.forEach((c, i) => { c.style.setProperty("--i", i); c.classList.remove("out"); c.tabIndex = i === 0 ? 0 : -1; c.setAttribute("aria-hidden", i === 0 ? "false" : "true"); });
    let busy = false;
    deck.addEventListener("click", () => {
      if (busy) return; busy = true;
      cards[0].classList.add("out"); copy.classList.add("swap");
      setTimeout(() => {
        cards.push(cards.shift()); render();
        t.textContent = cards[0].dataset.title; l.textContent = cards[0].dataset.line;
        copy.classList.remove("swap"); busy = false;
      }, 420);
    });
    render();
  })();

  /* ---- Expertise scenes: step through each animation while its panel is open ---- */
  (function () {
    const reduceM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".viz[data-steps]").forEach((v) => {
      const n = +v.dataset.steps; let s = 0;
      if (reduceM) { v.dataset.step = n - 1; return; }
      setInterval(() => {
        const panel = v.closest(".skill");
        const open = !panel || panel.classList.contains("on") || getComputedStyle(panel).display === "block";
        if (!open || document.hidden) return;
        s = (s + 1) % n; v.dataset.step = s;
      }, 2400);
    });
  })();
})();

/* Outside work strip */
(() => {
  const strip = document.getElementById("strip"); if (!strip) return;
  const items = Array.from(strip.querySelectorAll(".strip-item"));
  items.forEach((it) => it.addEventListener("click", () => {
    items.forEach((o) => { const on = o === it; o.classList.toggle("on", on); o.setAttribute("aria-expanded", on); });
  }));
})();

/* Outside work: polaroids (tap to straighten on touch) */
(() => {
  const pols = Array.from(document.querySelectorAll(".pol")); if (!pols.length) return;
  pols.forEach((p) => p.addEventListener("click", () => { const was = p.classList.contains("on"); pols.forEach((o) => o.classList.remove("on")); if (!was) p.classList.add("on"); }));
})();

/* Horizontal scrollers: arrow buttons */
(() => {
  document.querySelectorAll(".hscroll").forEach((box) => {
    const track = box.querySelector(".hs-track");
    const head = box.previousElementSibling;
    const prev = head && head.querySelector(".hs-prev"), next = head && head.querySelector(".hs-next");
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
      box.classList.toggle("end", track.scrollLeft >= max);
      if (head) head.querySelector(".hs-btns").hidden = max <= 0;
    };
    const go = (d) => track.scrollBy({ left: d * track.clientWidth * 0.8, behavior: "smooth" });
    if (prev) prev.addEventListener("click", () => go(-1));
    if (next) next.addEventListener("click", () => go(1));
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    track.querySelectorAll("img").forEach((i) => i.addEventListener("load", sync));
    sync();
  });
})();

/* Pause decorative loops when they are off screen */
(() => {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "100px" });
  document.querySelectorAll(".line-scroll, .marquee, .viz").forEach((el) => io.observe(el));
})();

/* ---------- Touch: black paw prints follow your finger ---------- */
(() => {
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "paws"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  const PAW = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.6" rx="5.2" ry="4.4"/><ellipse cx="5.6" cy="9.6" rx="2.1" ry="2.7" transform="rotate(-20 5.6 9.6)"/><ellipse cx="9.6" cy="5.6" rx="2.2" ry="2.8" transform="rotate(-6 9.6 5.6)"/><ellipse cx="14.4" cy="5.6" rx="2.2" ry="2.8" transform="rotate(6 14.4 5.6)"/><ellipse cx="18.4" cy="9.6" rx="2.1" ry="2.7" transform="rotate(20 18.4 9.6)"/></svg>';
  let last = null, travelled = 0, side = 1, count = 0;
  const MAX = 28;
  const stamp = (x, y, angle) => {
    side = -side;
    const off = 7 + Math.random() * 3, jit = (Math.random() - 0.5) * 16;
    const a = angle + jit * Math.PI / 180;
    const px = x + Math.cos(a + Math.PI / 2) * off * side + (Math.random() - 0.5) * 4;
    const py = y + Math.sin(a + Math.PI / 2) * off * side + (Math.random() - 0.5) * 4;
    const el = document.createElement("i");
    el.innerHTML = PAW;
    el.style.transform = `translate(${px - 11}px, ${py - 11}px) rotate(${(a * 180 / Math.PI + 90).toFixed(0)}deg) scale(${(0.85 + Math.random() * 0.25).toFixed(2)})`;
    layer.appendChild(el);
    if (++count > MAX) { const f = layer.firstChild; if (f) f.remove(); count--; }
    setTimeout(() => { el.remove(); count = Math.max(0, count - 1); }, 1900);
  };
  window.addEventListener("touchstart", (e) => {
    const t = e.touches[0]; if (!t) return;
    last = { x: t.clientX, y: t.clientY }; travelled = 0;
    stamp(t.clientX, t.clientY, -Math.PI / 2);
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    const t = e.touches[0]; if (!t || !last) return;
    const dx = t.clientX - last.x, dy = t.clientY - last.y, d = Math.hypot(dx, dy);
    travelled += d;
    if (travelled >= 30) { stamp(t.clientX, t.clientY, Math.atan2(dy, dx)); travelled = 0; }
    last = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  window.addEventListener("touchend", () => { last = null; }, { passive: true });
})();
