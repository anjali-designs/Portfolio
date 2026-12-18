/* Depth on pictures: they lean towards the pointer and drift a little as you scroll. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (s) => [...document.querySelectorAll(s)];
  if (fine) $$(".portrait").forEach((el) => {
    el.classList.add("lean");
    const max = el.matches(".portrait") ? 6 : 2.2;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.classList.add("live");
      el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 2 * max).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((.5 - (e.clientY - r.top) / r.height) * 2 * max).toFixed(2) + "deg");
    });
    el.addEventListener("pointerleave", () => { el.classList.remove("live"); el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
  });
  const small = matchMedia("(max-width: 900px)");
  const drift = [
    ...$$(".portrait").map((el) => ({ el, amt: -28 })),
    ...$$(".pol").map((el, i) => ({ el, amt: [10, -12, 16, -8, 14, -14][i % 6] })),
  ];
  const stack = $$(".stack-item");
  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight, k = small.matches ? 0 : 1;
    const pos = drift.map((d) => { const r = d.el.getBoundingClientRect(); return (r.top + r.height / 2 - (d.y || 0)) / vh - .5; });
    const tops = stack.map((s) => s.getBoundingClientRect().top);
    drift.forEach((d, i) => { if (Math.abs(pos[i]) > 1.3) return; d.y = Math.max(-1, Math.min(1, pos[i])) * d.amt * k; d.el.style.translate = `0 ${d.y.toFixed(1)}px`; });
    stack.forEach((s, i) => {
      if (i === stack.length - 1) return;
      const c = k * Math.max(0, Math.min(1, 1 - (tops[i + 1] - tops[i] - 14) / s.offsetHeight));
      s.style.scale = (1 - c * .04).toFixed(4); s.style.filter = c > .01 ? `brightness(${(1 - c * .5).toFixed(3)})` : "";
    });
  };
  const wake = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); wake();
})();

/* ---------- Premium feel: weighted scrolling, headings that rise line by line, and magnetic buttons ---------- */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Headings rise into view line by line, from behind a mask */
  const HEADS = "h1, .section-head h2, .skills-head h2, .know h2, .contact h2, .cs-block > h2, .gallery-head h2";
  const heads = reduce ? [] : $$(HEADS).filter((h) => !h.closest(".gate, .project, .grow"));
  const wrapWord = (node) => {
    const w = document.createElement("span"); w.className = "w";
    const i = document.createElement("span"); i.className = "wi";
    i.appendChild(node); w.appendChild(i); return w;
  };
  heads.forEach((h) => {
    if (!h.textContent.trim()) return;
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    const splitIn = (el) => [...el.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => { if (t) frag.appendChild(/^\s+$/.test(t) ? document.createTextNode(" ") : wrapWord(document.createTextNode(t))); });
        el.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.nodeName !== "BR") splitIn(n);
    });
    splitIn(h);
    $$(".w", h).forEach((w) => w.setAttribute("aria-hidden", "true"));
    h.classList.add("split");
  });
  const lines = (h) => {
    let top = null, n = -1;
    $$(".w", h).forEach((w) => { const t = w.offsetTop; if (top === null || Math.abs(t - top) > 4) { top = t; n++; } w.firstChild.style.transitionDelay = (n * 0.09).toFixed(2) + "s"; });
  };
  heads.forEach(lines);
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => heads.forEach(lines), 150); });
  const show = (h) => h.classList.add("in");
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  const watch = () => heads.forEach((h) => (io ? io.observe(h) : show(h)));
  /* on the home page, wait for the cat's hello to finish */
  if (root.classList.contains("gate-on")) {
    const mo = new MutationObserver(() => { if (!root.classList.contains("gate-on")) { mo.disconnect(); setTimeout(watch, 150); } });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
  } else setTimeout(watch, 60);

  if (!fine || reduce) return;

  /* Weighted scrolling: the page glides to where the wheel sends it */
  (() => {
    let target = scrollY, cur = scrollY, running = false;
    const max = () => root.scrollHeight - innerHeight;
    root.style.scrollBehavior = "auto";
    const canScroll = (el, dy) => {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
        }
      }
      return false;
    };
    const step = () => {
      cur += (target - cur) * 0.1;
      if (Math.abs(target - cur) < 0.5) cur = target;
      scrollTo({ top: cur, behavior: "instant" });
      if (cur !== target) requestAnimationFrame(step); else running = false;
    };
    const run = () => { if (!running) { running = true; cur = scrollY; requestAnimationFrame(step); } };
    addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented || document.body.classList.contains("lb-lock")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!running) target = scrollY;
      const d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
      target = Math.max(0, Math.min(max(), target + d));
      run();
    }, { passive: false });
    /* keyboard, scrollbar and jumps keep their own way */
    addEventListener("scroll", () => { if (!running) target = cur = scrollY; }, { passive: true });
    addEventListener("keydown", () => { running = false; target = cur = scrollY; });
    /* links to a place on the same page glide there too */
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey) return;
      const u = new URL(a.href, location.href);
      if (u.pathname !== location.pathname || u.search !== location.search || u.hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(u.hash.slice(1))); if (!el) return;
      e.preventDefault();
      const off = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      target = Math.max(0, Math.min(max(), el.getBoundingClientRect().top + scrollY - off));
      history.pushState(null, "", u.hash); run();
    });
  })();

  /* Magnetic buttons: they lean towards the pointer and spring back */
  $$(".btn, .nav a, .open i, .hs-btn").forEach((b) => {
    b.classList.add("mag");
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22, y = (e.clientY - r.top - r.height / 2) * 0.3;
      b.style.translate = `${Math.max(-10, Math.min(10, x)).toFixed(1)}px ${Math.max(-8, Math.min(8, y)).toFixed(1)}px`;
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });

})();
