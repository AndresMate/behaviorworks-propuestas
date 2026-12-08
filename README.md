# Propuestas de diseño web

Presentación de seis direcciones visuales: Brisa, Órbita, Casa, Chispa, Aura y Prisma.

## Presentación

La barra superior permite cambiar de propuesta y apariencia. Cada selección conserva un enlace propio mediante los parámetros `estilo` y `tema`.

Los diseños incluyen navegación, servicios interactivos, recursos desplegables, preguntas frecuentes y control de animaciones. Los formularios son demostrativos y no envían información. Las fotografías proceden del sitio original del cliente; la identidad y los textos son de muestra.

## Publicación

Sitio estático en GitHub Pages, servido desde la rama `main`, carpeta raíz. No necesita instalación ni compilación.

Para revisar localmente, ejecutar `python3 -m http.server 8792 --bind 127.0.0.1` y abrir `http://127.0.0.1:8792/`.

## Estructura

- `index.html`, `presentation.css`, `presentation.js`: presentación y selector de propuestas.
- `designs.html`, `design-bridge.js`: diseños en un iframe aislado con política CSP.
- `assets/`: favicon e iconos Lucide 0.468.0 (licencia ISC incluida).

## Prisma

La sexta propuesta añade cuatro acabados: claro, oscuro, claro neón y oscuro neón. Se eligen desde Apariencia y se comparten con `estilo=prisma` y `tema=light`, `dark`, `neon-light` o `neon-dark`.

Incluye titulares animados, figuras y fotografías en movimiento, tarjetas de exploración, recursos desplegables y un recorrido que avanza automáticamente hasta que se selecciona una etapa. El control de movimiento y la preferencia de movimiento reducido detienen las animaciones.
