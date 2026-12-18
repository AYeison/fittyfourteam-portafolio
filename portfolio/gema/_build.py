# Generador de páginas Gema Henao Hair Stylist (recreación estática)
HEAD = """<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title} — Gema Henao Hair Stylist</title>
<meta name="description" content="Gema Henao Hair Stylist — salón de belleza y estética (recreación estática)." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/style.css" />
</head>
<body>
<div class="top-bar">
  <div class="socials"><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="Facebook">f</a></div>
  <a class="phone" href="tel:+19723636191">▣ (972) 363-6191</a>
</div>
<header class="site-header">
  <a class="logo" href="index.html" aria-label="Gema Henao — inicio"><span class="gh">G<span>H</span></span></a>
  <nav class="main-nav" aria-label="Principal">
    <a href="servicios.html"{a_servicios}>Servicios</a>
    <a href="depilacion-laser.html"{a_laser}>Depilación Láser</a>
    <a href="quienes-somos.html"{a_somos}>¿Quiénes somos?</a>
    <a href="contactanos.html"{a_contacto}>Contáctanos</a>
    <a href="galeria.html"{a_galeria}>Galería</a>
    <a href="consejos.html"{a_consejos}>Consejos</a>
  </nav>
  <a class="lang" href="#">🇺🇸 EN</a>
</header>
"""
FOOTER = """
<a class="wa-float" href="#" aria-label="Escríbenos por WhatsApp">✆</a>
<footer class="site-footer">
  <span>© 2021 Gema Henao Hair Stylist — recreación estática de 54 ESTUDIO</span>
  <nav aria-label="Pie"><a href="servicios.html">Servicios</a> · <a href="galeria.html">Galería</a> · <a href="contactanos.html">Contáctanos</a></nav>
</footer>
<script src="assets/app.js"></script>
</body>
</html>
"""

PAGES = {}

PAGES['index.html'] = dict(title='La elegancia es la única belleza', a='', content="""
<section class="hero">
  <div class="hero-inner">
    <blockquote class="quote">
      <p>“ La elegancia es la única belleza que nunca se marchita ”</p>
      <cite>Audrey Hepburn.</cite>
    </blockquote>
    <a class="pill" href="contactanos.html">Haz una cita</a>
  </div>
</section>

<section class="split">
  <div class="split-media">
    <div class="photo-frame">
      <div class="photo art-1" role="img" aria-label="Resultado de tratamiento capilar"></div>
    </div>
  </div>
  <div class="split-copy">
    <h2><mark>Resultados</mark> Fantásticos</h2>
    <p>Gran parte de nuestros trabajos ayudarán a mejorar tu estética y lucir una apariencia rejuvenecida y bella.</p>
    <a class="dark-pill" href="galeria.html">Ver más</a>
  </div>
</section>

<section class="about-band">
  <h2 class="serif-title">Sobre Nosotros</h2>
  <div class="about-grid">
    <div class="photo art-2" role="img" aria-label="Estilista trabajando"></div>
    <div>
      <h3>Gema Henao Hair Stylist</h3>
      <p>Más de una década cuidando el cabello y la piel de nuestras clientas: color, corte, tratamientos y depilación láser con productos de primera línea.</p>
      <a class="dark-pill" href="quienes-somos.html">Conócenos</a>
    </div>
  </div>
</section>
""")

PAGES['servicios.html'] = dict(title='Servicios', a='a_servicios', content="""
<div class="page">
  <h1 class="serif-title">Servicios</h1>
  <p class="lead">Cada servicio incluye diagnóstico personalizado y productos profesionales.</p>
  <div class="service-grid">
    <article class="service"><h3>Corte y peinado</h3><p>Cortes de autor y peinados para toda ocasión.</p><span class="price">desde $35</span></article>
    <article class="service"><h3>Color y mechas</h3><p>Balayage, babylights y color global.</p><span class="price">desde $80</span></article>
    <article class="service"><h3>Tratamientos capilares</h3><p>Keratina, botox capilar y hidratación profunda.</p><span class="price">desde $90</span></article>
    <article class="service"><h3>Uñas y manicure</h3><p>Manicure ruso, gel y acrílico.</p><span class="price">desde $30</span></article>
    <article class="service"><h3>Faciales</h3><p>Limpieza facial profunda y rejuvenecimiento.</p><span class="price">desde $60</span></article>
    <article class="service"><h3>Cejas y pestañas</h3><p>Diseño de cejas, lifting de pestañas.</p><span class="price">desde $25</span></article>
  </div>
  <a class="pill" href="depilacion-laser.html">Ver depilación láser</a>
</div>
""")

PAGES['depilacion-laser.html'] = dict(title='Depilación Láser', a='a_laser', content="""
<div class="page">
  <h1 class="serif-title">Depilación Láser</h1>
  <p class="lead">Tecnología de diodo para todo tipo de piel: resultados visibles desde la tercera sesión.</p>
  <div class="laser-steps">
    <div class="laser-step"><span>01</span><h3>Valoración</h3><p>Evaluamos tu tipo de piel y vello para definir el plan de sesiones.</p></div>
    <div class="laser-step"><span>02</span><h3>Sesión</h3><p>Procedimiento rápido y con refrigeración de la zona tratada.</p></div>
    <div class="laser-step"><span>03</span><h3>Seguimiento</h3><p>Cuidados posteriores y control de avance en cada visita.</p></div>
  </div>
  <div class="laser-zones">
    <h2>Zonas y precios (supuestos)</h2>
    <ul>
      <li><span>Axilas</span><b>$45 / sesión</b></li>
      <li><span>Piernas completas</span><b>$150 / sesión</b></li>
      <li><span>Rostro completo</span><b>$70 / sesión</b></li>
      <li><span>Espalda</span><b>$120 / sesión</b></li>
    </ul>
  </div>
  <a class="pill" href="contactanos.html">Agendar valoración</a>
</div>
""")

PAGES['quienes-somos.html'] = dict(title='¿Quiénes somos?', a='a_somos', content="""
<div class="page">
  <h1 class="serif-title">¿Quiénes somos?</h1>
  <div class="about-grid">
    <div class="photo art-3" role="img" aria-label="Interior del salón"></div>
    <div>
      <p class="lead">Gema Henao Hair Stylist nació de la pasión por realzar la belleza natural de cada clienta.</p>
      <p>Dirigido por Gema Henao, estilista con formación internacional, el salón combina técnica, productos premium y un trato cercano. Nuestro equipo se actualiza constantemente en color, tratamientos y tecnología láser.</p>
      <p><em>Recreación estática: textos reconstruidos a partir de capturas del sitio original.</em></p>
    </div>
  </div>
</div>
""")

PAGES['galeria.html'] = dict(title='Galería', a='a_galeria', content="""
<div class="page">
  <h1 class="serif-title">Galería</h1>
  <p class="lead">Una muestra de resultados reales de nuestro salón.</p>
  <div class="gallery-grid">
    <div class="photo art-1" role="img" aria-label="Mechas balayage"></div>
    <div class="photo art-2" role="img" aria-label="Corte y color"></div>
    <div class="photo art-3" role="img" aria-label="Tratamiento facial"></div>
    <div class="photo art-4" role="img" aria-label="Peinado de evento"></div>
    <div class="photo art-5" role="img" aria-label="Manicure"></div>
    <div class="photo art-6" role="img" aria-label="Depilación láser"></div>
  </div>
</div>
""")

PAGES['consejos.html'] = dict(title='Consejos', a='a_consejos', content="""
<div class="page">
  <h1 class="serif-title">Consejos</h1>
  <div class="tips-grid">
    <article class="tip"><h3>Cómo prolongar tu color</h3><p>Lava con agua tibia o fría y usa shampoo sin sulfatos: el color se mantiene hasta 4 semanas más.</p></article>
    <article class="tip"><h3>antes de tu depilación</h3><p>Evita el sol y los exfoliantes 48 horas antes de cada sesión de láser.</p></article>
    <article class="tip"><h3>Hidratación semanal</h3><p>Una mascarilla capilar por semana evita el quiebre, sobre todo con mechas.</p></article>
  </div>
</div>
""")

PAGES['contactanos.html'] = dict(title='Contáctanos', a='a_contacto', content="""
<div class="page">
  <h1 class="serif-title">Contáctanos</h1>
  <p class="lead">Agenda tu cita o resuelve tus dudas: respondemos el mismo día.</p>
  <div class="contact-grid">
    <form onsubmit="return false">
      <div class="field"><label for="n">Nombre</label><input id="n" required /></div>
      <div class="field"><label for="p">Teléfono</label><input id="p" type="tel" required /></div>
      <div class="field"><label for="s">Servicio de interés</label><input id="s" /></div>
      <div class="field"><label for="m">Mensaje</label><textarea id="m" rows="4"></textarea></div>
      <button class="dark-pill" type="submit">Enviar</button>
    </form>
    <div class="info-card">
      <h3>Salón</h3>
      <p>▣ (972) 363-6191</p>
      <p>Horario: lun a sáb, 9:00–19:00 (supuesto)</p>
      <p>Dallas, TX (supuesto)</p>
      <div class="map-ph">UBICACIÓN DE REFERENCIA</div>
    </div>
  </div>
</div>
""")

if __name__ == '__main__':
    for fname, page in PAGES.items():
        attrs = {k: (' class="active"' if k == 'a_%s' % page['a'] else '')
                 for k in ['a_servicios', 'a_laser', 'a_somos', 'a_contacto', 'a_galeria', 'a_consejos']}
        html = HEAD.format(title=page['title'], **attrs) + page['content'] + FOOTER
        open(fname, 'w').write(html)
        print('ok', fname, len(html))
