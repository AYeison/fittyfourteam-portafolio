# Generador Venezuelan Treats (recreación estática)
HEAD = """<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title} — Venezuelan Treats</title>
<meta name="description" content="Venezuelan Treats — el mejor dulce venezolano para ti (recreación estática)." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Pacifico&family=Baloo+2:wght@400;600;800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/style.css" />
</head>
<body>
<div class="top-strip">
  <div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">◎</a></div>
  <a href="tel:+14696625141">Telefono (469) 662-5141</a>
</div>
<header class="site-header">
  <a class="logo" href="index.html" aria-label="Venezuelan Treats — inicio">
    <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
      <circle cx="32" cy="30" r="24" fill="#e8637e"/>
      <circle cx="32" cy="30" r="17" fill="#f4a7b8"/>
      <rect x="29.5" y="52" width="5" height="10" rx="2.5" fill="#c74e66"/>
    </svg>
    <span class="wordmark">Venezuelan<small>TREATS</small></span>
  </a>
  <nav class="main-nav" aria-label="Principal">
    <a href="quienes-somos.html"{a_somos}>¿Quiénes Somos?</a>
    <a href="productos.html"{a_productos}>Productos</a>
    <a href="contactanos.html"{a_contacto}>Contáctanos</a>
    <a href="recetas.html"{a_recetas}>Recetas</a>
  </nav>
  <div class="header-icons">
    <a href="productos.html" aria-label="Buscar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></a>
    <a href="productos.html" aria-label="Bolsa"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M6 7h12l1 14H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg></a>
  </div>
</header>
"""
FOOTER = """
<a class="wa-float" href="#" aria-label="Escríbenos por WhatsApp">✆</a>
<footer class="site-footer">
  <span>© 2021 Venezuelan Treats — recreación estática de 54 ESTUDIO</span>
  <nav aria-label="Pie"><a href="quienes-somos.html">¿Quiénes somos?</a> · <a href="productos.html">Productos</a> · <a href="recetas.html">Recetas</a></nav>
</footer>
<script src="assets/app.js"></script>
</body>
</html>
"""

PAGES = {}

PAGES['index.html'] = dict(title='Un trocito de Venezuela', a='', content="""
<section class="hero">
  <div class="hero-inner">
    <div class="hero-copy">
      <h1>Disfruta de un trocito de Venezuela, a tu puerta</h1>
      <p>El mejor dulce venezolano para ti.</p>
    </div>
    <a class="buy-card" href="productos.html">Comprar ya</a>
  </div>
</section>
<section class="features">
  <div class="feature"><h3>Hechos a mano</h3><p>Recetas familiares venezolanas, preparadas en pequeños lotes.</p></div>
  <div class="feature"><h3>Entrega local</h3><p>Entregamos en el área metropolitana de Dallas (supuesto).</p></div>
  <div class="feature"><h3>Ingredientes reales</h3><p>Sin conservantes: papelón, leche, coco y mucho cariño.</p></div>
</section>
""")

PAGES['productos.html'] = dict(title='Productos', a='a_productos', content="""
<div class="page">
  <h1>Productos</h1>
  <p class="lead">Dulces tradicionales listos para pedir. (Productos de ejemplo.)</p>
  <div class="product-grid">
    <article class="product"><div class="ph t1"></div><h3>Galletas de polvorosa (docena)</h3><span class="price">$12.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
    <article class="product"><div class="ph t2"></div><h3>Golfeados (6 unidades)</h3><span class="price">$15.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
    <article class="product"><div class="ph t3"></div><h3>Alfajores de coco (docena)</h3><span class="price">$14.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
    <article class="product"><div class="ph t4"></div><h3>Besitos de coco (docena)</h3><span class="price">$13.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
    <article class="product"><div class="ph t5"></div><h3>Dulce de lechosa (vaso)</h3><span class="price">$9.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
    <article class="product"><div class="ph t6"></div><h3>Quesillo completo</h3><span class="price">$25.00</span><a class="buy" href="contactanos.html">Pedir</a></article>
  </div>
</div>
""")

PAGES['quienes-somos.html'] = dict(title='¿Quiénes Somos?', a='a_somos', content="""
<div class="page">
  <h1>¿Quiénes Somos?</h1>
  <div class="story">
    <div class="ph t2 big" role="img" aria-label="Dulces venezolanos"></div>
    <div>
      <p class="lead">Venezuelan Treats nació en una cocina de familia, horando polvorosas para los amigos.</p>
      <p>Lo que empezó como un antojo de casa se volvió una marca: llevamos los dulces que extrañan los venezolanos en Dallas — y los que los demás descubren y no vuelven a soltar.</p>
      <p><em>Recreación estática: historia reconstruida a partir de capturas del sitio original.</em></p>
    </div>
  </div>
</div>
""")

PAGES['recetas.html'] = dict(title='Recetas', a='a_recetas', content="""
<div class="page">
  <h1>Recetas</h1>
  <p class="lead">Para los que cocinan en casa: nuestras recetas favoritas.</p>
  <div class="recipe-grid">
    <article class="recipe"><div class="ph t1"></div><h3>Polvorosas caseras</h3><p>Mantequilla, azúcar y harina. Masa fría, horno suave y paciencia: así se deshacen en la boca.</p></article>
    <article class="recipe"><div class="ph t2"></div><h3>Golfeados de anís</h3><p>Masa dulce con papelón y anís, enrollada y horneada hasta que queden pegajosos.</p></article>
    <article class="recipe"><div class="ph t3"></div><h3>Besitos de coco</h3><p>Coco rallado, azúcar y huevo. Diez minutos de horno y listos.</p></article>
  </div>
</div>
""")

PAGES['contactanos.html'] = dict(title='Contáctanos', a='a_contacto', content="""
<div class="page">
  <h1>Contáctanos</h1>
  <p class="lead">Pedidos con 48 horas de anticipación. Escríbenos también por WhatsApp.</p>
  <div class="contact-grid">
    <form onsubmit="return false">
      <div class="field"><label for="n">Nombre</label><input id="n" required /></div>
      <div class="field"><label for="p">Teléfono</label><input id="p" type="tel" required /></div>
      <div class="field"><label for="m">Tu pedido</label><textarea id="m" rows="4"></textarea></div>
      <button class="buy" type="submit">Enviar pedido</button>
    </form>
    <div class="info-card">
      <h3>Datos</h3>
      <p>Telefono (469) 662-5141</p>
      <p>Entregas: mar–sáb (supuesto)</p>
      <p>Dallas, TX (supuesto)</p>
      <div class="map-ph">UBICACIÓN DE REFERENCIA</div>
    </div>
  </div>
</div>
""")

if __name__ == '__main__':
    for fname, page in PAGES.items():
        attrs = {k: (' class="active"' if k == 'a_%s' % page['a'] else '')
                 for k in ['a_somos', 'a_productos', 'a_contacto', 'a_recetas']}
        html = HEAD.format(title=page['title'], **attrs) + page['content'] + FOOTER
        open(fname, 'w').write(html)
        print('ok', fname, len(html))
