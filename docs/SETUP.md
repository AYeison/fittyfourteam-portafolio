# Setup y comandos

Actualizado: 2026-12-19

## Requisitos

- Git y npm.
- Node.js 20.19+ o 22.12+ para Vite 7.
- Python 3.12 o superior para los generadores de `portfolio/`.

## Lobby

El lobby es un sitio estático; no requiere compilación.

```bash
cd lobby
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Demo ATELIER NOIR

```bash
cd atelier-noir
npm ci
npm run dev
```

Vite expone normalmente la demo en <http://localhost:5173>. Para generar la salida de producción:

```bash
npm run build
```

El resultado se escribe en `atelier-noir/dist/`.

## Sitios de portfolio

Para visualizarlos sin generación:

```bash
cd portfolio
python3 -m http.server 8080
```

Abre <http://localhost:8080>. Para regenerar los HTML después de cambiar el generador o el contenido compartido:

```bash
cd portfolio/biobio && python3 _build.py
cd ../franco && python3 _build.py
cd ../gema && python3 _build.py
cd ../treats && python3 _build.py
```

Revisa `git status` después de generar: los HTML deben reflejar únicamente los cambios intencionados.

## Verificación

```bash
cd atelier-noir && npm run build
cd .. && git diff --check
```

Para accesibilidad y motion, revisa además la navegación por teclado, el foco visible, el contraste, los formularios con etiquetas y `prefers-reduced-motion`.

## Publicación en GitHub Pages

Pages está configurado para servir `gh-pages`. El proceso de publicación completo está descrito en el [README](../README.md#despliegue-en-github-pages). No ejecutes ese flujo como parte de una tarea de documentación o sin una solicitud explícita de despliegue.
