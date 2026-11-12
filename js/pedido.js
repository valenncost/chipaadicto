/* =========================================================
   chipaadicto · pedido.js
   El pedido se arma con los botones + y − de cada producto.
   "Pedir por WhatsApp" abre WhatsApp con el mensaje listo.
   El horario, el envío y el pago se arreglan por WhatsApp.
   No guarda nada.
   ========================================================= */
(function () {
  "use strict";

  const K = window.CHIPA;
  if (!K) return;
  const C = K.C;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const productos = C.productos || [];
  const tamanos = C.tamanos || {};
  const tope = (C.pedidos && C.pedidos.maxPorLinea) || 20;
  const carrito = {}; // "chipa|kilo" → cantidad

  const producto = (id) => productos.find((p) => p.id === id);
  const lineas = () => Object.keys(carrito).filter((k) => carrito[k] > 0).map((k) => {
    const [prod, tam] = k.split("|");
    const p = producto(prod);
    const cant = carrito[k];
    return { nombre: p.nombre, tam: tamanos[tam] || tam, cant, precio: (p.precios[tam] || 0) * cant };
  });
  const texto = (l) => `${l.cant > 1 ? l.cant + " × " : ""}${l.tam} de ${l.nombre}`;

  /* ---------------------------------------------- botones + y − */
  $$(".cant[data-prod]").forEach((g) => {
    const clave = g.dataset.prod + "|" + g.dataset.tam;
    g.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cant]");
      if (!b || b.disabled) return;
      carrito[clave] = Math.max(0, Math.min(tope, (carrito[clave] || 0) + Number(b.dataset.cant)));
      pintar();
    });
  });

  /* ---------------------------------------------- resumen */
  const resLineas = $("#res-lineas"), resVacio = $("#res-vacio"), resTotalFila = $("#res-total-fila"), resTotal = $("#res-total");
  const flotTxt = $("#flotante-txt");

  function pintar() {
    $$(".cant[data-prod]").forEach((g) => {
      const n = carrito[g.dataset.prod + "|" + g.dataset.tam] || 0;
      $("output", g).textContent = n;
      $('[data-cant="-1"]', g).disabled = n <= 0;
      $('[data-cant="1"]', g).disabled = n >= tope;
      g.classList.toggle("cant--activa", n > 0);
    });
    const ls = lineas();
    const total = ls.reduce((s, l) => s + l.precio, 0);
    resVacio.hidden = ls.length > 0;
    resLineas.hidden = resTotalFila.hidden = ls.length === 0;
    resLineas.innerHTML = ls.map((l) => `<li><span>${K.esc(texto(l))}</span><span>${K.plata(l.precio)}</span></li>`).join("");
    resTotal.textContent = K.plata(total);
    if (flotTxt) flotTxt.textContent = ls.length ? "Pedir · " + K.plata(total) : "Pedir";
  }

  /* ---------------------------------------------- pedir por WhatsApp */
  function mensaje() {
    const ls = lineas();
    const total = ls.reduce((s, l) => s + l.precio, 0);
    return [
      "¡Hola! Quiero hacer un pedido 🧀",
      ...ls.map((l) => `• ${texto(l)} (${K.plata(l.precio)})`),
      `💰 Total: ${K.plata(total)}`,
      "",
      "¿Para cuándo me lo pueden tener? Coordinamos envío o retiro y el pago por acá."
    ].join("\n");
  }

  $("#pedir-wa").addEventListener("click", () => {
    if (!lineas().length) {
      // Nada elegido: lo llevamos a los productos
      const primero = $('.cant[data-prod] [data-cant="1"]');
      $("#chipa").scrollIntoView({ behavior: K.muestra || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      resVacio.classList.remove("resumen__vacio--aviso");
      void resVacio.offsetWidth;
      resVacio.classList.add("resumen__vacio--aviso");
      if (primero) setTimeout(() => primero.focus({ preventScroll: true }), 400);
      return;
    }
    K.abrirWhatsApp(mensaje(), "Así nos llega tu pedido");
  });

  pintar();
})();
