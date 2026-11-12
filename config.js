/*
  ============================================================
  chipaadicto · DATOS DE LA WEB
  ============================================================
  Acá está todo lo que se puede cambiar sin tocar el diseño.
  Cambiá lo que está entre comillas (o los números) y guardá.
  Ojo: no borres las comas ni las llaves { } [ ].
*/
window.CONFIG = {

  /* ---------- MODO MUESTRA ----------
     true  = el botón de WhatsApp NO manda nada: muestra una vista previa del mensaje.
             (Sirve para mostrar la web en el portfolio sin que la gente escriba de verdad.)
     false = funciona normal y abre WhatsApp.
     También se activa sola si la dirección termina en ?muestra  */
  modoMuestra: false,

  /* ---------- EL NEGOCIO ---------- */
  negocio: {
    nombre: "chipaadicto",                    // siempre en minúscula
    lema: "Hechos con amor",
    ciudad: "Bahía Blanca",
    provincia: "Buenos Aires",
    whatsapp: "5492915769686",                // sin +, sin espacios ni guiones
    telefonoVisible: "+54 9 291 576-9686",    // como se lee en pantalla
    instagram: { usuario: "@chipaadicto.bb", url: "https://instagram.com/chipaadicto.bb" }
  },

  /* ---------- PRODUCTOS Y PRECIOS ----------
     Los precios van solo con el número: sin $, sin puntos.
     "medio" es el ½ kg y "kilo" es el 1 kg.  */
  productos: [
    {
      id: "chipa",                            // no cambiar (lo usa la web por dentro)
      nombre: "Chipá",
      descripcion: "Las bolitas clásicas. Crocantes por fuera, tiernas por dentro.",
      foto: "img/fotos/chipa-canasta.webp",   // foto de la tarjeta. Vacío = dibujo
      precios: { medio: 14000, kilo: 24000 }
    },
    {
      id: "chipalitos",                       // no cambiar (lo usa la web por dentro)
      nombre: "Chipalitos",
      descripcion: "",                        // vacío = sin descripción
      foto: "img/fotos/chipalitos-tabla.webp", // foto de la tarjeta. Vacío = dibujo
      precios: { medio: 14000, kilo: 24000 }
    }
  ],

  /* Cómo se llaman los tamaños en pantalla y en el mensaje */
  tamanos: { medio: "½ kg", kilo: "1 kg" },

  /* ---------- PEDIDOS Y HORARIO DE ENTREGAS ----------
     ⚠️ HORARIO A CONFIRMAR con chipaadicto: estos valores son provisorios.
     desde / hasta: primera y última hora de entrega (formato 24 h, "HH:MM").
     dias: qué días entregan. 0 = domingo, 1 = lunes … 6 = sábado.  */
  horario: { desde: "10:00", hasta: "21:00", dias: [0, 1, 2, 3, 4, 5, 6] },

  pedidos: {
    anticipacionHoras: 4,   // cuántas horas antes hay que pedir, como mínimo
    diasAdelante: 6,        // cuántos días para adelante se puede elegir, además de hoy
    franjaMinutos: 30,      // cada cuánto se puede elegir la hora (30 = 10:00, 10:30, 11:00…)
    maxPorLinea: 20,        // tope de cantidad de cada producto y tamaño
    maxLineas: 6,           // cuántas líneas distintas se pueden sumar
    cerrados: []            // días sin pedidos (vacaciones, feriados), así: ["2026-12-25", "2027-01-01"]
  },

  /* ---------- ENVÍOS Y RETIRO ---------- */
  envios: {
    costoEnvio: null,       // costo del envío. null = se muestra "a coordinar". Ejemplo: 2500
    zonaRetiro: ""          // dónde se retira. Si queda vacío, se muestra "Te pasamos la dirección por WhatsApp"
  },

  /* ---------- FORMAS DE PAGO ---------- */
  pagos: ["Efectivo", "Transferencia"],

  /* ---------- MENSAJES DE WHATSAPP ----------
     El del pedido se arma solo con lo que elige la persona.
     Estos son los de los botones sueltos.  */
  mensajes: {
    consulta: "¡Hola chipaadicto! Tengo una consulta 🧀",
    pedidoGrande: "¡Hola chipaadicto! Quiero consultar por un pedido grande (evento, cumple u oficina) 🧀"
  },

  /* ---------- TEXTOS DE LA WEB ----------
     Los títulos se muestran siempre en minúscula.
     La palabra entre asteriscos (*así*) es la palabra clave: va en otro tono.  */
  textos: {
    heroTitulo: "*Chipá* hechos con amor.",
    heroBajada: "Chipá y chipalitos.",
    heroCongelados: "Vienen congelados · 15 min al horno y listo",   // el cartelito de abajo: al tocarlo baja a "preparación"
    // Sección "preparación" (la que está abajo del hero): el título y los 3 pasos
    preparacionTitulo: "del freezer a la mesa en *15 minutos*",
    paso1: "prendé el horno al máximo",
    paso2: "metelos 15 minutos",
    paso3: "¡listo, a comer!",
    productosTitulo: "*Chipá* y chipalitos",
    fotosTitulo: "Recién *salidos*",
    pedirTitulo: "Tu *pedido*",
    pedirBajada: "Elegí cuánto querés con los botones + y mandalo por WhatsApp.",
    grandesTitulo: "¿Evento, cumple u *oficina*?",
    grandesTexto: "Para cantidades grandes, escribinos y lo armamos."
  },

  /* ---------- PREPARACIÓN ----------
     Los minutos que marca el reloj del paso 2 (arranca en 15:00 y baja hasta 0:00).
     Si lo cambiás, cambiá también los textos de arriba que dicen "15".  */
  minutosHorno: 15,

  /* ---------- FOTOS ----------
     heroFoto: si ponés una foto acá (ej: "img/fotos/hero.jpg"), reemplaza al dibujo de arriba de todo.
     fotos: la galería. Para sumar una, copiala en img/fotos/ y agregá un renglón así:
       { src: "img/fotos/chipa-1.jpg", alt: "Chipás recién horneados en una fuente" },
     "alt" es la descripción para quien no ve la foto (y para Google).
     Si la lista queda vacía ( fotos: [] ), la sección de fotos no aparece.  */
  heroFoto: "",
  fotos: [
    { src: "img/fotos/chipa-canasta.webp", alt: "Chipás recién horneados en una panera" },
    { src: "img/fotos/chipalitos-tabla.webp", alt: "Chipalitos recién horneados sobre una tabla, con el mate" },
    { src: "img/fotos/chipalitos-bandeja.webp", alt: "Bandeja llena de chipalitos largos" }
  ],

  /* ---------- CRÉDITO DE LA WEB ---------- */
  creditoUrl: "https://instagram.com/cono.agency"
};
