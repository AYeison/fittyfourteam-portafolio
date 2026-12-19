# Skills registradas del proyecto

Estado: registradas en el repositorio el 2026-12-19 y cargadas para la sesión actual. Las skills se activan según la tarea; no agregan dependencias al proyecto.

## Registro

| Área | Skill | Aplicación en este repositorio |
| --- | --- | --- |
| UX/UI y diseño | `frontend-ui-engineering` | Componentes responsivos, sistema visual, estados de carga, error y vacío, y calidad de interfaz. |
| Accesibilidad | `accessibility` | WCAG 2.2: teclado, foco, etiquetas, contraste, texto alternativo, regiones activas y movimiento reducido. |
| Accesibilidad de interfaces | `frontend-ui-engineering` | Base WCAG 2.1 AA para componentes y patrones de interacción. |
| Motion | `motion-design` | Tiempos, curvas de easing, jerarquía de capas y microinteracciones. |
| GSAP core | `gsap-core` | Tweens, transforms, easing, stagger y `gsap.matchMedia()`. |
| GSAP timelines | `gsap-timeline` | Secuencias, labels, anidación y control de reproducción. |
| GSAP ScrollTrigger | `gsap-scrolltrigger` | Animación ligada al scroll, scrub, fijación de elementos y liberación de recursos en `atelier-noir/` y `lobby/`. |
| Setup 3D | `threejs-dev-setup` | Importaciones de `three` y `three/addons/`, empaquetador y resolución de módulos. |
| Escenas 3D | `threejs-scenes` | `Scene`, fondo, `Fog` y `FogExp2`. |
| Animación 3D | `threejs-animation` | `AnimationMixer`, clips, actions y keyframe tracks. |
| Renderers y canvas | `threejs-renderers` | `WebGLRenderer`, canvas, pixel ratio, color space, tone mapping y bucle de renderizado. |
| Auditoría visual anti-slop | `unslop-anything` | Detecta y corrige UI con aspecto de generada por AI en sitios web. Incluye en `.github/skills/unslop-anything/`. Comandos: `review`, `treat`, `style`, `scan`, `chart`, `follow-up`. |

## Canvas

No hay una skill de catálogo específica para Canvas 2D. La cobertura del proyecto se resuelve así:

- Canvas WebGL de React Three Fiber: `threejs-renderers`.
- Animación de estado o propiedades de canvas: `gsap-core` y `motion-design`.
- Accesibilidad de la experiencia animada: `accessibility`.

## Uso obligatorio al cambiar código

1. UI o componentes: carga `frontend-ui-engineering`.
2. Accesibilidad: carga `accessibility` y aplica sus comprobaciones manuales.
3. Animación: carga `motion-design` y la skill de GSAP correspondiente.
4. Three.js o canvas WebGL: carga `threejs-dev-setup` y `threejs-renderers`; usa las otras skills 3D según el problema.
5. Auditoría visual de sitios: carga `unslop-anything` y ejecuta `scan` o `review` sobre las páginas modificadas.
6. Después de implementar, ejecuta las comprobaciones del proyecto y documenta las que no pudiste ejecutar.
