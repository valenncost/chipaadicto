/* =========================================================
   chipaadicto · pedido.js
   El pedido se arma con los botones + y − de cada producto.
   Abajo del resumen se elige envío o retiro y la forma de pago.
   "Pedir por WhatsApp" abre WhatsApp con el mensaje listo.
   El día y la hora se arreglan por WhatsApp.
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
  const sinMovimiento = () => K.muestra || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* ---------------------------------------------- envío o retiro y forma de pago */
  const envios = C.envios || {};
  // Costo del envío: un número se suma al total; null = se coordina por WhatsApp
  const costoEnvio = Number(envios.costoEnvio) > 0 ? Number(envios.costoEnvio) : 0;
  const ENTREGAS = {
    envio: {
      boton: "Envío",
      mensaje: "🛵 Entrega: envío a domicilio" + (costoEnvio ? " (" + K.plata(costoEnvio) + ")" : ""),
      nota: costoEnvio ? "El envío sale " + K.plata(costoEnvio) + ". La dirección nos la pasás por WhatsApp." : "El costo del envío lo coordinamos por WhatsApp."
    },
    retiro: {
      boton: "Retiro",
      mensaje: "🏠 Entrega: lo retiro",
      nota: envios.zonaRetiro ? "Se retira en " + envios.zonaRetiro + "." : "Te pasamos la dirección por WhatsApp."
    }
  };
  const pagos = C.pagos || [];
  let entrega = "";   // "envio" o "retiro"
  let pago = "";      // uno de config.pagos

  const elegir = $("#elegir");
  const grupo = (id, titulo, opciones, falta) => `
    <fieldset id="grupo-${id}">
      <legend>${K.esc(titulo)}</legend>
      <div class="opciones">
        ${opciones.map((o) => `<label class="opcion"><input type="radio" name="${id}" value="${K.esc(o.valor)}"><span>${K.esc(o.texto)}</span></label>`).join("")}
      </div>
      <p class="elegir__nota" id="nota-${id}" hidden></p>
      <p class="error" id="error-${id}" role="alert" hidden>${K.esc(falta)}</p>
    </fieldset>`;
  elegir.innerHTML =
    grupo("entrega", "¿Envío o retiro?", Object.keys(ENTREGAS).map((k) => ({ valor: k, texto: ENTREGAS[k].boton })), "Elegí envío o retiro") +
    (pagos.length ? grupo("pago", "¿Cómo pagás?", pagos.map((p) => ({ valor: p, texto: p })), "Elegí cómo pagás") : "");

  elegir.addEventListener("change", (e) => {
    const r = e.target;
    if (r.name === "entrega") {
      entrega = r.value;
      const nota = $("#nota-entrega");
      nota.textContent = ENTREGAS[entrega].nota;
      nota.hidden = false;
    } else if (r.name === "pago") {
      pago = r.value;
    } else return;
    $("#error-" + r.name).hidden = true;
    pintar();
  });

  // Falta elegir algo: lo marcamos y lo llevamos ahí
  function pedirQueElija(id) {
    const g = $("#grupo-" + id);
    $("#error-" + id).hidden = false;
    g.classList.remove("elegir--falta");
    void g.offsetWidth;
    g.classList.add("elegir--falta");
    g.scrollIntoView({ behavior: sinMovimiento() ? "auto" : "smooth", block: "center" });
    $("input", g).focus({ preventScroll: true });
  }

  /* ---------------------------------------------- resumen */
  const resLineas = $("#res-lineas"), resVacio = $("#res-vacio"), resTotalFila = $("#res-total-fila"), resTotal = $("#res-total");
  const flotTxt = $("#flotante-txt");
  // El envío se suma solo si tiene costo cargado en config y eligió envío
  const envioCobrado = () => (entrega === "envio" ? costoEnvio : 0);
  const totalDe = (ls) => ls.reduce((s, l) => s + l.precio, 0) + envioCobrado();

  function pintar() {
    $$(".cant[data-prod]").forEach((g) => {
      const n = carrito[g.dataset.prod + "|" + g.dataset.tam] || 0;
      $("output", g).textContent = n;
      $('[data-cant="-1"]', g).disabled = n <= 0;
      $('[data-cant="1"]', g).disabled = n >= tope;
      g.classList.toggle("cant--activa", n > 0);
    });
    const ls = lineas();
    const total = totalDe(ls);
    resVacio.hidden = ls.length > 0;
    resLineas.hidden = resTotalFila.hidden = ls.length === 0;
    resLineas.innerHTML = ls.map((l) => `<li><span>${K.esc(texto(l))}</span><span>${K.plata(l.precio)}</span></li>`).join("") +
      (envioCobrado() ? `<li><span>Envío</span><span>${K.plata(envioCobrado())}</span></li>` : "");
    resTotal.textContent = K.plata(total);
    if (flotTxt) flotTxt.textContent = ls.length ? "Pedir · " + K.plata(total) : "Pedir";
  }

  /* ---------------------------------------------- pedir por WhatsApp */
  function mensaje() {
    const ls = lineas();
    return [
      "¡Hola! Quiero hacer un pedido 🧀",
      ...ls.map((l) => `• ${texto(l)} (${K.plata(l.precio)})`),
      `💰 Total: ${K.plata(totalDe(ls))}`,
      "",
      ENTREGAS[entrega].mensaje,
      ...(pago ? ["💵 Pago: " + pago.toLowerCase()] : []),
      "",
      "¿Para cuándo me lo pueden tener?"
    ].join("\n");
  }

  $("#pedir-wa").addEventListener("click", () => {
    if (!lineas().length) {
      // Nada elegido: lo llevamos a los productos
      const primero = $('.cant[data-prod] [data-cant="1"]');
      $("#chipa").scrollIntoView({ behavior: sinMovimiento() ? "auto" : "smooth", block: "start" });
      resVacio.classList.remove("resumen__vacio--aviso");
      void resVacio.offsetWidth;
      resVacio.classList.add("resumen__vacio--aviso");
      if (primero) setTimeout(() => primero.focus({ preventScroll: true }), 400);
      return;
    }
    if (!entrega) { pedirQueElija("entrega"); return; }
    if (pagos.length && !pago) { pedirQueElija("pago"); return; }
    K.abrirWhatsApp(mensaje(), "Así nos llega tu pedido");
  });

  pintar();
})();
