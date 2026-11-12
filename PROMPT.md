# Chipaadicto — web de pedidos de chipá (proyecto de Cono)

Armá desde cero la web de **Chipaadicto**, un emprendimiento de chipá casero de Bahía Blanca.
Es un cliente real de la agencia Cono: tiene que quedar a nivel portfolio y funcionar de verdad, impecable en el celu.

Antes de diseñar, usá la skill **frontend-design** y las skills de **GSAP** que están instaladas.

---

## Reglas

- Trabajá **solo dentro de esta carpeta** (`CONO/demos/chipa`).
- Podés **leer** `../tiramisu/` como referencia de estructura, del pedido por WhatsApp y del modo muestra, pero no la modifiques.
- No hagas `git push` ni publiques nada.
- El sitio es estático: HTML, CSS y JS puro, sin build. Tiene que abrir con doble clic en `index.html`.
- GSAP 3.13 y ScrollTrigger desde cdnjs. Las fuentes, de Google Fonts.
- **Todos los datos editables van en `config.js`**: productos, precios, horarios, envíos, textos, WhatsApp y fotos. Comentá cada bloque en castellano simple.
- Escribí los textos en castellano rioplatense con voseo. Habla el negocio en plural ("hacemos", "te lo llevamos").
- **Nada cursi**: frases cortas y directas. La única frase "emotiva" es el lema de la marca, "Hechos con amor", y va chiquita.

## Estructura

```
index.html
config.js
css/estilos.css
js/app.js       (render desde config, galería, modo muestra)
js/pedido.js    (armado del pedido)
img/fotos/      (vacía por ahora; las fotos llegan después)
img/marca/      (ya están: logo.png, logo-cuadrado.jpg, icono-512.png, icono-180.png, favicon-48.png)
README.md
```

## Datos del negocio

- Nombre: **chipaadicto** (siempre en minúscula). Instagram: **@chipaadicto.bb** (https://instagram.com/chipaadicto.bb). Lema: "Hechos con amor".
- Ciudad: **Bahía Blanca**.
- Productos:
  - **Chipá**: las bolitas clásicas.
  - **Chipalitos**: la versión chiquita.
- Precios, iguales para los dos:
  - **½ kg: $14.000**
  - **1 kg: $24.000**
- Ingredientes: harina de mandioca, huevo, queso sardo y queso Pategrás.
- Entrega: **envío a domicilio** o **retiro en el domicilio** de ellos. En config:
  - `zonaRetiro: ""` → si está vacío, se muestra "Te pasamos la dirección por WhatsApp".
  - `costoEnvio: null` → si es null, se muestra "a coordinar".
- Pagos: **efectivo** y **transferencia**.
- **Los pedidos se hacen con 4 horas de anticipación como mínimo.**
- WhatsApp: **+54 9 291 576-9686**, en config `5492915769686`.
- Horario de entregas: todavía no lo tenemos. Poné en config `horario: { desde: "10:00", hasta: "21:00", dias: [0,1,2,3,4,5,6] }` con un comentario de que hay que confirmarlo.

## Marca

- **El logo ya está hecho** en `img/marca/`. Es un sello redondo crema con borde marrón, "chipa adicto" en una serif redondeada marrón, tres chipás dibujados y "HECHOS CON AMOR" abajo.
  - `logo.png`: el sello recortado en círculo, con fondo transparente (984 px). Va en el hero y en el footer.
  - `logo-cuadrado.jpg`: el original con fondo crema. Es para el Open Graph.
  - `icono-512.png`, `icono-180.png` y `favicon-48.png`: el favicon y el apple-touch-icon.
  - **No dibujes otro logo ni lo recrees en SVG.** Borrá de `img/marca/` los archivos viejos (`logo.svg`, `logo-claro.svg`, `logo-vertical.svg`, `icono.svg`), que ya no se usan.
  - En la nav, el sello va chico (40–44 px de alto).
- **Estilo de la web:**
  - Bandas y bloques grandes en **naranja**.
  - Títulos en **Bricolage Grotesque 800**, en minúscula y con letra apretada (`letter-spacing: -0.02em`). La palabra clave va en dos tonos: por ejemplo, en el hero "chipá" en crema y "casero" en marrón sobre naranja. El wordmark del sitio también va así: "chipa" en crema y "adicto" en marrón.
  - Subtítulos y textos chicos en Bricolage 600–800; el cuerpo en **DM Sans**.
- **Paleta plana (sin degradés):**
  - **naranja** `#F28C1B`: fondo del hero, bandas y botones
  - **marrón** `#632410`: el del logo; texto y botones sobre fondo claro
  - **amarillo** `#F4B42C`: el del logo; acentos, chips y subrayados
  - **crema** `#FFF6E6`: fondo de las secciones claras y texto sobre naranja
- Estilo **minimalista**: formas planas, mucho aire, sin texturas recargadas.
- Los chipás son los protagonistas: cuando lleguen las fotos reales, que vayan grandes. Mientras tanto, las ilustraciones van planas, en los colores de la paleta.
- El clima es casero, alegre y prolijo. Nada infantil.

## Secciones (en este orden)

1. **Nav** (fondo crema): el sello chico y el wordmark "chipa" + "adicto" en marrón y naranja; links Chipá, Precios, Pedí; botón "Pedir" en marrón.
2. **Hero**, con fondo naranja:
   - El sello `logo.png` va como un sticker apenas rotado, pegado a una esquina de la ilustración. Los chipás son lo que más se ve.
   - Título grande: "Chipá casero en Bahía Blanca."
   - Bajada: "Chipá y chipalitos por kilo. Pedí con 4 horas de anticipación."
   - Chip con el precio: "Desde $14.000 el ½ kg".
   - Botón "Pedir".
   - **Ilustración animada** hecha en SVG con GSAP: tres o cuatro chipás dorados apilados, con puntitos de queso tostado y un vapor simple que sube en loop suave.
   - Si en config hay una foto de hero, se muestra la foto en lugar de la ilustración.
   - Al hacer scroll, las bolitas se separan un poco y caen en una bolsa de papel, una animación simple con ScrollTrigger y scrub.
   - Con `prefers-reduced-motion` todo queda quieto.
3. **Los dos productos**: dos tarjetas, "Chipá" (bolitas) y "Chipalitos" (chiquitos), cada una con una ilustración SVG plana, en el estilo del logo, los dos precios y el botón "Agregar al pedido", que baja a Pedí con ese producto ya elegido.
4. **Qué lleva**: cuatro íconos simples (mandioca, huevo, queso sardo, queso Pategrás) y la frase "Cuatro ingredientes. Nada más."
5. **Fotos**: galería que lee `config.fotos` (carrusel con scroll-snap en el celu, grilla en la compu, lightbox). **Si el array está vacío, la sección no se muestra.**
6. **Pedí**: igual que en missú, **plegado detrás de un botón grande "Pedir"** que abre el formulario. Los otros botones "Pedir" del sitio también lo abren y bajan hasta ahí.
   - **Productos**: se pueden sumar varias líneas, por ejemplo "1 kg de Chipá" y "½ kg de Chipalitos". Cada línea tiene producto (Chipá o Chipalitos), tamaño (½ kg o 1 kg) y cantidad con − y +. Debajo, un botón "Sumar otro".
   - **Cuándo**: día (hoy y los próximos 6) y hora en franjas de 30 min dentro del horario de config.
     - **Solo se pueden elegir horarios que sean al menos 4 horas después de ahora.** Los anteriores salen deshabilitados.
     - Si hoy ya no queda ninguno, "Hoy" sale deshabilitado con el texto "Hoy ya no llegamos, elegí otro día."
   - **Envío o retiro**: si es envío, pide dirección y barrio, y muestra el costo ("a coordinar" si es null). Si es retiro, muestra el texto de `zonaRetiro`.
   - **Nombre** y **forma de pago** (Efectivo o Transferencia).
   - **Resumen** con el total (`aria-live`).
   - El botón "Pedir por WhatsApp" abre `wa.me/5492915769686` con el mensaje armado, por ejemplo:
     > ¡Hola chipaadicto! Quiero hacer un pedido 🧀
     > • 1 kg de Chipá ($24.000)
     > • ½ kg de Chipalitos ($14.000)
     > 💰 Total: $38.000
     > 📅 Sábado 24/10 a las 18:30
     > 🛵 Envío a: Alsina 123, Centro (envío a coordinar)
     > 💳 Pago: Transferencia
     > 👤 Nombre: Juan
   - No guarda nada.
   - **Modo muestra**, igual que missú: con `?muestra` o `config.modoMuestra: true` no abre WhatsApp. Muestra una vista previa estilo WhatsApp con el título "Así nos llega tu pedido", e intercepta también los otros links a wa.me.
7. **Pedidos grandes**: un recuadro "¿Evento, cumple u oficina?" con el texto "Para cantidades grandes, escribinos y lo armamos." y el botón "Consultar por WhatsApp", con su propio mensaje en config. Va en una banda naranja.
8. **Footer**:
   - Fondo marrón: logo, "Hechos con amor", Instagram, WhatsApp y "© 2026 chipaadicto".
   - Un crédito chico: "Web hecha por Cono", con el link en `config.creditoUrl`. Por ahora poné `https://instagram.com/cono.agency`.

Además, un **botón flotante** naranja que abre Pedí. No abre WhatsApp directo.

## Calidad

- Mobile first, probado a 360, 390 y 430 px, sin scroll horizontal.
- Si GSAP no carga, todo se ve igual. Con `prefers-reduced-motion`, sin animaciones.
- Accesibilidad: foco visible, labels, `aria-live` en el total y contraste correcto.
- SEO:
  - title "chipaadicto · Chipá casero en Bahía Blanca" y meta description;
  - Open Graph;
  - favicon `img/marca/favicon-48.png`, apple-touch-icon `icono-180.png` y Open Graph `logo-cuadrado.jpg`;
  - JSON-LD de tipo `Bakery` con los productos y precios.
- Sin errores en la consola.

## Al terminar

1. Probá el pedido completo, en modo normal y con `?muestra`, con varias líneas de productos y con la regla de las 4 horas.
2. Escribí `README.md`, corto: qué cambiar en config (precios, horario, envío, retiro, fotos).
3. Decime en 5 líneas qué hiciste y cómo abrirlo.
