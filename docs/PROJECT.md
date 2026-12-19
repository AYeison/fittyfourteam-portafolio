# Seguimiento del proyecto

Actualizado: 2026-12-19

## Estado general

- **Lobby:** completo y publicado como recepción del portafolio.
- **ATELIER NOIR:** demo 3D completa con animación ligada al scroll, cámara, prendas procedurales y configurador.
- **Portfolio:** cuatro sitios estáticos completos con generadores compartidos.
- **Documentación:** contexto, setup, skills y seguimiento registrados en `docs/`.

## Tareas

- [x] Revisar estructura, stack y comandos del repositorio.
- [x] Registrar skills de UX/UI, diseño, accesibilidad, motion, GSAP, 3D y canvas.
- [x] Documentar contexto y setup en Markdown dentro del repositorio.
- [x] Crear un tablero de seguimiento del proyecto.
- [x] Validar los enlaces Markdown y compilar ATELIER NOIR con `npm ci && npm run build`.
- [ ] Ejecutar una auditoría de accesibilidad automatizada y manual de los sitios públicos.
- [ ] Revisar y conectar los formularios de portfolio con un servicio real antes de uso comercial.
- [x] Mantener `docs/PROJECT.md` al día con cada cambio relevante.
- [x] Auditar las páginas de `portfolio/` y documentar los hallazgos en `portfolio/AUDIT.md`.
- [x] Ampliar contenido y CTAs, y desarrollar el ecommerce de demostración de BIOBIO.
- [ ] Completar la auditoría visual responsive y WCAG con navegador y lector de pantalla.

## Próxima acción recomendada

Completar la auditoría visual responsive y WCAG de `portfolio/`, y las comprobaciones de setup y accesibilidad de `lobby` y ATELIER NOIR antes de nuevos cambios visuales. Conectar los formularios antes de uso comercial.

## Registro de cambios

### 2026-12-19 — Documentación y registro de skills

- Añadida la guía `AGENTS.md` para agentes.
- Creados `docs/CONTEXT.md`, `docs/SETUP.md`, `docs/SKILLS.md` y `docs/PROJECT.md`.
- Enlazada la documentación desde el `README.md`.

### 2026-12-19 — Skill unslop-anything incorporada

- Añadida la skill `unslop-anything` en `.github/skills/unslop-anything/` para auditoría visual anti-slop de los sitios web.
- Actualizados `AGENTS.md` y `docs/SKILLS.md` para registrarla.
- Ejecutada auditoría inicial sobre `portfolio/`: score 23/24, 3 tells menores detectados (status-dot, template-punctuation, em-dash en aria-labels).

### 2026-12-19 — Correcciones de auditoría de portfolio

- Añadido fallback estático al índice y una ficha genérica de BIOBIO para evitar contenido incorrecto sin JavaScript.
- Añadidos `aria-pressed` y regiones `aria-live` a los filtros del catálogo.
- Retirados los tells visuales y de copy detectados, y corregidos idioma de navegación e dimensiones de imágenes de diálogos.
- Verificado que el detector no reporta hallazgos en `portfolio/`.

### 2026-12-19 — Auditoría de portfolio y ecommerce

- Documentados los hallazgos de responsive, accesibilidad, diseño y unslop en `portfolio/AUDIT.md`.
- Ampliados contenido, FAQs y CTAs en las páginas generadas.
- Añadidos wishlist, galería, cantidades, filtros y checkout de demostración a BIOBIO.
- Retirados efectos decorativos del índice de portfolio.

### 2026-12-19 — Correcciones de despliegue y accesibilidad del PR #6

- Corregidas las rutas del índice para la estructura de `gh-pages`.
- Añadido fallback estático al índice y controles de producto ocultos hasta inicializar JavaScript.
- Completados los estados accesibles de filtros y la limpieza de tells detectados por `unslop-anything`.

### 2026-12-19 — Compactación de productos de la tienda BIOBIO

- Limitadas las imágenes de productos a un formato panorámico `16/9` y una altura máxima de 180 px; en el catálogo se usan filas compactas de 160 px.
- Simplificado el encabezado de `tienda.html` y retirado su bloque editorial para que la página se perciba como una tienda.
- Verificados los generadores, HTML, JavaScript, enlaces locales y el detector `unslop-anything` sin hallazgos.
