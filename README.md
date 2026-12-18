# 54 ESTUDIO — Portfolio

![54 ESTUDIO](lobby/assets/brand/liv-logo-white.png)

Lobby estático del portfolio de **54 ESTUDIO**. Pieza de bienvenida con la
identidad del estudio y navegación a demos completas, cada una autocontenida
y acreditada al estudio.

## Sitio en vivo

**https://ayeison.github.io/fittyfourteam-portafolio/**

## Estructura

```
index.html                  → lobby (recepción)
assets/brand/               → logos e isotipos (PNG + fallback SVG inline)
assets/style.css, main.js   → estilos y motion del lobby (GSAP por CDN)
demos/atelier-noir/         → demo 3D React (build incluido; fuente en /atelier-noir)
demos/mono/                 → demo SaaS (portada)
demos/casa-luz/             → demo restaurante (portada)
atelier-noir/               → código fuente de la demo ATELIER NOIR
```

Todas las rutas son relativas: funciona igual en `usuario.github.io/repo/`
que en un dominio propio.

## Despliegue en GitHub Pages

El repo ya está configurado: **Pages sirve la rama `gh-pages`**, que contiene
el sitio estático compilado (lobby + demos). Para publicar cambios:

```bash
# 1. Actualizar main con las fuentes
git add . && git commit -m "..." && git push origin main

# 2. Regenerar el sitio estático y refrescar gh-pages
cd atelier-noir && npm install && npm run build && cd ..
rm -rf /tmp/site && mkdir -p /tmp/site
cp -r lobby/* /tmp/site/            # lobby, assets y demos (mono, casa-luz)
rm -rf /tmp/site/demos/atelier-noir
cp -r atelier-noir/dist /tmp/site/demos/atelier-noir
# …y subir el contenido de /tmp/site a la rama gh-pages
```

Alternativa sin build del repo: activar Pages desde **Settings → Pages** con
fuente `main` / root — la raíz ya es un sitio estático válido (la única pieza
con build es la demo 3D, y su `dist/` está commitido dentro de `demos/atelier-noir/`).

## Ejecutar una demo en local

```bash
cd atelier-noir && npm install && npm run dev   # demo 3D
# mono/ y casa-luz/: abrir su index.html directamente
```
