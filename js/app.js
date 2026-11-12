/* =========================================================
   chipaadicto · app.js
   Llena la página con los datos de config.js y maneja
   nav, galería, visor de fotos, botón flotante, modo muestra
   y la animación de los chipás.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plata = (n) => "$" + Math.round(Number(n)).toLocaleString("es-AR");
  const pad = (n) => String(n).padStart(2, "0");
  // "*Chipá* casero" → <mark>Chipá</mark> casero
  const conClave = (s) => esc(s).replace(/\*([^*]+)\*/g, "<mark>$1</mark>");

  // Modo muestra: ?muestra en la URL o config.modoMuestra = true
  const muestra = C.modoMuestra === true || new URLSearchParams(location.search).has("muestra");
  const waLink = (texto) => "https://wa.me/" + C.negocio.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------------------------------------------- textos desde config */
  const T = C.textos || {};
  $$("[data-titulo]").forEach((el) => { const t = T[el.dataset.titulo]; if (t) el.innerHTML = conClave(t); });
  $$("[data-texto]").forEach((el) => { const t = T[el.dataset.texto]; if (t) el.textContent = t; });
  // Badge del hero: si tiene " · ", en el celu cada parte va en su renglón (sin el punto)
  $$(".chip-frio [data-texto]").forEach((el) => {
    const partes = el.textContent.split(" · ");
    if (partes.length === 2) el.innerHTML = `<span>${esc(partes[0])}</span><span class="chip-frio__punto"> · </span><span>${esc(partes[1])}</span>`;
  });
  $$("[data-lema]").forEach((el) => { el.textContent = C.negocio.lema; });
  $$("[data-ig]").forEach((a) => { a.href = C.negocio.instagram.url; });
  $$("[data-ig-usuario]").forEach((el) => { el.textContent = C.negocio.instagram.usuario; });
  $$("[data-tel]").forEach((el) => { el.textContent = C.negocio.telefonoVisible; });
  $$("[data-wa]").forEach((a) => { a.href = waLink((C.mensajes || {})[a.dataset.wa]); });
  $$("[data-credito]").forEach((a) => { a.href = C.creditoUrl; });
  $$("[data-anticipacion]").forEach((el) => { el.textContent = C.pedidos.anticipacionHoras; });

  const productos = C.productos || [];
  const todosLosPrecios = productos.flatMap((p) => Object.values(p.precios));
  const desde = Math.min.apply(null, todosLosPrecios);
  $$("[data-desde]").forEach((el) => { el.textContent = plata(desde); });

  /* ---------------------------------------------- los dos productos */
  // Dibujos planos con el mismo chipá del hero (#bola)
  // Un chipá de verdad (foto recortada); r lo gira un poquito para que no sean todos iguales
  const usar = (x, y, s, r) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${((r % 20) + 20) % 20 - 10})"><image filter="url(#sombra-chipa)" href="img/chipa-foto.webp" x="-82" y="-90" width="164" height="156"/></g>`;
  // Un palito: largo y fino, dorado, con puntitos tostados y borde marrón
  const palito = (x, y, r, i) => {
    const pts = [-92, -60, -30, 4, 36, 70, 96].map((px, k) => `<ellipse cx="${px + (k * 7 + i * 5) % 9 - 4}" cy="${(k + i) % 3 - 1.5}" rx="${4 + (k + i) % 3}" ry="2.6" fill="#F28C1B"/>`).join("");
    return `<g transform="translate(${x} ${y}) rotate(${r})">
      <rect x="-120" y="-12" width="240" height="24" rx="12" fill="#F28C1B"/>
      <rect x="-118" y="-12" width="234" height="19" rx="9.5" fill="#F4B42C"/>
      ${pts}
      <path d="M-100 -6h70" stroke="#FFF6E6" stroke-width="4" stroke-linecap="round" opacity=".75"/>
      <rect x="-120" y="-12" width="240" height="24" rx="12" fill="none" stroke="#632410" stroke-width="3.5"/>
    </g>`;
  };
  const DIBUJOS = {
    chipa: `<svg viewBox="0 0 320 210" aria-hidden="true">
        <ellipse cx="160" cy="196" rx="120" ry="9" fill="#632410" opacity=".16"/>
        ${usar(102, 150, .74, 30)}${usar(218, 150, .74, -100)}${usar(160, 90, .74, 160)}
      </svg>`,
    // Chipalitos: palitos tipo grisín, apilados
    chipalitos: `<svg viewBox="0 0 320 210" aria-hidden="true">
        <ellipse cx="160" cy="196" rx="124" ry="9" fill="#632410" opacity=".16"/>
        ${[[160, 176, -4], [156, 150, 6], [164, 124, -8], [158, 98, 3], [162, 72, -12]].map(([x, y, r], i) => palito(x, y, r, i)).join("")}
      </svg>`
  };
  const tamanos = C.tamanos || {};
  $("#productos-lista").innerHTML = productos.map((p, i) => `
    <article class="producto">
      <div class="producto__dibujo">${p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">` : (DIBUJOS[p.id] || DIBUJOS.chipa)}</div>
      <div class="producto__cuerpo">
        <h3 class="producto__nombre">${esc(p.nombre)}</h3>
        ${p.descripcion ? `<p class="producto__desc">${esc(p.descripcion)}</p>` : ""}
        <dl class="precios"${i === 0 ? ' id="precios"' : ""}>
          ${Object.keys(p.precios).map((k) => `
            <div class="precios__fila">
              <dt>${esc(tamanos[k] || k)}</dt><span class="punteado" aria-hidden="true"></span><dd>${plata(p.precios[k])}</dd>
              <div class="cant" role="group" aria-label="Cantidad de ${esc(tamanos[k] || k)} de ${esc(p.nombre)}" data-prod="${esc(p.id)}" data-tam="${esc(k)}">
                <button type="button" data-cant="-1" aria-label="Uno menos" disabled><svg aria-hidden="true"><use href="#i-menos"/></svg></button>
                <output>0</output>
                <button type="button" data-cant="1" aria-label="Uno más"><svg aria-hidden="true"><use href="#i-mas"/></svg></button>
              </div>
            </div>`).join("")}
        </dl>
      </div>
    </article>`).join("");

  /* ---------------------------------------------- datos para Google, con los precios de config */
  (function () {
    const tag = $("#datos-estructurados");
    try {
      const d = JSON.parse(tag.textContent);
      d.telephone = "+" + C.negocio.whatsapp;
      d.priceRange = plata(desde) + " - " + plata(Math.max.apply(null, todosLosPrecios));
      d.paymentAccepted = (C.pagos || []).join(", ");
      d.sameAs = [C.negocio.instagram.url];
      d.makesOffer = productos.flatMap((p) => Object.keys(p.precios).map((k) => ({
        "@type": "Offer",
        price: String(p.precios[k]),
        priceCurrency: "ARS",
        itemOffered: { "@type": "Product", name: p.nombre + " " + (tamanos[k] || k), description: p.descripcion }
      })));
      tag.textContent = JSON.stringify(d);
    } catch (e) { /* si falla, queda el que está en el HTML */ }
  })();

  /* ---------------------------------------------- hero: foto en lugar del dibujo */
  const dibujo = $(".hero__dibujo");
  if (C.heroFoto) {
    const foto = $(".hero__foto");
    foto.src = C.heroFoto;
    foto.alt = "Chipá casero de chipaadicto";
    foto.hidden = false;
    $(".chipas").remove();
    dibujo.classList.add("hero__dibujo--foto");
  }

  /* ---------------------------------------------- nav: línea abajo al bajar */
  const nav = $(".nav");
  const pintarNav = () => nav.classList.toggle("con-borde", window.scrollY > 8);
  window.addEventListener("scroll", pintarNav, { passive: true });
  pintarNav();

  /* ---------------------------------------------- galería + visor */
  const fotos = C.fotos || [];
  const seccionFotos = $("#fotos");
  const galeria = $("#galeria");
  const visor = $("#visor");
  const vImg = $("img", visor);
  const vCap = $("figcaption", visor);
  let actual = 0;
  let quienAbrioVisor = null;

  if (fotos.length) {
    seccionFotos.hidden = false;
    galeria.innerHTML = fotos.map((f, i) => `
      <li><button type="button" data-foto="${i}" aria-label="Ver grande: ${esc(f.alt)}">
        <img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async">
      </button></li>`).join("");
  }

  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    vImg.src = fotos[actual].src;
    vImg.alt = fotos[actual].alt;
    vCap.textContent = fotos[actual].alt + " (" + (actual + 1) + " de " + fotos.length + ")";
  }
  function abrirVisor(i) {
    quienAbrioVisor = document.activeElement;
    mostrar(i);
    $$(".visor__nav", visor).forEach((b) => { b.hidden = fotos.length < 2; });
    visor.hidden = false;
    document.documentElement.style.overflow = "hidden";
    $(".visor__x", visor).focus();
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.documentElement.style.overflow = "";
    if (quienAbrioVisor && quienAbrioVisor.focus) quienAbrioVisor.focus();
  }
  galeria.addEventListener("click", (e) => {
    const b = e.target.closest("[data-foto]");
    if (b) abrirVisor(Number(b.dataset.foto));
  });
  $(".visor__x", visor).addEventListener("click", cerrarVisor);
  $(".visor__nav--izq", visor).addEventListener("click", () => mostrar(actual - 1));
  $(".visor__nav--der", visor).addEventListener("click", () => mostrar(actual + 1));
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    else if (e.key === "ArrowLeft") mostrar(actual - 1);
    else if (e.key === "ArrowRight") mostrar(actual + 1);
    else if (e.key === "Tab") {
      const b = $$("button:not([hidden])", visor), primero = b[0], ultimo = b[b.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });
  // deslizar con el dedo para pasar de foto
  (function () {
    let x0 = null;
    visor.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50 && fotos.length > 1) mostrar(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();

  /* ---------------------------------------------- vista previa de WhatsApp (modo muestra) */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const horaAhora = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function vistaPreviaWhatsApp(texto, titulo) {
    const viejo = $(".wa-root");
    if (viejo) viejo.remove();
    const quienAbrio = document.activeElement;
    const root = document.createElement("div");
    root.className = "wa-root";
    root.innerHTML = `
      <div class="wa-fondo"></div>
      <div class="wa-caja" role="dialog" aria-modal="true" aria-labelledby="wa-titulo">
        <div class="wa-caja__cabeza">
          <h2 id="wa-titulo">${esc(titulo || "Así nos llega tu mensaje")}</h2>
          <button class="wa-x" type="button" aria-label="Cerrar"><svg aria-hidden="true"><use href="#i-x"/></svg></button>
        </div>
        <div class="wa-tel">
          <div class="wa-tel__barra">
            <img src="img/marca/logo.webp" alt="" width="36" height="36">
            <div><b>${esc(C.negocio.nombre)}</b><small>${esc(C.negocio.telefonoVisible)}</small></div>
          </div>
          <div class="wa-tel__chat">
            <div class="wa-burbuja"><p>${esc(texto)}</p>
              <span class="wa-meta">${horaAhora()} <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6.5l3 3 6-7M7 9.5l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </div>
          </div>
        </div>
        <p class="wa-nota">Es una muestra: no se envía nada. En la web real se abre WhatsApp con este mensaje listo para mandar.</p>
        <button class="btn btn--marron btn--ancho wa-ok" type="button">Entendido</button>
      </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";
    const cerrar = () => {
      root.remove();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (quienAbrio && quienAbrio.focus) quienAbrio.focus();
    };
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const b = $$("button", root), primero = b[0], ultimo = b[b.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      }
    };
    document.addEventListener("keydown", teclas);
    $(".wa-fondo", root).addEventListener("click", cerrar);
    $(".wa-x", root).addEventListener("click", cerrar);
    $(".wa-ok", root).addEventListener("click", cerrar);
    if (window.gsap && !reduce.matches) gsap.from($(".wa-caja", root), { y: 24, autoAlpha: 0, duration: 0.4, ease: "power3.out" });
    $(".wa-ok", root).focus();
  }

  // Abre WhatsApp con el texto, o muestra la vista previa en modo muestra
  function abrirWhatsApp(texto, titulo) {
    if (muestra) { vistaPreviaWhatsApp(texto, titulo); return; }
    const url = waLink(texto);
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  }

  // En modo muestra, cualquier link a wa.me muestra la vista previa en vez de abrir WhatsApp
  if (muestra) {
    $("#muestra-aviso").hidden = false;
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      let texto = "";
      try { texto = new URL(a.href).searchParams.get("text") || ""; } catch (err) { /* nada */ }
      vistaPreviaWhatsApp(texto || C.mensajes.consulta);
    }, true);
  }

  const secPedir = $("#pedir");

  /* ---------------------------------------------- botón flotante */
  // Aparece al bajar; se esconde en el hero (que ya tiene su botón) y cuando ya estás en Pedí.
  (function () {
    const flot = $(".flotante");
    const hero = $(".hero");
    let enPedir = false, enHero = true;
    const pintar = () => flot.classList.toggle("oculto", enPedir || enHero);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { enPedir = en.isIntersecting; pintar(); }, { threshold: 0.05 }).observe(secPedir);
      new IntersectionObserver(([en]) => { enHero = en.isIntersecting; pintar(); }, { rootMargin: "0px 0px -40% 0px" }).observe(hero);
    } else { enHero = false; }
    pintar();
  })();

  /* ---------------------------------------------- los chipás del hero */
  // Al cargar: los chipás caen y se apilan; el vapor sube en loop.
  // Al bajar: se separan y saltan uno por uno a la bolsa (con scrub).
  // Sin GSAP o con "reducir movimiento", el dibujo queda quieto.
  function animarChipas() {
    if (!window.gsap || !$(".chipas")) return;
    const conScroll = !!window.ScrollTrigger;
    if (conScroll) gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ins = $$(".bola-in");
      const bolas = $$(".bola");
      const bolsa = $$(".bolsa__frente, .bolsa__boca");
      const vapores = $$(".vapor path");

      // entrada
      gsap.timeline({ defaults: { ease: "back.out(1.5)" } })
        .from(bolsa, { y: 24, autoAlpha: 0, duration: .5, ease: "power3.out" }, 0)
        .from(ins, { y: -90, autoAlpha: 0, duration: .75, transformOrigin: "50% 100%", stagger: { each: .14, from: "end" }, ease: "bounce.out" }, .1);

      // vapor
      gsap.set(vapores, { autoAlpha: 0 });
      vapores.forEach((p, i) => {
        gsap.timeline({ repeat: -1, delay: 1.2 + i * .6, repeatDelay: .4 })
          .fromTo(p, { y: 16, autoAlpha: 0 }, { y: -4, autoAlpha: 1, duration: 1.2, ease: "sine.out" })
          .to(p, { y: -26, autoAlpha: 0, duration: 1.2, ease: "sine.in" });
      });

      if (!conScroll) return;

      // a la bolsa: [arriba, abajo a la derecha, abajo a la izquierda]
      const viaje = [
        { x: 260, y: 78, alto: -116, giro: 200 },
        { x: 216, y: -66, alto: -226, giro: -170 },
        { x: 304, y: -70, alto: -236, giro: 240 }
      ];
      gsap.set(bolas, { transformOrigin: "50% 50%" });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero",
          start: 0,
          // termina cuando el dibujo llega a la mitad de la pantalla
          end: () => Math.max(260, dibujo.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * .42),
          scrub: .7,
          invalidateOnRefresh: true
        }
      });
      tl.to(".vapor", { autoAlpha: 0, duration: .3 }, 0)
        .to(bolas[0], { y: -22, duration: .4, ease: "power1.out" }, 0)
        .to(bolas[1], { x: 22, duration: .4, ease: "power1.out" }, 0)
        .to(bolas[2], { x: -22, duration: .4, ease: "power1.out" }, 0);
      bolas.forEach((b, i) => {
        const v = viaje[i];
        const t = .45 + i * .5;
        tl.to(b, { x: v.x, scale: .5, rotation: v.giro, duration: 1, ease: "power1.inOut" }, t)
          .to(b, { y: v.alto, duration: .45, ease: "power2.out" }, t)
          .to(b, { y: v.y, duration: .55, ease: "power2.in" }, t + .45);
      });
      tl.to(bolsa, { y: 5, duration: .12, ease: "power1.out", yoyo: true, repeat: 1 }, ">-.02");
    });
  }
  // GSAP se carga antes que este archivo (los dos con defer, en orden)
  animarChipas();
  // las fuentes cambian el alto de los textos: recalcular el scroll
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (window.ScrollTrigger) ScrollTrigger.refresh(); });

  /* ---------------------------------------------- preparación: horno → timer → listo */
  // Arranca cuando la sección entra en pantalla y corre una sola vez, en orden.
  // Sin IntersectionObserver o con "reducir movimiento" queda directo en el final.
  (function () {
    const sec = $("#preparacion");
    if (!sec) return;
    const minutos = Number(C.minutosHorno) || 15;
    const reloj = $(".timer__tiempo", sec);
    const anillo = $(".timer__anillo", sec);
    // p: 0 = recién arranca (15:00, anillo vacío) … 1 = terminó (0:00, anillo lleno)
    const pintarReloj = (p) => {
      const s = Math.ceil(minutos * 60 * (1 - p));
      reloj.textContent = Math.floor(s / 60) + ":" + pad(s % 60);
      anillo.style.strokeDashoffset = String(100 * (1 - p));
    };
    pintarReloj(1);
    if (reduce.matches || !("IntersectionObserver" in window)) return;

    sec.classList.add("prep--anima");
    pintarReloj(0);
    const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const correrReloj = (ms) => new Promise((ok) => {
      const t0 = performance.now();
      const cuadro = (t) => {
        const p = Math.min(1, (t - t0) / ms);
        pintarReloj(p);
        if (p < 1) requestAnimationFrame(cuadro); else ok();
      };
      requestAnimationFrame(cuadro);
    });
    // cada clase prende un tramo (ver estilos: .prep--1, --l1, --2, --l2, --3)
    async function correr() {
      await esperar(200);
      sec.classList.add("prep--1");        // gira la perilla y se prende el horno
      await esperar(1500);
      sec.classList.add("prep--l1");       // se llena la línea 1 → 2
      await esperar(650);
      sec.classList.add("prep--2");        // corre el timer y se doran los chipás
      await correrReloj(3000);
      sec.classList.add("prep--l2");       // se llena la línea 2 → 3
      await esperar(650);
      sec.classList.add("prep--3");        // vapor y rebote
    }
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      correr();
    }, { threshold: 0.4 });
    io.observe($(".prep__pasos", sec));
  })();

  /* ---------------------------------------------- compartido con pedido.js */
  window.CHIPA = { C, muestra, plata, pad, esc, waLink, abrirWhatsApp };
})();
