# Sitios de proyectos — 54 ESTUDIO

Cuatro sitios estáticos completos para BIOBIO Technology, Alexander Franco Art LLC, Gema Henao Hair Stylist y Venezuelan Treats. La interfaz parte de las versiones anteriores de `portfolio/` y conserva su identidad visual: paleta, tipografía, navegación y orden de secciones.

## Sitios incluidos

- **BIOBIO Technology**: portada, catálogo con búsqueda, filtros y orden, wishlist, carrito editable, ficha con galería, checkout de demostración, nosotros, contacto, privacidad, términos, `robots.txt` y `sitemap.xml`.
- **Alexander Franco Art LLC**: portada, biografía, galería ampliable, shop con solicitudes de compra, contacto, privacidad, términos, `robots.txt` y `sitemap.xml`.
- **Gema Henao Hair Stylist**: portada, servicios, depilación láser, quiénes somos, galería, consejos, solicitud de cita, privacidad, términos, `robots.txt` y `sitemap.xml`.
- **Venezuelan Treats**: portada, productos, historia, recetas, pedidos, privacidad, términos, `robots.txt` y `sitemap.xml`.

Todos los sitios incluyen metadatos SEO, Open Graph, Twitter Cards, JSON-LD, canonical, imágenes locales, diseño responsive, navegación por teclado, estados de foco, formularios con etiquetas y newsletter.

## Visualizar

En vivo: https://ayeison.github.io/fittyfourteam-portafolio/portfolio/

Local:

```bash
cd portfolio
python3 -m http.server 8080
# http://localhost:8080
```

El índice de `portfolio/` conserva la escena de selección de proyectos con iframes. Cada enlace abre el sitio completo, no una maqueta.

## Generar las páginas

Los HTML son salida de los generadores incluidos en el repo. Desde cada carpeta de sitio:

```bash
cd portfolio/biobio && python3 _build.py
cd ../franco && python3 _build.py
cd ../gema && python3 _build.py
cd ../treats && python3 _build.py
```

Los cuatro wrappers llaman a `portfolio/shared/build.py`, que centraliza headers, footers, SEO, formularios y páginas legales. Requiere Python 3.12 o superior. Las imágenes están en `portfolio/<sitio>/assets/images/`.

## Assets y contenido

- Las fotografías son assets reales de Unsplash descargados localmente; no son ilustraciones CSS ni placeholders.
- La identidad visual se aplica con `portfolio/shared/assets/base.css` y las hojas de estilo de cada sitio.
- Los formularios y la newsletter son frontend: validan en el navegador, pero no envían datos a un servidor. Antes de una publicación comercial hay que conectar un servicio de correo, reservas o pedidos y actualizar las políticas si corresponde.
- Los datos comerciales son contenido de portafolio. Verifica teléfonos, ubicación, precios, disponibilidad y textos antes de usarlos como sitio de un negocio real.

## Auditoría y alcance del ecommerce

Consulta [AUDIT.md](AUDIT.md) para los hallazgos de responsive, accesibilidad, diseño y unslop. El checkout de BIOBIO es una demostración local: no procesa pagos, no reserva stock y no envía pedidos reales.

## Accesibilidad y motion

La base común incluye skip link, etiquetas de formularios, `aria-live`, foco visible, objetivos táctiles, diálogo nativo para galerías y respeto por `prefers-reduced-motion`. Las animaciones son breves y no hay bucles decorativos.
