/* =========================================================
   KIMBA BOSQUE · interacciones
   Los datos editables están arriba: WhatsApp, temporada alta y cabañas.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const anim = hasGsap && !reduced;
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONS || {})[n] || ""}</svg>`;
  const paintIcons = (root = document) => $$("[data-icon]", root).forEach((el) => { el.outerHTML = icon(el.dataset.icon); });

  /* ---------------- DATOS ---------------- */
  const WA = "5492255509383"; // 2255 50 9383
  // Temporada alta (mes-día). Ajustar con el complejo.
  const ALTA = { from: "12-15", to: "03-15", minNights: 7, checkinDays: [6, 0] }; // sábado y domingo
  const IMG = "assets/img/cab/";
  const CABINS = [
    { id: "fungi", name: "Fungi", cap: 6, rooms: 2, floor: "Planta baja", baths: 1,
      lead: "Una casa en planta baja súper cómoda. Sus dos habitaciones se conectan por un baño con techo transparente desde donde vas a ver las copas de los árboles.",
      high: ["Baño con techo transparente para mirar el bosque", "Habitación matrimonial", "Habitación en suite con dos camas literas", "Mesa del comedor hecha a mano con madera local", "Cochera con parrilla cubierta"],
      imgs: ["fungi-1", "fungi-2", "fungi-3", "fungi-4", "fungi-5", "fungi-6", "fungi-7"],
      alts: ["Exterior de ladrillo con ventana en rombo, entre la vegetación", "Living redondo con techo de madera, salamandra y ventanas en rombo", "Cocina y comedor con la mesa hecha a mano con madera local", "Habitación matrimonial con ventanas en rombo sobre la cama", "Habitación con cama litera de madera", "Cama litera junto a la pared de ladrillo", "Galería cubierta con parrilla, mesa y hamaca paraguaya"] },
    { id: "bosque", name: "Bosque", cap: 5, rooms: 2, floor: "Planta baja", baths: 1,
      lead: "Una casa única, llena de plantas, con una energía acogedora especial. Todo en planta baja.",
      high: ["Ambientes llenos de plantas", "Habitación matrimonial", "Habitación con cama litera", "Las dos habitaciones conectadas por el baño"],
      imgs: ["bosque-1", "bosque-2", "bosque-3", "bosque-4", "bosque-5", "bosque-6", "bosque-7"],
      alts: ["Galería de entrada con mesa, rodeada de árboles y plantas", "Living con hogar de leña, ventanales al bosque y plantas", "Comedor con mesa de madera junto a la cocina y los ventanales", "Sillón cama en el living, con la cocina de fondo", "Habitación matrimonial con lámparas cálidas y ventanal con plantas", "Habitación luminosa con ventanales al bosque", "Habitación con cama litera de madera"] },
    { id: "marea", name: "Marea", cap: 6, rooms: 3, floor: "2 plantas", baths: 2,
      lead: "La más amplia en habitaciones: tres dormitorios y dos baños, con una matrimonial que tiene una vista privilegiada del bosque.",
      high: ["Matrimonial con vista al bosque", "Dos habitaciones con dos camas individuales cada una", "Dos baños", "Ideal para familias o grupos de amigos"],
      imgs: ["marea-1", "marea-2", "marea-3", "marea-4", "marea-5", "marea-6", "marea-7", "marea-8"],
      alts: ["Casa de ladrillo de dos plantas con balcón de madera", "La casa vista desde la pileta, entre pinos", "Cocina y comedor con mesa y bancos de madera maciza", "Cocina con muebles de madera tallada", "Escalera de madera a la planta alta, junto al comedor", "Habitación matrimonial con techo de madera a dos aguas", "Habitación con dos camas individuales y ventana al bosque", "Balcón con bancos de madera y vista al bosque"] },
    { id: "calma", name: "Calma", cap: 6, rooms: 2, floor: "2 plantas", baths: 1,
      lead: "Casas amplias de dos plantas: living comedor, baño y cocina abajo; dos habitaciones arriba con terraza.",
      high: ["Dos habitaciones en planta alta", "Terraza", "Living comedor amplio", "Cochera y parrilla cubierta"],
      imgs: ["calma-1", "calma-2", "calma-3", "calma-4", "calma-5", "calma-6", "calma-7", "calma-8", "calma-9"],
      alts: ["Casa de ladrillo de dos plantas con balcón y galería, entre pinos", "La casa asomada entre la vegetación del bosque", "Rincón comedor con ventanales al bosque", "Bacha de cocina con ventanales en esquina hacia los árboles", "Habitación matrimonial de madera con salida a la terraza", "Habitación con cama litera, cama individual y salida a la terraza", "Terraza entre las copas de los árboles", "Baño con ventanas al bosque", "Parrilla cubierta con mesa, frente al bosque"] }
  ];
  const src = (n, small) => `${IMG}${n}${small ? "-800" : ""}.webp`;

  /* ---------------- TEXTO + ICONOS ---------------- */
  paintIcons();
  $$(".pill__roll").forEach((el) => { const t = el.textContent.trim(); el.innerHTML = `<span class="r"><span>${t}</span><span aria-hidden="true">${t}</span></span>`; });
  $$("[data-split-words]").forEach((el) => { el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w-wrap"><span class="w">${w}</span></span>`).join(" "); });
  $$("[data-scrub-words]").forEach((el) => { el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="sw">${w}</span>`).join(" "); });
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- LENIS + GSAP ---------------- */
  let lenis = null;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  if (!reduced && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    if (hasGsap) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollTo = (target, offset = -70) => {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: reduced ? "auto" : "smooth" });
  };
  const lock = (on) => { document.body.classList.toggle("is-locked", on); if (lenis) on ? lenis.stop() : lenis.start(); };

  /* ---------------- PUERTAS + HERO ---------------- */
  const doors = $(".doors");
  if (anim) {
    document.documentElement.classList.add("js-anim");
    lock(true);
    gsap.set(doors, { perspective: 1400 });
    const tl = gsap.timeline({ delay: 0.25, onComplete: () => { doors.classList.add("is-done"); document.body.classList.remove("is-loading"); } });
    tl.from(".doors__mark", { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" })
      .to(".doors__mark", { opacity: 0, scale: 0.94, duration: 0.5, ease: "power2.in" }, "+=0.5")
      .to(".doors__leaf--l", { rotateY: 88, duration: 1.5, ease: "power3.inOut" }, "<0.1")
      .to(".doors__leaf--r", { rotateY: -88, duration: 1.5, ease: "power3.inOut" }, "<")
      .to(".doors__leaf", { opacity: 0, duration: 0.5 }, "-=0.45")
      .fromTo(".hero__media img", { scale: 1.25 }, { scale: 1, duration: 2.4, ease: "power3.out" }, "<-1.1")
      .add(() => lock(false), "<0.4")
      .to(".hero__title .line > span", { y: 0, duration: 1.3, ease: "power4.out", stagger: 0.12 }, "<0.2")
      .to([".hero__kicker", ".hero__foot"], { opacity: 1, duration: 1, ease: "power2.out", stagger: 0.15 }, "<0.4")
      .to(".hero__facts li", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "<0.3")
      .from(".header", { y: -30, opacity: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity" }, "<");
  } else {
    doors.classList.add("is-done");
    document.body.classList.remove("is-loading");
  }

  // hojas que caen en el hero
  if (!reduced) {
    const box = $(".leaves");
    for (let i = 0; i < 9; i++) {
      const l = document.createElement("i");
      l.className = "leaf";
      const s = 0.6 + Math.random() * 0.8;
      l.style.cssText = `left:${Math.random() * 100}%;animation-duration:${11 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;scale:${s};opacity:${0.35 + Math.random() * 0.4}`;
      box.appendChild(l);
    }
  }

  /* ---------------- CURSOR + MAGNÉTICOS ---------------- */
  const cursor = $(".cursor"), label = $(".cursor__label");
  if (fine && anim) {
    document.body.classList.add("has-cursor");
    const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
    addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); });
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor], a, button, select, label, input");
      cursor.classList.remove("is-hover", "is-view");
      if (!t) return;
      if (t.dataset.cursor === "view") { cursor.classList.add("is-view"); label.textContent = t.dataset.label || "Ver"; }
      else cursor.classList.add("is-hover");
    });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
    document.addEventListener("pointerenter", () => cursor.classList.remove("is-hidden"));
    $$(".magnetic").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, .4)" }), y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, .4)" });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.25); y((e.clientY - r.top - r.height / 2) * 0.35); });
      el.addEventListener("pointerleave", () => { x(0); y(0); });
    });
    // tarjetas de novedades con inclinación 3D
    $$("[data-tilt]").forEach((el) => {
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(-((e.clientY - r.top) / r.height - 0.5) * 10); });
      el.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
  }

  /* ---------------- HEADER + MENÚ ---------------- */
  const header = $(".header"), menu = $("#menu"), menuBtn = $(".menu-btn"), wa = $(".wa-float");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    $$("li a", menu).forEach((a, i) => { a.style.transitionDelay = open ? `${0.12 + i * 0.05}s` : "0s"; });
    lock(open);
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
  let lastY = 0;
  const bar = $(".progress i");
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("is-solid", y > innerHeight * 0.75);
    header.classList.toggle("is-hidden", y > lastY && y > innerHeight && !menu.classList.contains("is-open"));
    wa.classList.toggle("is-on", y > innerHeight * 0.6);
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2 || !$(id)) return;
    e.preventDefault();
    if (menu.classList.contains("is-open")) setMenu(false);
    scrollTo(id, id === "#inicio" ? 0 : -40);
  });
  // link activo en el menú
  const links = $$(".nav__link");
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["nosotros", "cabanas", "servicios", "novedades", "contacto"].forEach((id) => io.observe($("#" + id)));

  /* ---------------- ANIMACIONES DE SCROLL ---------------- */
  if (anim) {
    gsap.to(".hero__media img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__inner", { y: -60, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });

    $$("[data-split-words]").forEach((el) => gsap.from($$(".w", el), { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 88%" } }));

    $$("[data-scrub-words]").forEach((el) => gsap.to($$(".sw", el), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } }));

    $$("[data-parallax]").forEach((el) => gsap.fromTo($("img", el), { yPercent: -+el.dataset.parallax }, { yPercent: +el.dataset.parallax, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));
    $$(".about__img").forEach((el) => gsap.from(el, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } }));

    const stag = (sel, trigger, vars = {}) => gsap.from(sel, { y: 50, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1, ...vars, scrollTrigger: { trigger, start: "top 85%" } });
    stag(".pillar", ".pillars");
    stag(".gear__item", ".gear__list");
    stag(".ncard", ".news__grid", { y: 80 });
    stag(".rules li", ".rules", { x: -30, y: 0 });
    stag(".book__form", ".book__form", { y: 60 });
    stag(".footer__cols > div", ".footer__cols", { y: 30 });
    gsap.from(".footer__big .logo-mask", { yPercent: 60, opacity: 0, duration: 1.6, ease: "power4.out", scrollTrigger: { trigger: ".footer__big", start: "top 95%" } });

    // pileta: la foto se abre y se dibujan las medidas
    gsap.from(".pool__img", { clipPath: "inset(12% 12% 12% 12% round 22px)", duration: 1.6, ease: "power4.out", scrollTrigger: { trigger: ".pool__visual", start: "top 80%" } });
    $$(".pool__measure path").forEach((p) => { const L = 600; gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", delay: 0.5, scrollTrigger: { trigger: ".pool__visual", start: "top 75%" } }); });
    gsap.from(".pool__tag", { scale: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.15, delay: 1.4, scrollTrigger: { trigger: ".pool__visual", start: "top 75%" } });
  }

  /* ---------------- CONTADORES ---------------- */
  const counters = $$("[data-count]");
  const runCount = (el) => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0);
    if (!anim) { el.textContent = to; return; }
    const o = { v: from };
    gsap.to(o, { v: to, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = Math.round(o.v); } });
  };
  const cio = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } }), { threshold: 0.6 });
  counters.forEach((c) => cio.observe(c));

  /* ---------------- CABAÑAS ---------------- */
  const list = $("#cabinList"), imgsBox = $("#cabinImgs"), dots = $("#cabinDots"), fit = $("#cabinFit");
  let guests = 4, current = CABINS[0], slide = 0, autoT;
  const facts = (c) => [
    `<li>${icon("users")}Hasta ${c.cap} personas</li>`,
    `<li>${icon("bed-double")}${c.rooms} habitaciones</li>`,
    `<li>${icon("layers")}${c.floor}</li>`,
    `<li>${icon("bath")}${c.baths} ${c.baths > 1 ? "baños" : "baño"}</li>`
  ].join("");
  list.innerHTML = CABINS.map((c, i) => `<li><button type="button" class="ctab" role="tab" id="tab-${c.id}" aria-controls="cabinPanel" aria-selected="${i === 0}" data-id="${c.id}">
      <span class="ctab__n">${String(i + 1).padStart(2, "0")}</span>
      <span class="ctab__name">${c.name}</span>
      <span class="ctab__meta"><b>${c.cap} personas</b>${c.rooms} hab · ${c.floor.toLowerCase()}</span></button></li>`).join("");

  const showSlide = (n) => {
    slide = (n + current.imgs.length) % current.imgs.length;
    $$("img", imgsBox).forEach((im, i) => im.classList.toggle("is-on", i === slide));
    $$("button", dots).forEach((d, i) => d.setAttribute("aria-current", i === slide));
  };
  const auto = () => { clearInterval(autoT); if (!reduced) autoT = setInterval(() => showSlide(slide + 1), 4200); };
  const updateFit = () => {
    const ok = guests <= current.cap;
    fit.classList.toggle("is-no", !ok);
    fit.innerHTML = guests > 6 ? `${icon("info")}Para más de 6, consultanos por dos cabañas` : ok ? `${icon("check")}Ideal para ${guests} ${guests === 1 ? "persona" : "personas"}` : `${icon("info")}Entran hasta ${current.cap}`;
    $$(".ctab").forEach((t) => t.classList.toggle("is-small", guests > CABINS.find((c) => c.id === t.dataset.id).cap));
  };
  const selectCabin = (id, animate = true) => {
    current = CABINS.find((c) => c.id === id);
    $$(".ctab").forEach((t) => t.setAttribute("aria-selected", t.dataset.id === id));
    $("#cabinPanel").setAttribute("aria-labelledby", "tab-" + id);
    imgsBox.innerHTML = current.imgs.map((n, i) => `<img src="${src(n)}" srcset="${src(n, 1)} 800w, ${src(n)} 1600w" sizes="(max-width: 1100px) 100vw, 60vw" alt="${(current.alts || [])[i] || `${current.name}, foto ${i + 1}`}" ${i ? 'loading="lazy"' : ""} />`).join("");
    dots.innerHTML = current.imgs.map((_, i) => `<button type="button" aria-label="Ver foto ${i + 1}"></button>`).join("");
    $("#cabinKicker").textContent = `Cabaña ${String(CABINS.indexOf(current) + 1).padStart(2, "0")} · ${current.floor}`;
    $("#cabinName").textContent = current.name;
    $("#cabinLead").textContent = current.lead;
    $("#cabinFacts").innerHTML = facts(current);
    requestAnimationFrame(() => showSlide(0));
    updateFit(); auto();
    if (animate && anim) {
      gsap.fromTo("#cabinName", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power4.out" });
      gsap.fromTo(["#cabinLead", "#cabinFacts li"], { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.04, delay: 0.08 });
    }
  };
  list.addEventListener("click", (e) => { const b = e.target.closest(".ctab"); if (b) selectCabin(b.dataset.id); });
  list.addEventListener("keydown", (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const i = CABINS.indexOf(current) + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1);
    const c = CABINS[(i + CABINS.length) % CABINS.length];
    selectCabin(c.id); $("#tab-" + c.id).focus();
  });
  dots.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { showSlide($$("button", dots).indexOf(b)); auto(); } });
  const stage = $(".cabin__stage");
  stage.dataset.cursor = "view"; stage.dataset.label = "Ver fotos";
  stage.addEventListener("click", (e) => { if (!e.target.closest("button")) openDrawer(current.id); });
  $$(".guests__btn").forEach((b) => b.addEventListener("click", () => {
    guests = Math.min(12, Math.max(1, guests + +b.dataset.step));
    $("#guestsN").textContent = guests;
    if (anim) gsap.fromTo("#guestsN", { scale: 1.4 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
    if (guests > current.cap && guests <= 6) { const better = CABINS.find((c) => c.cap >= guests); if (better) selectCabin(better.id); }
    else updateFit();
    $("#bAdults").textContent = Math.min(guests, 12);
  }));
  $("#cabinMore").addEventListener("click", () => openDrawer(current.id));
  $("#cabinBook").addEventListener("click", () => goBook(current.id));
  selectCabin("fungi", false);
  CABINS.forEach((c) => c.imgs.forEach((n) => { const i = new Image(); i.src = src(n, 1); }));

  /* ---------------- FICHA (drawer + galería) ---------------- */
  const drawer = $("#drawer"), panel = $(".drawer__panel"), track = $("#dTrack");
  let dCabin = null, dSlide = 0, lastFocus = null;
  const goSlide = (n) => {
    dSlide = (n + dCabin.imgs.length) % dCabin.imgs.length;
    track.style.transform = `translateX(${-dSlide * 100}%)`;
    $("#dCount").textContent = `${dSlide + 1} / ${dCabin.imgs.length}`;
  };
  function openDrawer(id) {
    dCabin = CABINS.find((c) => c.id === id);
    lastFocus = document.activeElement;
    track.innerHTML = dCabin.imgs.map((n, i) => `<img src="${src(n)}" alt="${(dCabin.alts || [])[i] || `${dCabin.name}, foto ${i + 1}`}" />`).join("");
    $("#dKicker").textContent = `Cabaña · ${dCabin.floor}`;
    $("#dTitle").textContent = dCabin.name;
    $("#dLead").textContent = dCabin.lead;
    $("#dFacts").innerHTML = facts(dCabin);
    $("#dHigh").innerHTML = dCabin.high.map((h) => `<li>${icon("leaf")}<span>${h}</span></li>`).join("");
    goSlide(0);
    panel.scrollTop = 0;
    drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false");
    lock(true);
    setTimeout(() => panel.focus(), 50);
    if (anim) gsap.fromTo($$(".drawer__body > *", panel), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.035, delay: 0.25 });
  }
  const closeDrawer = () => {
    drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true");
    lock(false);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeDrawer(); });
  $(".gallery__prev").addEventListener("click", () => goSlide(dSlide - 1));
  $(".gallery__next").addEventListener("click", () => goSlide(dSlide + 1));
  addEventListener("keydown", (e) => {
    if (!drawer.classList.contains("is-open")) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "ArrowRight") goSlide(dSlide + 1);
    if (e.key === "ArrowLeft") goSlide(dSlide - 1);
    if (e.key === "Tab") { // foco dentro del panel
      const f = $$("button, a, [tabindex]", panel).filter((x) => x.offsetParent !== null);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  let sx = null;
  $("#dGallery").addEventListener("pointerdown", (e) => { sx = e.clientX; });
  $("#dGallery").addEventListener("pointerup", (e) => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 40) goSlide(dSlide + (d < 0 ? 1 : -1)); sx = null; });
  $("#dBook").addEventListener("click", () => { closeDrawer(); goBook(dCabin.id); });

  /* ---------------- UBICACIÓN: árboles + recorrido ---------------- */
  const trees = $(".walk__trees");
  const pts = [[30, 70], [60, 120], [20, 170], [180, 60], [250, 90], [300, 50], [420, 70], [470, 120], [400, 150], [140, 230], [60, 230], [260, 130], [470, 200], [200, 250], [350, 120], [500, 60]];
  trees.innerHTML = pts.map(([x, y]) => { const s = 0.8 + ((x * 7 + y) % 5) / 10; return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -34 L14 -4 H6 L18 18 H-18 L-6 -4 H-14Z" />`; }).join("");
  const route = $(".walk__route"), blocks = $$(".walk__blocks li");
  if (anim) {
    const len = route.getTotalLength();
    gsap.set(route, { strokeDasharray: `${len}`, strokeDashoffset: len });
    gsap.to(route, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".walk__map", start: "top 75%", end: "bottom 45%", scrub: 0.6,
      onUpdate: (st) => blocks.forEach((b, i) => b.classList.toggle("is-on", st.progress >= (i + 1) / blocks.length - 0.01)),
      onLeave: () => gsap.set(route, { strokeDasharray: "2 10", strokeDashoffset: 0 }),
      onEnterBack: () => gsap.set(route, { strokeDasharray: `${len}` }) } });
    gsap.from(".walk__trees path", { scale: 0, transformOrigin: "50% 100%", duration: 0.8, ease: "back.out(2)", stagger: 0.04, scrollTrigger: { trigger: ".walk__map", start: "top 80%" } });
  } else blocks.forEach((b) => b.classList.add("is-on"));

  /* ---------------- TESTIMONIOS ---------------- */
  const quotes = $$(".quote");
  let q = 0, qT;
  const showQ = (n) => {
    q = (n + quotes.length) % quotes.length;
    quotes.forEach((el, i) => el.classList.toggle("is-on", i === q));
    $("#qCount").textContent = `${String(q + 1).padStart(2, "0")} / ${String(quotes.length).padStart(2, "0")}`;
  };
  const qAuto = () => { clearInterval(qT); if (!reduced) qT = setInterval(() => showQ(q + 1), 8000); };
  $$("[data-q]").forEach((b) => b.addEventListener("click", () => { showQ(q + +b.dataset.q); qAuto(); }));
  qAuto();

  /* ---------------- RESERVAS ---------------- */
  const bCabin = $("#bCabin"), bIn = $("#bIn"), bOut = $("#bOut"), nights = $("#bNights"), msg = $("#bMsg");
  bCabin.insertAdjacentHTML("beforeend", CABINS.map((c) => `<option value="${c.id}">${c.name} · hasta ${c.cap} personas</option>`).join(""));
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  bIn.min = iso(new Date());
  const inAlta = (d) => { const md = iso(d).slice(5); return ALTA.from > ALTA.to ? md >= ALTA.from || md <= ALTA.to : md >= ALTA.from && md <= ALTA.to; };
  const fmt = (d) => d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
  const checkDates = () => {
    nights.className = "nights";
    if (bIn.value) { const min = parse(bIn.value); min.setDate(min.getDate() + 1); bOut.min = iso(min); }
    if (!bIn.value || !bOut.value) { nights.textContent = "Elegí las fechas para ver cuántas noches son."; return null; }
    const a = parse(bIn.value), b = parse(bOut.value), n = Math.round((b - a) / 864e5);
    if (n < 1) { nights.classList.add("is-warn"); nights.textContent = "La salida tiene que ser después de la llegada."; return null; }
    const tips = [];
    if (inAlta(a)) {
      if (n < ALTA.minNights) tips.push(`en temporada alta la estadía mínima es de ${ALTA.minNights} noches`);
      if (!ALTA.checkinDays.includes(a.getDay())) tips.push("los ingresos son sábados o domingos");
    }
    nights.classList.add(tips.length ? "is-warn" : "is-ok");
    nights.textContent = `${n} ${n === 1 ? "noche" : "noches"}${tips.length ? ` · Ojo: ${tips.join(" y ")}. Igual podés consultarnos.` : " · ¡Perfecto!"}`;
    return { a, b, n };
  };
  [bIn, bOut].forEach((el) => el.addEventListener("change", () => { el.closest(".field").classList.remove("is-error"); checkDates(); }));
  $$(".stepper button").forEach((b) => b.addEventListener("click", () => {
    const out = $("#" + b.dataset.s), min = b.dataset.s === "bAdults" ? 1 : 0;
    out.textContent = Math.min(12, Math.max(min, +out.textContent + +b.dataset.d));
    if (anim) gsap.fromTo(out, { y: +b.dataset.d * -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
  }));
  function goBook(id) {
    bCabin.value = id;
    scrollTo("#reservas", -20);
    if (anim) gsap.fromTo(bCabin, { boxShadow: "0 0 0 0 rgba(193,122,92,.6)" }, { boxShadow: "0 0 0 12px rgba(193,122,92,0)", duration: 1.2, delay: 1 });
  }
  $("#book").addEventListener("submit", (e) => {
    e.preventDefault();
    msg.className = "msg"; msg.textContent = "";
    const d = checkDates();
    if (!d) {
      [bIn, bOut].forEach((el) => { if (!el.value) el.closest(".field").classList.add("is-error"); });
      msg.textContent = "Elegí la fecha de llegada y de salida.";
      return;
    }
    const cab = CABINS.find((c) => c.id === bCabin.value);
    const ad = +$("#bAdults").textContent, kids = +$("#bKids").textContent;
    const name = $("#bName").value.trim();
    const text = [
      `¡Hola Kimba Bosque!${name ? ` Soy ${name}.` : ""} Quería consultar disponibilidad:`,
      `• Cabaña: ${cab ? cab.name : "cualquiera disponible"}`,
      `• Llegada: ${fmt(d.a)}`,
      `• Salida: ${fmt(d.b)} (${d.n} ${d.n === 1 ? "noche" : "noches"})`,
      `• Huéspedes: ${ad} ${ad === 1 ? "adulto" : "adultos"}${kids ? ` y ${kids} ${kids === 1 ? "menor" : "menores"}` : ""}`,
      $("#bPet").checked ? "• Viajamos con mascota 🐾" : "",
      "¡Gracias!"
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    msg.classList.add("is-ok");
    msg.textContent = "¡Listo! Se abrió WhatsApp con tu consulta armada.";
  });

  addEventListener("load", () => { if (hasGsap) ScrollTrigger.refresh(); });
})();
