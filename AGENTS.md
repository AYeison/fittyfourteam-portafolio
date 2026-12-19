# Guía para agentes — 54 ESTUDIO

## Antes de trabajar

Lee [docs/CONTEXT.md](docs/CONTEXT.md) para entender la arquitectura y [docs/SETUP.md](docs/SETUP.md) para los comandos del proyecto. Revisa `git status`, la rama y los cambios existentes antes de editar.

## Skills registradas

Carga la skill correspondiente cuando el entorno la expose:

- UX/UI y diseño de interfaces: `frontend-ui-engineering`.
- Accesibilidad: `accessibility` y los criterios de `frontend-ui-engineering`.
- Motion: `motion-design`.
- GSAP: `gsap-core`, `gsap-timeline` y `gsap-scrolltrigger`.
- 3D con Three.js: `threejs-dev-setup`, `threejs-scenes`, `threejs-animation` y `threejs-renderers`.
- Canvas: usa `threejs-renderers` para WebGL, tamaño, pixel ratio y bucle de renderizado; combina `gsap-core` y `motion-design` para animación y `accessibility` para movimiento reducido.
- Auditoría visual anti-slop: `unslop-anything` (incluida en `.github/skills/unslop-anything/`).

El detalle y los criterios de uso están en [docs/SKILLS.md](docs/SKILLS.md). No hace falta instalar dependencias nuevas: el repo ya incluye GSAP, Three.js y React Three Fiber en `atelier-noir/`.

## Reglas del repositorio

- `main` contiene las fuentes; `gh-pages` contiene la salida estática para GitHub Pages.
- Los HTML de `portfolio/` se generan con `portfolio/shared/build.py` y sus wrappers. Edita el generador o la plantilla correspondiente, no el HTML generado a mano.
- Mantén las rutas relativas para que el sitio funcione en GitHub Pages y en un dominio propio.
- Respeta `prefers-reduced-motion`, la navegación por teclado y los estados de foco.
- No despliegues ni modifiques `gh-pages` salvo que el usuario lo pida explícitamente.

## Verificación mínima

- Demo 3D: `cd atelier-noir && npm run build`.
- Sitios de portfolio: ejecuta los generadores indicados en [docs/SETUP.md](docs/SETUP.md) y revisa que no haya cambios inesperados.
- Lobby y páginas estáticas: comprueba navegación, enlaces locales y comportamiento responsive.
- Documentación: revisa enlaces Markdown y `git diff --check`.

## Seguimiento

Registra el estado, las decisiones y las próximas acciones en [docs/PROJECT.md](docs/PROJECT.md). Actualízalo cuando cambie el alcance o termines una tarea relevante.
