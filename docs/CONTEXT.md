# Contexto del proyecto

Actualizado: 2026-12-19

## Propósito

Repositorio de portafolio del equipo **54 ESTUDIO**. Reúne un lobby de presentación, una demo editorial 3D y cuatro sitios estáticos de proyectos. El sitio público está en <https://ayeison.github.io/fittyfourteam-portafolio/>.

## Estructura

| Ruta | Contenido | Tecnología |
| --- | --- | --- |
| `lobby/` | Recepción, identidad del estudio y acceso a demos | HTML, CSS y JavaScript estáticos; GSAP por CDN |
| `atelier-noir/` | Demo 3D editorial con configurador de prenda | React 19, Vite, React Three Fiber, Three.js y GSAP |
| `portfolio/` | BIOBIO, Alexander Franco, Gema Henao y Venezuelan Treats | HTML generado con Python y assets estáticos |
| `docs/` | Contexto, setup, skills y seguimiento del proyecto | Markdown |

## Decisiones de arquitectura

- Las rutas internas son relativas para funcionar en `usuario.github.io/repo/` y en dominios propios.
- `main` es la fuente del proyecto. `gh-pages` es la salida que sirve GitHub Pages.
- La demo 3D se genera con `npm run build`; su salida se publica en `demos/atelier-noir/` dentro de `gh-pages`.
- Los HTML de `portfolio/` son salida de `portfolio/shared/build.py` y de los `_build.py` de cada sitio. El contenido compartido, SEO, formularios y páginas legales se centralizan allí.
- Los formularios de portfolio son frontend: validan en el navegador, pero no envían datos a un servidor.

## Identidad visual y experiencia

La identidad base del lobby usa las paletas `#0D0D0D`, `#FFFFFF`, `#6E7582` y `#00D2C4`. Cada demo conserva su propio acento y dirección visual. Las interfaces deben ser responsivas, legibles y operables por teclado, con foco visible y respeto por `prefers-reduced-motion`.

## Límites de contenido

Antes de usar los sitios de portfolio como servicios reales, verifica teléfonos, ubicaciones, precios, disponibilidad, textos legales y la conexión de formularios con un servicio de correo, reservas o pedidos.
