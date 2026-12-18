# Generador de páginas BIOBIO: header/footer compartidos, contenido por página
HEAD = """<!doctype html>
<html lang="es" data-theme="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title} — BIOBIO Technology</title>
<meta name="description" content="BIOBIO Technology Service Computacional — tienda de tecnología y accesorios (recreación estática)." />
<link rel="stylesheet" href="assets/style.css" />
</head>
<body>
<header class="site-header">
  <a class="logo" href="index.html">
    <span class="mark">B</span>
    <span>Biobio<small>Technology Service</small></span>
  </a>
  <nav class="main-nav" aria-label="Principal">
    <a href="tienda.html"{a_tienda}>Tienda</a>
    <a href="producto.html"{a_producto}>Productos</a>
    <a href="nosotros.html"{a_nosotros}>Nosotros</a>
    <a href="contacto.html"{a_contacto}>Contacto</a>
  </nav>
  <form class="search" role="search" onsubmit="return false">
    <input type="search" placeholder="¿Qué estás buscando?" aria-label="Buscar" />
    <button aria-label="Buscar">⌕</button>
  </form>
  <div class="header-actions">
    <button class="theme-toggle" aria-label="Cambiar tema claro/oscuro"></button>
    <a class="cart" href="#" aria-label="Carrito de compras">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2 3h3l3 13h11l3-9H6"/></svg>
      <span class="badge">0</span>
    </a>
  </div>
</header>
"""
FOOTER = """
<footer class="site-footer">
  <span>© 2021 BIOBIO Technology Service Computacional — recreación estática de 54 ESTUDIO</span>
  <span><a href="nosotros.html">Nosotros</a> · <a href="contacto.html">Contacto</a></span>
</footer>
<script src="assets/app.js"></script>
</body>
</html>
"""

ICONS = {
 'mouse': '<svg viewBox="0 0 64 64" fill="none"><rect x="18" y="10" width="28" height="44" rx="14" fill="#5f8a96"/><line x1="32" y1="16" x2="32" y2="26" stroke="#22303a" stroke-width="3"/><rect x="24" y="4" width="16" height="8" rx="3" fill="#8fb7c2"/></svg>',
 'headphones': '<svg viewBox="0 0 64 64" fill="none"><path d="M12 40V32a20 20 0 0 1 40 0v8" stroke="#e58fb1" stroke-width="6" stroke-linecap="round"/><rect x="8" y="38" width="12" height="18" rx="6" fill="#f4a7c3"/><rect x="44" y="38" width="12" height="18" rx="6" fill="#f4a7c3"/><circle cx="22" cy="22" r="4" fill="#f2b8cd"/><circle cx="42" cy="22" r="4" fill="#f2b8cd"/></svg>',
 'bulb_sq': '<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="14" width="40" height="40" rx="6" fill="#f4f6f7" stroke="#c9d4da" stroke-width="2"/><rect x="20" y="22" width="24" height="24" fill="#eef4f6" stroke="#c9d4da"/><rect x="26" y="56" width="12" height="6" fill="#c9d4da"/></svg>',
 'bulb_rd': '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" fill="#f4f6f7" stroke="#c9d4da" stroke-width="2"/><circle cx="32" cy="32" r="12" fill="#eef4f6" stroke="#c9d4da"/><rect x="26" y="56" width="12" height="6" fill="#c9d4da"/></svg>',
 'keyboard': '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="20" width="52" height="24" rx="4" fill="#2b2f33"/><g fill="#8a9199"><rect x="11" y="25" width="5" height="5"/><rect x="19" y="25" width="5" height="5"/><rect x="27" y="25" width="5" height="5"/><rect x="35" y="25" width="5" height="5"/><rect x="43" y="25" width="5" height="5"/><rect x="11" y="33" width="29" height="5"/><rect x="43" y="33" width="10" height="5"/></g></svg>',
 'combo': '<svg viewBox="0 0 64 64" fill="none"><rect x="4" y="24" width="38" height="18" rx="3" fill="#2b2f33"/><g fill="#8a9199"><rect x="8" y="28" width="4" height="4"/><rect x="14" y="28" width="4" height="4"/><rect x="20" y="28" width="4" height="4"/><rect x="26" y="28" width="12" height="4"/><rect x="8" y="34" width="20" height="4"/><rect x="30" y="34" width="8" height="4"/></g><rect x="46" y="22" width="14" height="22" rx="7" fill="#5f8a96"/></svg>',
 'mousepad': '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="16" width="44" height="32" rx="4" fill="#22262a"/><ellipse cx="32" cy="32" rx="14" ry="10" fill="#15181b"/><text x="32" y="36" text-anchor="middle" font-size="9" fill="#9aa7ad" font-family="Arial">Ultra</text></svg>',
 'printer': '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="24" width="44" height="20" rx="4" fill="#2b2f33"/><rect x="16" y="14" width="24" height="10" fill="#f4f6f7"/><rect x="20" y="44" width="24" height="8" fill="#f4f6f7"/><circle cx="46" cy="34" r="3" fill="#21b06e"/></svg>',
}

PRODUCTS = [
 dict(id='mouse-gaming', icon='mouse', cat='mouse', price=15900, off='11% de rebaja', name='Mouse wifi gaming ultra sonico solo para pros'),
 dict(id='audifonos-monster', icon='headphones', cat='audifonos', price=17900, off='10% de rebaja', name='Audífonos monster RGB con orejas de gato'),
 dict(id='foco-24-fria', icon='bulb_sq', cat='focos', price=5900, off='34% de rebaja', name='Foco 24w luz fria sobrepuesto cuadrado'),
 dict(id='foco-18-fria', icon='bulb_rd', cat='focos', price=6900, off='', name='Foco 18w luz fria sobrepuesto redondo', soldout=True),
 dict(id='foco-12-fria', icon='bulb_sq', cat='focos', price=4900, off='', name='Foco 12w luz fria sobrepuesto cuadrado'),
 dict(id='foco-6-fria', icon='bulb_sq', cat='focos', price=3900, off='', name='Foco 6w luz fria sobrepuesto cuadrado'),
 dict(id='foco-6-calida', icon='bulb_sq', cat='focos', price=3900, off='', name='Foco 6w luz calida sobrepuesto cuadrado'),
 dict(id='mousepad-ultra', icon='mousepad', cat='accesorios', price=6900, off='', name='Mouse pad Ultra'),
 dict(id='combo-slim', icon='combo', cat='gamer', price=17900, off='', name='Combo teclado y mouse inalámbrico Slim 8500X mlab'),
 dict(id='teclado-k100u', icon='keyboard', cat='accesorios', price=8900, off='', name='Teclado de escritorio UT-K100U'),
 dict(id='teclado-inalambrico', icon='keyboard', cat='accesorios', price=7900, off='', name='Teclado inalámbrico compacto', soldout=True),
 dict(id='impresora-termica', icon='printer', cat='impresoras', price=45900, off='', name='Impresora térmica de recibos 80mm', soldout=True),
]

def clp(n):
    return '$' + f'{n:,}'.replace(',', '.')

def product_card(p):
    sold = '<span class="flag-soldout">AGOTADO</span>' if p.get('soldout') else ''
    off = f'<span class="off">{p["off"]}</span>' if p['off'] else ''
    note = '<span class="stock-note">Agotado temporalmente</span>' if p.get('soldout') else ''
    btn = f'<a class="add" href="producto.html?id={p["id"]}">Añadir</a>' if not p.get('soldout') else '<button class="add" disabled>Añadir</button>'
    return ('<article class="product" data-price="%d" data-cat="%s">'
            '<div class="ph">%s%s</div>'
            '<div class="body">'
            '<span class="price">%s</span>'
            '%s'
            '<p class="desc">%s</p>'
            '%s'
            '%s'
            '</div></article>') % (p['price'], p['cat'], sold, ICONS[p['icon']],
                                   clp(p['price']), off, p['name'], note, btn)

def card_grid():
    return '<div class="product-grid">\n' + '\n'.join(product_card(p) for p in PRODUCTS) + '\n</div>'

CATEGORIES = ['Accesorios','Ampolletas','Audífonos','Cámaras de Seguridad','Cámaras IP','Focos','Gamer','Iluminación','Impresoras','Luz Calida','Luz Fría','Mouse']
CAT_MAP = {'Accesorios':'accesorios','Audífonos':'audifonos','Focos':'focos','Gamer':'gamer','Impresoras':'impresoras','Mouse':'mouse'}

def sidebar():
    links = ''.join(
        '<li><a href="#" data-cat-link="%s">%s</a></li>' % (CAT_MAP.get(c, 'otros'), c)
        for c in CATEGORIES)
    return '''<aside class="filters">
  <h3>Precio</h3>
  <form data-price-filter>
    <div class="price-row"><span class="chip">Min</span><input name="min" inputmode="numeric" /></div>
    <div class="price-row"><span class="chip">Max</span><input name="max" inputmode="numeric" /></div>
    <button class="filter-btn" type="submit">Filtrar</button>
  </form>
  <h3 style="margin-top:20px">Categorías</h3>
  <ul class="cat-list">''' + links + '''</ul>
</aside>'''

PAGES = {}

PAGES['index.html'] = dict(title='Consigue los mejores precios', a='index', content="""
<section class="hero">
  <span class="hero-blob" aria-hidden="true"></span>
  <div class="hero-copy">
    <h1>Consigue los mejores precios</h1>
    <p>En la compra de accesorios</p>
    <a class="btn" href="tienda.html">Explorar</a>
  </div>
  <div class="hero-art" aria-hidden="true">
    <div class="phone">
      <span class="bar"></span>
      <div class="item"><span class="thumb"></span><span>Laptop 14"<span class="price">$70.99</span></span></div>
      <div class="item"><span class="thumb"></span><span>Tarjeta gráfica<span class="price">$30.99</span></span></div>
      <span class="cta">COMPRAR</span>
    </div>
  </div>
</section>
""")

PAGES['tienda.html'] = dict(title='Tienda', a='tienda', content="""
<div class="shop-layout">
  """ + sidebar() + """
  <div>
    <span class="chip">Todos</span>
    """ + card_grid() + """
  </div>
</div>
""")

PAGES['producto.html'] = dict(title='Producto', a='producto', content="""
<div class="product-page">
  <div class="ph">""" + ICONS['mouse'] + """</div>
  <div>
    <h1>Mouse wifi gaming ultra sonico solo para pros</h1>
    <span class="flag-off">11% de rebaja</span>
    <p class="price">$15.900</p>
    <p>Mouse inalámbrico con sensor de alta precisión y conexión wifi de baja latencia, pensado para sesiones largas de juego. Recreación de la ficha del catálogo original.</p>
    <div class="qty-row">
      <input type="number" value="1" min="1" aria-label="Cantidad" />
      <button class="add">Añadir al carrito</button>
    </div>
    <a class="section-cta" style="color:var(--green-soft)" href="tienda.html">← Volver a la tienda</a>
  </div>
</div>
""")

PAGES['nosotros.html'] = dict(title='Nosotros', a='nosotros', content="""
<div class="page">
  <h1>Nosotros</h1>
  <p class="lead">BIOBIO Technology Service Computacional es una tienda de tecnología dedicada a accesorios, iluminación y periféricos con precios accesibles.</p>
  <p>Atendemos tanto compradores particulares como pequeños negocios: focos LED, periféricos gaming, impresoras y accesorios de computación. Nuestro compromiso es el precio justo y el consejo honesto sobre lo que realmente necesitas.</p>
  <p><em>Nota: esta página es una recreación estática; el contenido original no está disponible y fue reconstruido a partir de capturas.</em></p>
  <a class="btn" href="tienda.html">Ver la tienda</a>
</div>
""")

PAGES['contacto.html'] = dict(title='Contacto', a='contacto', content="""
<div class="page">
  <h1>Contacto</h1>
  <p class="lead">Escríbenos por cualquier consulta de stock, precios o garantías.</p>
  <div class="contact-grid">
    <form onsubmit="return false">
      <div class="field"><label for="n">Nombre</label><input id="n" required /></div>
      <div class="field"><label for="m">Correo</label><input id="m" type="email" required /></div>
      <div class="field"><label for="t">Mensaje</label><textarea id="t" rows="5" required></textarea></div>
      <button class="send" type="submit">Enviar</button>
    </form>
    <div class="info-box">
      <h3>Datos de contacto</h3>
      <p>Teléfono: +56 9 1234 5678 (supuesto)</p>
      <p>Horario: lun a sáb, 10:00–19:00 (supuesto)</p>
      <p>Correo: contacto@biobiotechnology.cl (supuesto)</p>
      <div class="map-ph">UBICACIÓN DE REFERENCIA</div>
    </div>
  </div>
</div>
""")

if __name__ == '__main__':
    for fname, page in PAGES.items():
        act = {'a_%s' % page['a']: ' class="active"'}
        attrs = {k: act.get(k, '') for k in ['a_tienda', 'a_producto', 'a_nosotros', 'a_contacto']}
        html = HEAD.format(title=page['title'], **attrs) + page['content'] + FOOTER
        open(fname, 'w').write(html)
        print('ok', fname, len(html))
