# Auditoría de portfolio

Fecha: 2026-12-19

## Alcance

Revisión del índice y de las 31 páginas HTML iniciales de BIOBIO, Alexander Franco, Gema Henao y Venezuelan Treats. Se añadió una página de checkout de demostración para BIOBIO, deja un total de 32 páginas HTML.

## Hallazgos iniciales

### Responsive y accesibilidad

- La base compartía `lang`, viewport, un H1 por página, skip link, foco visible, etiquetas de formulario y `prefers-reduced-motion`.
- Existían breakpoints en 1000, 760 y 480 px, pero el encabezado y las herramientas del catálogo necesitaban una revisión visual en pantallas estrechas.
- Las imágenes de los diálogos de `franco/gallery.html` y `gema/galeria.html` no tenían `width` ni `height`.
- Los formularios y la newsletter validan en el navegador, pero no envían datos a un servidor.

### Diseño y unslop

- `portfolio/index.html` incluía `stage-wash` y `stage-grid` con radial gradients, rejilla, blur y una sombra grande en el mockup.
- Las tarjetas tenían zoom al hover, una señal de movimiento decorativo que se retiró.
- Varias páginas repetían textos genéricos y el landing de BIOBIO afirmaba “mejores precios” sin respaldo.

### Ecommerce BIOBIO

- Ya existían búsqueda por URL, filtros de categoría y precio, ficha básica y carrito local.
- Faltaban wishlist, control de cantidades, galería múltiple, especificaciones, orden del catálogo y checkout.
- No existían condiciones claras de demostración para pago, stock, despacho o pedidos.

## Cambios implementados

- Añadidas secciones compartidas de beneficios, preguntas frecuentes y CTAs en todas las páginas; privacidad, términos y checkout usan una versión compacta.
- Amplado el landing de BIOBIO con propuesta de valor, beneficios, productos destacados y asesoría.
- BIOBIO ahora incluye búsqueda en catálogo, filtros, ordenación, favoritos persistentes, carrito con cantidades, galería de tres vistas por producto, especificaciones y checkout de demostración.
- El checkout guarda una confirmación local con referencia de demostración y deja claro que no hay cargo, reserva de stock ni envío real.
- Retirados del índice el lavado de color, la rejilla decorativa, el blur y la sombra del mockup.
- Añadidas dimensiones a las imágenes de los diálogos y eliminados los zoom decorativos de las tarjetas.
- Corregidos los enlaces rotos del índice hacia los assets de marca y el lobby.
- Añadido un CTA editorial al índice de proyectos.

## Verificación realizada

- Generación de los cuatro sitios con sus wrappers de Python.
- `node --check` en los JavaScript modificados.
- Auditoría estática de las 32 páginas: lang, viewport, H1, alt, dimensiones de imágenes, IDs duplicados y controles con etiqueta.
- `git diff --check` y revisión de enlaces locales.

## Pendientes

- Auditoría visual real en 320, 768, 1024 y 1440 px con navegador.
- Auditoría Lighthouse/axe y prueba manual con lector de pantalla y teclado.
- Conectar formularios, newsletter y pedidos con servicios reales antes de uso comercial.
- Para un checkout con pagos reales se necesita un proveedor, backend y credenciales; la implementación actual es deliberadamente una demostración.
