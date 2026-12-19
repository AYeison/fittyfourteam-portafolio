# 54 ESTUDIO — Portfolio

![54 ESTUDIO](lobby/assets/brand/liv-logo-white.png)

Portfolio de demos del equipo **54 ESTUDIO**. Un lobby estático de recepción
con la identidad del estudio (isotipo LiV, paleta `#0D0D0D / #FFFFFF /
#6E7582 / #00D2C4`) y navegación hacia demos completas, cada una
autocontenida y acreditada al estudio.

## Sitio en vivo

**<https://ayeison.github.io/fittyfourteam-portafolio/>** — la raíz es el
**lobby**: recepción con la identidad del estudio y grid de demos.
La demo 3D vive en
[`/demos/atelier-noir/`](https://ayeison.github.io/fittyfourteam-portafolio/demos/atelier-noir/).

## Demos

| Demo | Descripción | Estado | Acento |
| --- | --- | --- | --- |
| [ATELIER NOIR](https://ayeison.github.io/fittyfourteam-portafolio/demos/atelier-noir/) | Moda editorial en 3D: prenda escultórica procedural, scroll-driven y configurador de variantes (R3F + GSAP) | Completa | Cobre `#B87333` |
| [MONO](https://ayeison.github.io/fittyfourteam-portafolio/demos/mono/) | SaaS de productividad, dashboard oscuro | Portada | Menta `#6EE7C8` |
| [CASA LUZ](https://ayeison.github.io/fittyfourteam-portafolio/demos/casa-luz/) | Restaurante de autor, hero con luz baja | Portada | Ámbar `#D9A05B` |

## Estructura del repositorio (rama `main`)

```
lobby/                      → fuente del lobby (index.html + assets/ + demos/)
lobby/assets/brand/         → logos e isotipos LiV (PNG, con fallback SVG inline)
atelier-noir/               → código fuente de la demo ATELIER NOIR (React + Vite)
```

Rama `gh-pages` → el sitio estático que sirve GitHub Pages:

```
index.html                  → lobby
assets/                     → estilos, motion (GSAP por CDN) y marca
demos/atelier-noir/         → build de la demo 3D (dist commitido)
demos/mono/, demos/casa-luz → portadas estáticas
```

Todas las rutas del sitio son relativas: funciona igual en
`usuario.github.io/repo/` que en un dominio propio.

## Despliegue en GitHub Pages

Pages está configurado para servir la rama **`gh-pages`**. Flujo para
publicar cambios:

```bash
# 1. Actualizar main con las fuentes
git add . && git commit -m "..." && git push origin main

# 2. Reconstruir la demo 3D (solo si cambió)
cd atelier-noir && npm install && npm run build && cd ..

# 3. Refrescar gh-pages: lobby + demos estáticas + build de atelier-noir
git checkout -B gh-pages origin/gh-pages
git rm -rf --quiet .
cp -r lobby/index.html lobby/assets .
mkdir -p demos
cp -r lobby/demos/mono lobby/demos/casa-luz demos/
cp -r atelier-noir/dist demos/atelier-noir
touch .nojekyll
git add -A && git commit -m "gh-pages: update" && git push origin gh-pages
```

Alternativa: activar Pages desde **Settings → Pages** con fuente `main` /
root — la carpeta `lobby/` es un sitio estático válido por sí sola (la única
pieza con build es la demo 3D, y su `dist/` está commitido en
`demos/atelier-noir/` dentro de gh-pages).

## Ejecutar en local

```bash
# Lobby: servir la carpeta como sitio estático
cd lobby && python3 -m http.server 8000   # http://localhost:8000

# Demo 3D ATELIER NOIR
cd atelier-noir && npm install && npm run dev

# mono/ y casa-luz/: abrir su index.html directamente en el navegador
```

## Documentación de proyecto

- [Contexto y arquitectura](docs/CONTEXT.md)
- [Setup y comandos](docs/SETUP.md)
- [Skills registradas](docs/SKILLS.md)
- [Seguimiento del proyecto](docs/PROJECT.md)
- [Guía para agentes](AGENTS.md)

## Créditos

Demos y sitio construidos por **54 ESTUDIO** · 2026
