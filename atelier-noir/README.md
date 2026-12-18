# ATELIER NOIR — demo 3D

Landing demostrativa para una maison ficticia. React Three Fiber + GSAP, scroll-driven.
Pieza de portafolio, no una tienda.

## Stack

- React 19 + Vite
- @react-three/fiber + three (prenda procedural, sin assets externos)
- GSAP ScrollTrigger (progreso de scroll → cámara, reveals de texto)
- Sin dependencias de red salvo Google Fonts (Playfair Display, Inter)

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Estructura

- `src/scene/state.js` — refs compartidas (scroll, drag, zoom, puntero)
- `src/scene/CameraRig.jsx` — keyframes de cámara interpolados por progreso de scroll
- `src/scene/GarmentRig.jsx` — prenda procedural (LatheGeometry + desplazamiento de tela), variantes de color
- `src/scene/AtelierScene.jsx` — Canvas, luces de estudio, sombras de contacto
- `src/App.jsx` — secciones editoriales, configurador (arrastrar 360°, zoom con rueda), reveals

## Interacción

- Scroll: la cámara recorre 5 posiciones; las capas del abrigo se abren (p 0.15→0.5)
- Sección "Atelier Fitting": arrastrar rota 360°, la rueda acerca/aleja; al saturar el zoom el scroll de la página continúa
- Selector de variantes: Noir / Ivoire / Cuivre / Ardoise con transición de color animada
