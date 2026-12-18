/* Page transitions and the opening. Loaded in <head> on every page. Same result on a computer folder and online.
   - Nav pill (Home, Me) or project card: it grows until it fills the screen, then the next page appears. */
(() => {
  const root = document.documentElement;
  const ss = {
    get: (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { } },
    del: (k) => { try { sessionStorage.removeItem(k); } catch { } },
  };
  const fileOf = (u) => new URL(u, location.href).pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const here = fileOf(location.href), KEY = "ap-nav";
  const CASES = ["lumi", "novel-office", "meeting-room", "homeward"];
  const incoming = ss.get(KEY); ss.del(KEY);
  const from = incoming && incoming.to === here && Date.now() - incoming.t < 8000 ? incoming : null;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* Opening the home page (or refreshing it): the cat says hi.
     Not when you come back to it from another page of the site. */
  if (here === "index" && !from) {
    const nt = performance.getEntriesByType("navigation")[0];
    if (!(nt && nt.type === "back_forward")) root.classList.add("gate-on");
  }
  document.addEventListener("DOMContentLoaded", () => {
    const gate = document.getElementById("gate"); if (!gate) return;
    if (!root.classList.contains("gate-on")) { gate.remove(); return; }
    let gone = false;
    const leave = () => {
      if (gone) return; gone = true;
      root.classList.remove("gate-on"); root.classList.add("gate-off");
      setTimeout(() => { gate.remove(); root.classList.remove("gate-off"); }, 450);
    };
    const start = () => {
      setTimeout(leave, 1800);
      /* a click or Escape skips it */
      setTimeout(() => { addEventListener("pointerdown", leave, { once: true }); addEventListener("keydown", (e) => { if (e.key === "Escape") leave(); }); }, 400);
    };
    /* opened in a background tab: wait until someone is looking */
    if (document.hidden) document.addEventListener("visibilitychange", start, { once: true }); else start();
  });

  /* ---------- Moving between pages: what you clicked grows into the next page ----------
     A nav pill (Home, Me) or a project card stretches out until it fills the screen,
     the next page loads underneath, and the cover lifts away. */
  const GROW = "cubic-bezier(.22, 1, .36, 1)";
  const solid = (c, fb) => (!c || c === "transparent" || /rgba\([^)]*,\s*0(\.0+)?\)$/.test(c) ? fb : c);
  const grow = (src, isCard, go) => {
    const r = src.getBoundingClientRect(), cs = getComputedStyle(src);
    const rad = isCard ? parseFloat(cs.borderTopLeftRadius) || 16 : r.height / 2;
    const layer = document.createElement("div"); layer.className = "grow"; layer.setAttribute("aria-hidden", "true");
    const from = isCard ? solid(cs.backgroundColor, "#1D0F0B") : "#2B1412";
    Object.assign(layer.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: rad + "px", background: from });
    if (isCard) {
      /* the card itself goes along: its picture and text ride the growing card, then fade */
      const c = src.cloneNode(true); c.classList.remove("reveal", "in"); c.removeAttribute("href");
      Object.assign(c.style, { position: "absolute", left: 0, top: 0, width: r.width + "px", height: r.height + "px", margin: 0, transform: "none", pointerEvents: "none", background: "transparent" });
      layer.appendChild(c);
      c.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }], { duration: 380, delay: 120, easing: "ease-out", fill: "forwards" });
      src.style.visibility = "hidden";
    }
    root.appendChild(layer); root.classList.add("leaving");
    const end = { left: "0px", top: "0px", width: innerWidth + "px", height: innerHeight + "px", borderRadius: "0px", background: getComputedStyle(document.body).backgroundColor || "#0B0707" };
    const dur = isCard ? 760 : 700;
    layer.animate([{ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: rad + "px", background: from }, end], { duration: dur, easing: GROW, fill: "forwards" });
    /* start loading the next page just before the panel fills the screen, so there's no blank pause */
    setTimeout(go, dur * 0.72);
  };

  /* ---------- Leaving ---------- */
  let busy = false;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.host !== location.host || url.protocol !== location.protocol || !/(\.html|\/)$/.test(url.pathname)) return;
    const to = fileOf(url.href);
    if (to === here) return;
    const card = a.matches(".project, .next") && CASES.includes(to);
    const pill = !card && (a.closest(".nav") || a.matches(".btn, .back"));
    if (!card && !pill) return;
    e.preventDefault(); if (busy) return; busy = true;
    grow(a, card, () => { ss.set(KEY, { t: Date.now(), to, kind: "grow" }); location.href = url.href; });
  });
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    busy = false; root.classList.remove("leaving");
    document.querySelectorAll(".grow").forEach((f) => f.remove());
    document.querySelectorAll(".project").forEach((c) => (c.style.visibility = ""));
  });

  /* ---------- Arriving: the cover lifts and the page settles in ---------- */
  if (!from) return;
  root.classList.add("grow-in");
  document.addEventListener("DOMContentLoaded", () => {
    const goal = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (goal) goal.scrollIntoView({ behavior: "instant" });
    requestAnimationFrame(() => {
      root.classList.add("grow-in-go");
      setTimeout(() => root.classList.remove("grow-in", "grow-in-go"), 900);
    });
  });
})();
