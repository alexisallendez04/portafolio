/* =========================================================
   CABAÑAS LAS SIRENAS · interacciones
   Lo editable está arriba: WhatsApp, capacidad, ambientes y valija.
   ========================================================= */
(() => {
  "use strict";

  /* ---------------- DATOS ---------------- */
  const WA = "5491126299071"; // 11 2629-9071 (confirmar con el complejo)
  const MAX = 5;              // personas por cabaña
  const IMG = "assets/img/";
  const ROOMS = [
    { id: "living", icon: "sofa", name: "Living", img: "living", alt: "Living con sillón y almohadones de colores, mesa blanca y escalera de madera", text: "Integrado con la cocina, con mesa para cuatro y ventanas que dan al verde." },
    { id: "cocina", icon: "cooking-pot", name: "Cocina", img: "cocina", alt: "Cocina integrada con mesa blanca, heladera, horno y alfombra tejida al crochet", text: "Con horno, heladera, microondas, tostadora, cafetera y la vajilla completa." },
    { id: "matrimonial", icon: "bed-double", name: "Habitación principal", img: "matrimonial", alt: "Habitación con cama matrimonial de acolchado rojo y ventana abierta al bosque", text: "Cama matrimonial y una ventana grande a la altura de las copas." },
    { id: "camas", icon: "bed-single", name: "Segunda habitación", img: "dos-camas", alt: "Habitación con dos camas individuales de acolchado mostaza junto a la ventana", text: "Dos camas individuales, con la ropa de blanco y las toallas incluidas." },
    { id: "afuera", icon: "flame", name: "Afuera", img: "frente", alt: "Frente de madera de la cabaña al sol, con reposeras sobre las piedritas", text: "Reposeras, parrilla individual y la sombra de los árboles." }
  ];
  const ITEMS = [
    ["bed-double", "Sábanas"], ["towel-rack", "Toallas"], ["utensils-crossed", "Vajilla"],
    ["microwave", "Microondas"], ["sandwich", "Tostadora"], ["coffee", "Cafetera"]
  ];

  /* ---------------- BASE ---------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const anim = !reduced && !!window.gsap && !!window.ScrollTrigger;
  if (!anim) root.classList.remove("js-anim");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONS || {})[n] || ""}</svg>`;
  const sirena = `<svg aria-hidden="true"><use href="#sirena" /></svg>`;
  $$("[data-icon]").forEach((el) => { el.outerHTML = icon(el.dataset.icon); });

  let lenis = null;
  if (anim) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0); // en equipos lentos la animación saltea cuadros, no se alarga
    if (window.Lenis && fine) {
      lenis = new Lenis({ lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
    }
  }
  const go = (id) => {
    const el = $(id);
    if (!el) return;
    const top = id === "#inicio" ? 0 : el.getBoundingClientRect().top + scrollY - 70;
    if (lenis) lenis.scrollTo(top, { duration: 1.5 });
    else scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  /* ---------------- AGUA: los bordes ondulan y responden al mouse ---------------- */
  const waters = $$("[data-water]").map((svg) => {
    const w = { svg, path: $("path", svg), mode: svg.dataset.water || "h", n: 26, y: [], v: [], on: false, seed: Math.random() * 9, W: 0, H: 0 };
    w.y = Array(w.n).fill(0); w.v = Array(w.n).fill(0);
    new ResizeObserver(([e]) => { w.W = e.contentRect.width; w.H = e.contentRect.height; drawWater(w, 0); }).observe(svg);
    new IntersectionObserver(([e]) => { w.on = e.isIntersecting; }, { rootMargin: "80px" }).observe(svg);
    return w;
  });
  function drawWater(w, t) {
    if (!w.W || !w.H) return;
    const vert = w.mode === "v", L = vert ? w.H : w.W, D = vert ? w.W : w.H, amp = D * 0.17;
    const p = w.y.map((y, i) => {
      const a = (i / (w.n - 1)) * L;
      const s = Math.sin(a / 130 + t * 1.1 + w.seed) * amp + Math.sin(a / 61 - t * 0.8 + w.seed) * amp * 0.4;
      return [a, clamp(D * 0.5 + s + y, 2, D - 2)];
    });
    const q = p.map(([a, b]) => (vert ? [b, a] : [a, b]).map((n) => n.toFixed(1)));
    let d = vert ? `M0 0L${q[0]}` : `M0 ${D}L${q[0]}`;
    for (let i = 1; i < q.length - 1; i++) d += `Q${q[i]} ${((+q[i][0] + +q[i + 1][0]) / 2).toFixed(1)},${((+q[i][1] + +q[i + 1][1]) / 2).toFixed(1)}`;
    d += `L${q.at(-1)}` + (vert ? `L0 ${L}Z` : `L${L} ${D}Z`);
    w.path.setAttribute("d", d);
  }
  const poke = (w, k, force) => { // k: 0..1 a lo largo del borde
    const c = k * (w.n - 1);
    for (let i = 0; i < w.n; i++) w.v[i] += force * Math.exp(-((i - c) ** 2) / 3);
  };
  if (!reduced) {
    let sy = scrollY;
    const tick = (ms) => {
      const ds = clamp(scrollY - sy, -60, 60); sy = scrollY;
      for (const w of waters) {
        if (!w.on) continue;
        for (let i = 0; i < w.n; i++) {
          const l = w.y[i - 1] ?? w.y[i], r = w.y[i + 1] ?? w.y[i];
          w.v[i] = (w.v[i] + (l + r - 2 * w.y[i]) * 0.16 - w.y[i] * 0.02 + ds * 0.012 * Math.sin(i * 1.3 + ms / 300)) * 0.955;
        }
        for (let i = 0; i < w.n; i++) w.y[i] = clamp(w.y[i] + w.v[i], -40, 40);
        drawWater(w, ms / 1000);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    addEventListener("pointermove", (e) => {
      for (const w of waters) {
        if (!w.on || !w.W) continue;
        const r = w.svg.getBoundingClientRect(), vert = w.mode === "v";
        if (e.clientX < r.left - 30 || e.clientX > r.right + 30 || e.clientY < r.top - 30 || e.clientY > r.bottom + 30) continue;
        poke(w, vert ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width, clamp((vert ? e.movementX : e.movementY) * 0.22, -5, 5));
      }
    }, { passive: true });
  }

  /* ---------------- BURBUJAS ---------------- */
  const bubbles = (x, y, n = 9, color = "#fff") => {
    if (!anim) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i"), s = 5 + Math.random() * 14;
      b.className = "bub"; b.style.cssText = `width:${s}px;height:${s}px;color:${color}`;
      document.body.append(b);
      gsap.fromTo(b, { x: x - s / 2, y: y - s / 2, scale: 0.2 }, { x: x + (Math.random() - 0.5) * 130, y: y - 50 - Math.random() * 120, scale: 1, duration: 0.9 + Math.random() * 0.7, ease: "power2.out" });
      gsap.to(b, { opacity: 0, duration: 0.4, delay: 0.8 + Math.random() * 0.3, onComplete: () => b.remove() });
    }
  };

  /* ---------------- ENTRADA + PORTADA ---------------- */
  const words = (el, cls) => { // separa en palabras sin perder el texto para lectores de pantalla
    const txt = el.textContent.trim();
    el.setAttribute("aria-label", txt);
    if (el.tagName === "P") el.setAttribute("role", "text");
    el.innerHTML = txt.split(/\s+/).map((w) => cls === "sw" ? `<span class="sw" aria-hidden="true">${w}</span>` : `<span class="ww" aria-hidden="true"><span>${w}</span></span>`).join(" ");
    return $$(cls === "sw" ? ".sw" : ".ww > span", el);
  };
  if (anim) {
    const intro = $(".intro"), fish = $$(".intro__school svg");
    const tl = gsap.timeline({ onComplete: () => intro.remove() });
    // se puede saltear con un toque, la rueda o una tecla, y nunca dura más de 6 s
    const skip = () => { if (tl.progress() < 1) tl.timeScale(4); };
    ["pointerdown", "wheel", "keydown"].forEach((ev) => addEventListener(ev, skip, { once: true, passive: true }));
    setTimeout(() => tl.progress(1), 6000);
    tl.from(fish, { x: () => -innerWidth * 0.75, y: 70, rotation: 14, duration: 1.15, ease: "power3.out", stagger: 0.1 })
      .to(fish, { x: () => innerWidth * 0.85, y: -60, rotation: -10, duration: 0.85, ease: "power2.in", stagger: 0.06 }, "+=0.3")
      .to(intro, { y: () => innerHeight + 90, duration: 1.25, ease: "power3.inOut" }, "-=0.5")
      .from(".hero__photo img", { scale: 1.2, duration: 1.9, ease: "power3.out" }, "<0.25")
      .to(".hero__title .line > span", { y: 0, duration: 1.1, ease: "power4.out", stagger: 0.1 }, "<0.25")
      .to([".hero__lead", ".hero__ctas"], { opacity: 1, duration: 0.8, stagger: 0.12 }, "<0.45")
      .to(".school", { opacity: 1, duration: 0.3 }, "<")
      .from(".school__s svg", { x: () => -innerWidth * 0.5, duration: 1.7, ease: "power3.out", stagger: 0.12, clearProps: "transform" }, "<");

    gsap.to(".hero__photo img", { yPercent: -9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    // al bajar, las sirenas se van nadando
    gsap.to(".school", { x: () => innerWidth * 0.5, y: -90, rotation: -8, ease: "power1.in", scrollTrigger: { trigger: ".hero", start: "top top", end: "90% top", scrub: 0.6, invalidateOnRefresh: true } });
  }
  const school = $$(".school__s");
  school.forEach((b) => b.addEventListener("click", (e) => {
    bubbles(e.clientX, e.clientY, 14);
    if (anim) gsap.fromTo(b, { rotation: 0 }, { rotation: -360, duration: 1.2, ease: "power2.inOut" });
  }));
  if (anim && fine) {
    const mv = school.map((s, i) => [gsap.quickTo(s, "x", { duration: 0.9 + i * 0.3, ease: "power3" }), gsap.quickTo(s, "y", { duration: 0.9 + i * 0.3, ease: "power3" })]);
    $(".hero").addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      mv.forEach(([mx, my], i) => { mx(x * (34 + i * 16)); my(y * (26 + i * 12)); });
    });
    $$(".magnetic").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1,.45)" }), y = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1,.45)" });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.2); y((e.clientY - r.top - r.height / 2) * 0.3); });
      el.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }

  /* ---------------- ENCABEZADO + MENÚ ---------------- */
  const header = $(".header"), menu = $("#menu"), mBtn = $(".menu-btn"), wa = $(".wa");
  const setMenu = (o) => {
    menu.classList.toggle("is-open", o); menu.inert = !o;
    mBtn.setAttribute("aria-expanded", o); mBtn.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
    document.body.style.overflow = o ? "hidden" : "";
    if (lenis) o ? lenis.stop() : lenis.start();
  };
  mBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); mBtn.focus(); } });
  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("is-solid", y > innerHeight * 0.7);
    header.classList.toggle("is-hidden", y > last && y > innerHeight && !menu.classList.contains("is-open"));
    wa.classList.toggle("is-on", y > innerHeight * 0.6 && !askVisible);
    last = y;
  };
  let askVisible = false; // el botón flotante no tapa el recorrido al mar ni el formulario
  const busy = new Set();
  const askIO = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? busy.add(e.target) : busy.delete(e.target))); askVisible = busy.size > 0; onScroll(); }, { threshold: 0.15 });
  askIO.observe($(".ask")); askIO.observe($(".pano"));
  addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    if (menu.classList.contains("is-open")) setMenu(false);
    go(a.getAttribute("href"));
  });
  const navIO = new IntersectionObserver((es) => es.forEach((e) => {
    const l = $(`.nav a[href="#${e.target.id}"]`); if (l) l.classList.toggle("is-on", e.isIntersecting);
  }), { rootMargin: "-48% 0px -50%" });
  $$("main section[id]").forEach((s) => navIO.observe(s));

  /* ---------------- APARICIONES ---------------- */
  if (anim) {
    $$("[data-words]").forEach((el) => gsap.from(words(el), { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 88%" } }));
    $$("[data-scrub]").forEach((el) => gsap.fromTo(words(el, "sw"), { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: true } }));
    $$("[data-reveal]").forEach((el) => gsap.from(el, { clipPath: "inset(100% 0 0 0 round 18px)", duration: 1.3, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } }));
    gsap.from(".foot__school svg", { x: () => -innerWidth * 0.7, ease: "power2.out", stagger: 0.06, scrollTrigger: { trigger: ".foot", start: "top 90%", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true } });
  }

  /* ---------------- LA CABAÑA ---------------- */
  const stage = $("#stage"), tabs = $("#tabs"), facade = $("#facade");
  let room = null, z = 1;
  tabs.innerHTML = ROOMS.map((r) => `<button type="button" class="tab" data-id="${r.id}" aria-pressed="false">${icon(r.icon)}${r.name}</button>`).join("");
  const setRoom = (id, first) => {
    if (room && room.id === id) return;
    room = ROOMS.find((r) => r.id === id);
    $$(".tab").forEach((t) => t.setAttribute("aria-pressed", t.dataset.id === id));
    $$(".room").forEach((g) => g.classList.toggle("is-on", g.dataset.room === id));
    const old = $$("img", stage), im = new Image();
    im.src = `${IMG}${room.img}.webp`; im.alt = room.alt; im.style.zIndex = ++z;
    $(".roomview__zoom").style.zIndex = z + 1;
    stage.append(im);
    $("#roomName").textContent = room.name; $("#roomText").textContent = room.text;
    const clean = () => old.forEach((o) => o.remove());
    if (first || !anim) return clean();
    // la foto se abre desde el lado donde está la ventana tocada
    const up = id === "matrimonial" || id === "camas";
    gsap.fromTo(im, { clipPath: `circle(0% at 0% ${up ? 15 : 85}%)`, scale: 1.15 }, { clipPath: `circle(150% at 0% ${up ? 15 : 85}%)`, scale: 1, duration: 1.1, ease: "power3.inOut", onComplete: clean });
    gsap.fromTo(["#roomName", "#roomText"], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, delay: 0.25, ease: "power3.out" });
  };
  setRoom("living", true);
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) { setRoom(b.dataset.id); b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } });
  facade.addEventListener("click", (e) => { const g = e.target.closest(".room"); if (g) setRoom(g.dataset.room); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ROOMS.forEach((r) => { new Image().src = `${IMG}${r.img}.webp`; }); o.disconnect(); } }, { rootMargin: "600px" }).observe(facade);

  const vane = $("#vane"), vs = $(".f-vane__s");
  if (anim) {
    vane.addEventListener("pointerenter", () => gsap.fromTo(vs, { scaleX: 1 }, { keyframes: { scaleX: [1, -1, 1, -1, 1, -0.6, 1] }, duration: 2.2, ease: "power2.out", overwrite: true }));
  }
  const night = $("#night");
  night.addEventListener("click", () => {
    const on = night.getAttribute("aria-pressed") !== "true";
    night.setAttribute("aria-pressed", on); facade.classList.toggle("is-night", on);
    $("#nightTxt").textContent = on ? "Ver de día" : "Ver de noche";
  });

  /* ---------------- VISOR ---------------- */
  const PHOTOS = [...ROOMS, { name: "La entrada", img: "reposeras", alt: "Reposeras junto a la puerta de madera y la parrilla" }, { name: "Entre los árboles", img: "casa", alt: "La cabaña de madera y paredes rojas entre los árboles" }];
  const light = $("#light"), lImg = $("#lightImg");
  let li = 0;
  const showL = (n, dir = 0) => {
    li = (n + PHOTOS.length) % PHOTOS.length;
    lImg.src = `${IMG}${PHOTOS[li].img}.webp`; lImg.alt = PHOTOS[li].alt; $("#lightCap").textContent = PHOTOS[li].name;
    if (anim) gsap.fromTo(lImg, { x: dir * 90, opacity: 0, scale: dir ? 1 : 0.92 }, { x: 0, opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" });
  };
  stage.addEventListener("click", () => { light.showModal(); showL(ROOMS.indexOf(room)); if (lenis) lenis.stop(); });
  light.addEventListener("close", () => { if (lenis) lenis.start(); });
  $(".light__x").addEventListener("click", () => light.close());
  $(".light__p").addEventListener("click", () => showL(li - 1, -1));
  $(".light__n").addEventListener("click", () => showL(li + 1, 1));
  light.addEventListener("click", (e) => { if (e.target === light) light.close(); });
  light.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") showL(li + 1, 1); if (e.key === "ArrowLeft") showL(li - 1, -1); });
  let tx = null;
  light.addEventListener("pointerdown", (e) => { tx = e.clientX; });
  light.addEventListener("pointerup", (e) => { const d = tx === null ? 0 : e.clientX - tx; if (Math.abs(d) > 45) showL(li + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); tx = null; });
  lImg.draggable = false;

  /* ---------------- VALIJA ---------------- */
  const inCase = $("#caseItems"), onShelf = $("#shelfItems"), sMsg = $("#shelfMsg"), packAll = $("#packAll");
  inCase.innerHTML = ITEMS.map(([ic, n]) => `<li data-item><button type="button" class="chip">${icon(ic)}${n}</button></li>`).join("") + `<li><button type="button" class="chip" id="malla">${icon("sun")}Malla</button></li>`;
  const packState = () => {
    const n = $$("[data-item]", onShelf).length;
    sMsg.textContent = !n ? "Tocá algo de la valija para dejarlo en casa." : n < ITEMS.length ? `${n} ${n === 1 ? "cosa menos" : "cosas menos"} para cargar.` : "Listo: con la malla alcanza.";
    $("span", packAll).textContent = n === ITEMS.length ? "Volver a armarla" : "Sacar todo";
    $("#caseLabel").textContent = n === ITEMS.length ? "Tu valija, liviana" : "Tu valija";
  };
  const move = (lis, to) => {
    const all = $$("li", inCase).concat($$("li", onShelf)), a = new Map(all.map((l) => [l, l.getBoundingClientRect()]));
    lis.forEach((l) => to === inCase ? inCase.insertBefore(l, $("#malla").parentElement) : to.append(l));
    packState();
    if (!anim) return;
    all.forEach((l) => {
      const o = a.get(l), n = l.getBoundingClientRect(), dx = o.left - n.left, dy = o.top - n.top;
      if (!dx && !dy) return;
      const main = lis.includes(l), d = main ? lis.indexOf(l) * 0.07 : 0;
      gsap.fromTo(l, { x: dx, y: dy, zIndex: main ? 5 : 1, position: "relative" }, { x: 0, duration: main ? 0.8 : 0.5, delay: d, ease: "power2.inOut", clearProps: main ? "all" : "transform,zIndex,position" });
      gsap.to(l, { keyframes: main ? { y: [dy, Math.min(dy, 0) - 90, 0] } : { y: [dy, 0] }, duration: main ? 0.8 : 0.5, delay: d, ease: "power1.inOut" });
    });
    gsap.fromTo("#case", { scaleY: 0.96, rotation: -1.2 }, { scaleY: 1, rotation: 0, duration: 0.9, ease: "elastic.out(1.2,.4)" });
  };
  $(".pack__grid").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    if (b.id === "malla") {
      sMsg.textContent = "Esta sí traela, que el mar queda cerca.";
      if (anim) gsap.fromTo(b, { x: -9 }, { x: 0, duration: 0.7, ease: "elastic.out(1.6,.25)" });
      return;
    }
    const l = b.parentElement; move([l], l.parentElement === inCase ? onShelf : inCase); b.focus({ preventScroll: true });
  });
  packAll.addEventListener("click", () => { const l = $$("[data-item]", inCase); l.length ? move(l, onShelf) : move($$("[data-item]", onShelf), inCase); });
  packState();

  /* ---------------- PARRILLA ---------------- */
  const grill = $("#grill"), cv = $("canvas", grill), cx = cv.getContext("2d"), fire = $("#fire");
  let lit = false, seen = false, parts = [], raf = 0;
  const burn = () => {
    const w = cv.width, h = cv.height, k = w / 900; // medidas tomadas sobre la foto de 900 px
    cx.clearRect(0, 0, w, h); cx.globalCompositeOperation = "lighter";
    if (lit) for (let i = 0; i < 3; i++) parts.push({ x: (80 + Math.random() * 105) * k, y: (232 + Math.random() * 5) * k, vx: 0, vy: -(0.9 + Math.random() * 1.7) * k, r: (9 + Math.random() * 13) * k, l: 1, s: false });
    if (lit && Math.random() < 0.2) parts.push({ x: (85 + Math.random() * 95) * k, y: 215 * k, vx: (Math.random() - 0.4) * k, vy: -(1.2 + Math.random() * 1.6) * k, r: 1.7 * k, l: 1, s: true });
    parts = parts.filter((p) => (p.l -= p.s ? 0.008 : 0.024) > 0);
    for (const p of parts) {
      p.x += p.vx + Math.sin(p.y / 12 + p.r) * 0.35 * k; p.y += p.vy;
      const r = p.s ? p.r : p.r * p.l;
      if (p.s) { cx.fillStyle = `rgba(255,${150 + 80 * p.l | 0},80,${p.l})`; }
      else { const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(255,${120 + 110 * p.l | 0},${60 * p.l | 0},${0.5 * p.l})`); g.addColorStop(1, "rgba(220,40,0,0)"); cx.fillStyle = g; }
      cx.beginPath(); cx.arc(p.x, p.y, r, 0, 7); cx.fill();
    }
    raf = (lit || parts.length) && seen ? requestAnimationFrame(burn) : 0;
  };
  new ResizeObserver(() => { cv.width = grill.clientWidth; cv.height = grill.clientHeight; }).observe(grill);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && lit && !raf && !reduced) burn(); }).observe(grill);
  fire.addEventListener("click", () => {
    lit = !lit;
    grill.classList.toggle("is-lit", lit); fire.setAttribute("aria-pressed", lit);
    $("span", fire).textContent = lit ? "Apagar" : "Prender el fuego";
    if (lit && !raf && !reduced) burn();
  });

  /* ---------------- HUELLAS ---------------- */
  const pets = $(".pets"), prints = $(".pets__prints");
  let px = null, py = 0, side = 1;
  const stepAt = (x, y, ang) => {
    const p = document.createElement("span"); side *= -1;
    p.className = "print"; p.innerHTML = icon("paw-print");
    p.style.cssText = `left:${x - Math.sin(ang) * 15 * side}px;top:${y + Math.cos(ang) * 15 * side}px;rotate:${ang + Math.PI / 2 - 0.5}rad`;
    p.addEventListener("animationend", () => p.remove()); prints.append(p);
  };
  if (!reduced) {
    pets.addEventListener("pointermove", (e) => {
      const r = pets.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (px === null) { px = x; py = y; return; }
      if (Math.hypot(x - px, y - py) > 46) { stepAt(x, y, Math.atan2(y - py, x - px)); px = x; py = y; }
    });
    pets.addEventListener("pointerleave", () => { px = null; });
    // un perro cruza solo la primera vez
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      const W = pets.clientWidth, H = pets.clientHeight, n = Math.ceil(W / 52), f = (t) => [t * W, H * (0.78 - 0.1 * Math.sin(t * 6))];
      for (let i = 0; i <= n; i++) setTimeout(() => { const [a, b] = f(i / n), [c, d] = f((i + 1) / n); stepAt(a, b, Math.atan2(d - b, c - a)); }, i * 110);
    }, { threshold: 0.6 }).observe(pets);
  }

  /* ---------------- DEL BOSQUE AL MAR ---------------- */
  const pano = $("#pano"), pSvg = $(".pano__svg"), pS = $(".pano__s"), pR = $("#panoR"), pCap = $("#panoCap"), pBar = $(".pano__track > i"), pKnob = $(".pano__track span");
  const WORLD = 3000, rnd = (i) => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
  const tree = (x, y, s, c, t = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 ${t}V-120H5V${t}Z" fill="#5f4836"/><path d="M0-250C40-215 62-170 56-128 50-92 24-82 0-82S-50-92-56-128C-62-170-40-215 0-250Z" fill="${c}"/></g>`;
  const back = Array.from({ length: 26 }, (_, i) => tree(i * 62 + rnd(i) * 30, 318, 0.75 + rnd(i + 9) * 0.35, ["#8fae86", "#9dba92", "#83a47c"][i % 3], 70)).join("");
  const front = Array.from({ length: 17 }, (_, i) => i > 0 && i < 4 ? "" : tree(20 + i * 108 + rnd(i + 40) * 40, 344, 0.95 + rnd(i + 3) * 0.45, ["#4f6f3d", "#64834a", "#3f5f38"][i % 3])).join("");
  const wave = (y, a, c, cls) => { let d = `M${1960 + (y - 330) * 2.2} 440C${2050 + (y - 330)} 425 2120 ${y + 6} 2180 ${y}`; for (let x = 2180; x < 3300; x += 80) d += `q20 ${-a} 40 0t40 0`; return `<path class="${cls}" d="${d}V440Z" fill="${c}"/>`; };
  pSvg.innerHTML = `<circle class="p-sun" cx="0" cy="92" r="42" fill="#ffd27a"/>
    <g class="p-back">${back}</g>
    <g class="p-front"><path d="M0 330H1700C1900 330 1960 352 2150 362L2400 420H0Z" fill="#b9c79a"/><path d="M1640 420C1800 340 1980 338 2160 352 2260 360 2330 380 2420 420Z" fill="#ecdcb6"/>
      <path d="M0 372H1720C1860 372 1920 386 2040 388" stroke="#fff" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" fill="none"/>
      ${wave(330, 9, "#3f9aa8", "p-w")}${wave(350, 11, "#00788c", "p-w")}${wave(374, 10, "#006172", "p-w")}
      ${front}
      <g transform="translate(130 186)"><path d="M0 24 190 0V156H0Z" fill="#8a5233"/><path d="M0 46H190M0 64H190M0 100H190M0 118H190M0 136H190" stroke="#4f2a1a" stroke-opacity=".4" stroke-width="1.5"/><path d="M0 84H78V156H0Z" fill="#a8263a"/><path d="M-14 22 206-6V4L-14 32Z" fill="#3b2016"/><g fill="#ffd27a" stroke="#6b3520" stroke-width="5"><path d="M18 42h44v28H18zM112 36h54v32h-54zM20 104h40v24H20zM132 92h44v34h-44z"/><path d="M98 92h26v64H98z" fill="#6b3520"/></g></g>
      <g transform="translate(1930 352)"><path d="M0 0V-92" stroke="#5a2a1c" stroke-width="5"/><path d="M-62-84A62 46 0 0 1 62-84Z" fill="#a8263a"/><path d="M-22-84A24 46 0 0 1 22-84Z" fill="#fff"/></g></g>`;
  const pBack = $(".p-back", pSvg), pFront = $(".p-front", pSvg), pSun = $(".p-sun", pSvg), st = { v: 0 };
  let vw = 1000, inSea = false;
  const drawPano = () => {
    const t = st.v, W = pano.clientWidth, H = pano.clientHeight, off = t * (WORLD - vw);
    pFront.setAttribute("transform", `translate(${-off} 0)`); pBack.setAttribute("transform", `translate(${-off * 0.75} 0)`); pSun.setAttribute("cx", vw * (0.84 - t * 0.12));
    const sw = pS.clientWidth, narrow = W < 760, x0 = narrow ? W * 0.5 : (340 / vw) * W, x1 = W * (narrow ? 0.42 : 0.6);
    const worldX = off + ((x0 + (x1 - x0) * t + sw / 2) / W) * vw, sea = worldX > 2230;
    const hop = sea ? 0 : Math.abs(Math.sin(t * 34)) * 26, dip = sea ? H * 0.02 + Math.sin(t * 60) * 5 : 0;
    pS.style.transform = `translate(${x0 + (x1 - x0) * t}px, ${dip - hop}px) rotate(${sea ? Math.sin(t * 50) * 5 : -hop * 0.35}deg)`;
    pS.style.color = sea ? "#fff" : "";
    pBar.style.transform = `scaleX(${t})`; pKnob.style.left = `${t * 100}%`;
    const cap = sea ? "Playas del sur" : t > 0.45 ? "Unas pocas cuadras" : "Bosque Peralta Ramos";
    if (pCap.textContent !== cap) { pCap.textContent = cap; pR.setAttribute("aria-valuetext", cap); if (anim) gsap.fromTo(pCap, { scale: 0.85 }, { scale: 1, duration: 0.6, ease: "back.out(3)" }); }
    if (sea && !inSea) { const r = pS.getBoundingClientRect(); bubbles(r.left + r.width * 0.6, r.top + r.height * 0.7, 20); }
    inSea = sea;
  };
  new ResizeObserver(() => { vw = (pano.clientWidth / pano.clientHeight) * 420; pSvg.setAttribute("viewBox", `0 0 ${vw} 420`); drawPano(); }).observe(pano);
  pR.addEventListener("input", () => {
    pano.classList.add("is-used");
    if (anim) gsap.to(st, { v: pR.value / 1000, duration: 0.5, ease: "power2.out", overwrite: true, onUpdate: drawPano }); else { st.v = pR.value / 1000; drawPano(); }
  });
  pR.addEventListener("keydown", (e) => { const d = { ArrowRight: 50, ArrowUp: 50, ArrowLeft: -50, ArrowDown: -50 }[e.key]; if (d) { e.preventDefault(); pR.value = +pR.value + d; pR.dispatchEvent(new Event("input")); } });
  if (anim) $$(".p-w", pSvg).forEach((p, i) => gsap.to(p, { x: i % 2 ? 60 : -60, duration: 3.4 + i, ease: "sine.inOut", yoyo: true, repeat: -1 }));

  /* ---------------- CONSULTAS ---------------- */
  const fIn = $("#fIn"), fOut = $("#fOut"), fPet = $("#fPet"), fName = $("#fName"), err = $("#err"), bubble = $("#bubble"), ppl = $("#ppl");
  let people = 2;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (v) => parse(v).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
  const nights = () => (fIn.value && fOut.value ? Math.round((parse(fOut.value) - parse(fIn.value)) / 864e5) : null);
  fIn.min = iso(new Date());
  ppl.innerHTML = Array.from({ length: MAX }, (_, i) => `<button type="button" class="ppl" aria-label="${i + 1} ${i ? "personas" : "persona"}">${sirena}</button>`).join("");
  const message = () => {
    const n = nights(), name = fName.value.trim();
    return [
      `¡Hola!${name ? ` Soy ${name}.` : ""} Quería consultar por una cabaña en Las Sirenas.`,
      fIn.value ? `Llegada: ${fmt(fIn.value)}` : "Llegada: …",
      fOut.value ? `Salida: ${fmt(fOut.value)}${n > 0 ? ` (${n} ${n === 1 ? "noche" : "noches"})` : ""}` : "Salida: …",
      `Somos ${people}${fPet.checked ? " y vamos con mascota" : ""}.`,
      "¿Tienen lugar?"
    ].join("\n");
  };
  const refresh = (bounce = true) => {
    $$(".ppl").forEach((b, i) => { b.classList.toggle("is-on", i < people); b.setAttribute("aria-pressed", i + 1 === people); });
    $("#pplOut").textContent = `${people} ${people === 1 ? "persona" : "personas"}`;
    bubble.textContent = message();
    if (bounce && anim) gsap.fromTo(bubble, { scale: 0.96 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2,.5)", overwrite: true });
  };
  ppl.addEventListener("click", (e) => {
    const b = e.target.closest(".ppl"); if (!b) return;
    people = $$(".ppl").indexOf(b) + 1; refresh();
    if (anim) gsap.fromTo($$(".ppl svg").slice(0, people), { y: 8, rotation: 8 }, { y: 0, rotation: 0, duration: 0.8, ease: "elastic.out(1,.45)", stagger: 0.05 });
  });
  const check = () => {
    const n = nights(), bad = n !== null && n < 1;
    err.textContent = bad ? "La salida tiene que ser después de la llegada." : "";
    fOut.parentElement.classList.toggle("is-bad", bad);
    return !bad;
  };
  fIn.addEventListener("change", () => { fIn.parentElement.classList.remove("is-bad"); if (fIn.value) { const m = parse(fIn.value); m.setDate(m.getDate() + 1); fOut.min = iso(m); } check(); refresh(); });
  fOut.addEventListener("change", () => { check(); refresh(); });
  fPet.addEventListener("change", () => refresh());
  fName.addEventListener("input", () => refresh(false));
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!check()) return fOut.focus();
    const miss = [fIn, fOut].filter((f) => !f.value);
    [fIn, fOut].forEach((f) => f.parentElement.classList.remove("is-bad"));
    if (miss.length) {
      void e.target.offsetWidth; miss.forEach((f) => f.parentElement.classList.add("is-bad"));
      err.textContent = miss.length === 2 ? "Elegí la fecha de llegada y la de salida." : miss[0] === fIn ? "Falta la fecha de llegada." : "Falta la fecha de salida.";
      return miss[0].focus();
    }
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  });
  refresh(false);

  onScroll();
  addEventListener("load", () => { if (anim) ScrollTrigger.refresh(); });
})();
