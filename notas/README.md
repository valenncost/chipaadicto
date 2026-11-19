# chipaadicto · web

Para verla, hacé doble clic en `index.html`. No hace falta instalar nada. Las animaciones necesitan internet para cargar GSAP; sin internet, los chipás quedan quietos y todo lo demás anda igual.

## Qué cambiar en `config.js`

Abrilo con cualquier editor de texto (el Bloc de notas sirve), cambiá el valor y guardá. No borres comas, llaves `{ }` ni corchetes `[ ]`.

- **Precios**: en `productos`, cada uno tiene `precios: { medio: 14000, kilo: 24000 }`. Solo el número, sin `$` ni puntos. Se actualizan en toda la web, en el resumen y en el mensaje de WhatsApp.
- **Horario de entregas** (⚠️ a confirmar): `horario: { desde: "10:00", hasta: "21:00", dias: [0,1,2,3,4,5,6] }`. En `dias`, 0 es domingo y 6 es sábado. Por ejemplo, para no entregar los lunes, sacá el `1`.
- **Anticipación**: en `pedidos`, `anticipacionHoras: 4`. Las horas que no llegan salen deshabilitadas. Si cambiás el número, cambiá también la bajada del hero en `textos`.
- **Días sin pedidos** (feriados, vacaciones): en `pedidos`, `cerrados: ["2026-12-25"]`.
- **Envío o retiro y pago**: en "Tu pedido" la persona elige envío o retiro y cómo paga (los botones de pago salen de `pagos`); las dos cosas van en el mensaje de WhatsApp.
- **Envío**: en `envios`, `costoEnvio: null` muestra "a coordinar". Con un número (`costoEnvio: 2500`) se muestra ese costo y se suma al total.
- **Retiro**: en `envios`, `zonaRetiro: ""` muestra "Te pasamos la dirección por WhatsApp". Si ponés algo (`zonaRetiro: "Villa Mitre"`), se muestra eso.
- **Fotos**: copiá las fotos en `img/fotos/` y agregalas en `fotos`, así: `{ src: "img/fotos/chipa-1.jpg", alt: "Chipás recién horneados" }`. Si la lista queda vacía, la sección no aparece. Con `heroFoto: "img/fotos/hero.jpg"`, esa foto reemplaza al dibujo de arriba de todo.

- **Preparación** (la sección de abajo del hero): en `textos`, `heroCongelados` es el cartelito del hero, y `preparacionTitulo`, `paso1`, `paso2` y `paso3` son el título y los 3 pasos. `minutosHorno: 15` son los minutos que marca el reloj; si lo cambiás, cambiá también los textos que dicen "15".

También están en `config.js`: los textos, el WhatsApp, el Instagram, las formas de pago, los mensajes de los botones de WhatsApp y el link del crédito.

## Modo muestra

`modoMuestra: true` (o abrir la web con `?muestra` al final, por ejemplo `index.html?muestra`) hace que los botones de WhatsApp no manden nada: muestran cómo llegaría el mensaje. Sirve para el portfolio.

## Al publicar

Cambiá en `index.html` el `og:image` por la dirección completa (por ejemplo `https://chipaadicto.com.ar/img/marca/logo-cuadrado.jpg`) para que se vea bien al compartir el link.
