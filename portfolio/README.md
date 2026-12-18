# Recreaciones de proyectos — 54 ESTUDIO

Recreación estática (HTML5 + CSS3 + JS vanilla, sin backend) de cuatro proyectos web antiguos, a partir de capturas de pantalla. **No son clones pixel-perfect**: se prioriza estilo, estructura, jerarquía visual, navegación y tono.

## Cómo visualizar

Opción 1 (en vivo): https://ayeison.github.io/fittyfourteam-portafolio/portfolio/

Opción 2 (local): abrir `index.html` con cualquier servidor estático, p. ej.:

```bash
cd portfolio
python3 -m http.server 8080
# → http://localhost:8080
```

(Se necesita servidor porque los mockups cargan los sitios con `iframe`.)

## Estructura

```
portfolio/
├── index.html            ← página principal: carrusel de proyectos con mockups
├── assets/               ← CSS y JS del carrusel (paleta 54 ESTUDIO)
├── biobio/               ← BIOBIO Technology (tienda de tecnología)
│   ├── index.html tienda.html producto.html nosotros.html contacto.html
│   └── assets/           ← style.css + app.js (tema claro/oscuro, carrito demo, filtros)
├── franco/               ← Alexander Franco Art LLC (portafolio de artista)
│   ├── index.html gallery.html shop.html about.html contact.html
│   └── assets/
├── gema/                 ← Gema Henao Hair Stylist (salón de belleza)
│   ├── index.html servicios.html depilacion-laser.html quienes-somos.html
│   ├── galeria.html consejos.html contactanos.html
│   └── assets/
├── treats/               ← Venezuelan Treats (dulces venezolanos)
│   ├── index.html productos.html quienes-somos.html recetas.html contactanos.html
│   └── assets/
└── README.md
```

Los `_build.py` son los generadores usados para crear las páginas (no se necesitan en runtime); quedan en el repo para regenerarlas tras editar textos.

## La escena de proyectos (`index.html`)

Inspirada en las páginas de selección de personaje de Genshin Impact:

- **Riel vertical** (horizontal en móvil) con los 4 proyectos; el activo se marca con su color de acento.
- **Escenario único**: información (nombre con entrada enmascarada, tag, descripción, CTA) + mockup de dispositivo con el sitio real en vivo.
- **Cada proyecto tiene acento propio** (azul BIOBIO, naranja Franco, dorado Gema, rosa Treats) que tiñe bordes, controles y un lavado sutil del fondo.
- **Navegación**: flechas ‹ › (abajo a la derecha), riel, teclado (← →) y enlace directo `?proyecto=N`.
- **Dentro del mockup**: cambio entre **desktop / tablet / móvil** y entre las **páginas internas** del proyecto.
- El iframe se recicla: solo carga el proyecto que se visita (los ya visitados quedan en caché del navegador).

## Supuestos documentados

General:
- No hay assets originales: todas las imágenes se reemplazaron por **degradados CSS e ilustraciones SVG inline**.
- Los formularios son de demostración (no envían nada; muestran confirmación simulada).
- Teléfonos/correos no visibles en las capturas se marcan como *(supuesto)*.

**BIOBIO Technology** (referencias: home y tienda en modo oscuro y claro)
- Precios en CLP tomados de las capturas ($15.900, $17.900, etc.).
- Categorías del sidebar copiadas de la captura; las que no aparecen mapean a "otros" en el filtro.
- Dirección, horarios y correo inventados y marcados como supuesto.
- El toggle claro/oscuro persiste en `localStorage` (la original persistía en WordPress).

**Alexander Franco Art LLC** (referencia: home)
- Hero recreado con escena CSS (caballete + pintor) porque el original usaba un video.
- Páginas Gallery/Shop/About/Contact deducidas del menú "About me / My Gallery / Contact me".
- Teléfono (702) 526-4016 visible en la captura.

**Gema Henao Hair Stylist** (referencias: home con cita y sección "Resultados")
- Cita de Audrey Hepburn, teléfono (972) 363-6191 y nav copiados de las capturas.
- Página "Login" del menú original omitida (requeriría backend); el resto del menú está completo.
- Precios de servicios y zonas de láser: supuestos, marcados como tales.

**Venezuelan Treats** (referencia: home Shopify)
- Eslogan, teléfono (469) 662-5141 y nav copiados de la captura.
- El selector EN/ES de la original se dejó como enlace estático (sin contenido traducido disponible).
- Productos y recetas: ejemplos coherentes con dulces venezolanos, marcados como ejemplo.

## Acreditación

Recreaciones realizadas por **54 ESTUDIO** como piezas de demostración de capacidad. Cada pie de página lo indica.
