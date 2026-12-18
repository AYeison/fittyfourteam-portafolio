# Generador Alexander Franco Art LLC (recreación estática)
HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title} — Alexander Franco Art LLC</title>
<meta name="description" content="Alexander Franco Art LLC — artist portfolio and gallery (static recreation)." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&family=Caveat:wght@600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/style.css" />
</head>
<body>
<header class="site-header">
  <a class="logo" href="index.html" aria-label="Alexander Franco Art — home">
    <svg viewBox="0 0 120 40" width="110" height="38" aria-hidden="true">
      <g fill="#fff">
        <path d="M2 18 h20 v6 h-20 z" opacity=".9"/><circle cx="30" cy="21" r="11" fill="#e8853d"/><circle cx="30" cy="21" r="7" fill="#fff"/>
        <path d="M118 18 h-20 v6 h20 z" opacity=".9"/><circle cx="90" cy="21" r="11" fill="#e8853d"/><circle cx="90" cy="21" r="7" fill="#fff"/>
      </g>
    </svg>
  </a>
  <nav class="main-nav" aria-label="Main">
    <a href="about.html"{a_about}>About me</a>
    <a href="gallery.html"{a_gallery}>My Gallery</a>
    <a href="shop.html"{a_shop}>Shop</a>
    <a href="contact.html"{a_contact}>Contact me</a>
  </nav>
  <div class="header-icons">
    <a href="gallery.html" aria-label="Search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></a>
    <a href="shop.html" aria-label="Shop"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M6 7h12l1 14H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg></a>
  </div>
</header>
<div class="top-strip">
  <div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">◎</a></div>
  <a href="tel:+17025264016">(702) 526-4016</a>
</div>
"""
FOOTER = """
<footer class="site-footer">
  <span>© 2021 Alexander Franco Art LLC — static recreation by 54 ESTUDIO</span>
  <nav aria-label="Footer"><a href="about.html">About</a> · <a href="gallery.html">Gallery</a> · <a href="contact.html">Contact</a></nav>
</footer>
<script src="assets/app.js"></script>
</body>
</html>
"""

PAGES = {}

PAGES['index.html'] = dict(title='Art and Inspiration', a='', content="""
<section class="hero">
  <div class="hero-art" aria-hidden="true">
    <div class="canvas-scene">
      <div class="easel"></div>
      <div class="painting p1"></div>
      <div class="painter"></div>
    </div>
  </div>
  <div class="hero-copy">
    <h1>Art and Inspiration</h1>
    <p>Alexander Franco Art LLC</p>
  </div>
  <a class="shop-card" href="shop.html">
    <span class="shop-art"></span>
    <span class="shop-label">Shop</span>
  </a>
</section>
<section class="strip">
  <div>
    <h2>Original work, made by hand</h2>
    <p>Portraits, murals and private commissions from a Las Vegas based artist. Every piece starts as a sketch and ends as a story on canvas.</p>
    <a class="ghost-btn" href="gallery.html">View the gallery</a>
  </div>
</section>
""")

PAGES['about.html'] = dict(title='About me', a='a_about', content="""
<div class="page">
  <h1>About me</h1>
  <div class="about-grid">
    <div class="painting big pv1" role="img" aria-label="The artist at work"></div>
    <div>
      <p class="lead">Alexander Franco is a painter based in Las Vegas. His work moves between classical portraiture and expressive contemporary color.</p>
      <p>From a small studio filled with turpentine and old records, Alexander paints commissioned portraits, gallery pieces and public murals. Each commission begins with a conversation and a pencil sketch, and ends only when the story on the canvas feels true.</p>
      <p><em>Static recreation: biography reconstructed from reference captures.</em></p>
      <a class="ghost-btn" href="contact.html">Commission a piece</a>
    </div>
  </div>
</div>
""")

PAGES['gallery.html'] = dict(title='My Gallery', a='a_gallery', content="""
<div class="page">
  <h1>My Gallery</h1>
  <p class="lead">Selected paintings. Click any piece to ask about availability.</p>
  <div class="gallery-grid">
    <a class="painting pv1" href="contact.html" role="img" aria-label="Retrato en naranja y azul"></a>
    <a class="painting pv2" href="contact.html" role="img" aria-label="Estudio en carmesí"></a>
    <a class="painting pv3" href="contact.html" role="img" aria-label="Figura al óleo"></a>
    <a class="painting pv4" href="contact.html" role="img" aria-label="Paisaje urbano"></a>
    <a class="painting pv5" href="contact.html" role="img" aria-label="Bodegón"></a>
    <a class="painting pv6" href="contact.html" role="img" aria-label="Mural abstracto"></a>
  </div>
</div>
""")

PAGES['shop.html'] = dict(title='Shop', a='a_shop', content="""
<div class="page">
  <h1>Shop</h1>
  <p class="lead">Prints and small originals, shipped from Las Vegas.</p>
  <div class="shop-grid">
    <div class="shop-item"><div class="painting pv2"></div><h3>"Carmine Study" print</h3><span>$120</span><a class="ghost-btn" href="contact.html">Ask to buy</a></div>
    <div class="shop-item"><div class="painting pv4"></div><h3>"Neon Avenue" print</h3><span>$95</span><a class="ghost-btn" href="contact.html">Ask to buy</a></div>
    <div class="shop-item"><div class="painting pv5"></div><h3>"Kitchen Table" original</h3><span>$680</span><a class="ghost-btn" href="contact.html">Ask to buy</a></div>
  </div>
</div>
""")

PAGES['contact.html'] = dict(title='Contact me', a='a_contact', content="""
<div class="page">
  <h1>Contact me</h1>
  <p class="lead">Commissions, exhibits or just to talk about paint — write me.</p>
  <div class="contact-grid">
    <form onsubmit="return false">
      <div class="field"><label for="n">Name</label><input id="n" required /></div>
      <div class="field"><label for="e">Email</label><input id="e" type="email" required /></div>
      <div class="field"><label for="m">Message</label><textarea id="m" rows="5" required></textarea></div>
      <button class="solid-btn" type="submit">Send</button>
    </form>
    <div class="info-card">
      <h3>Studio</h3>
      <p>(702) 526-4016</p>
      <p>Las Vegas, NV</p>
      <p>hola@franco.gallery (assumed)</p>
      <div class="map-ph">STUDIO LOCATION — REFERENCE</div>
    </div>
  </div>
</div>
""")

if __name__ == '__main__':
    for fname, page in PAGES.items():
        attrs = {k: (' class="active"' if k == 'a_%s' % page['a'] else '')
                 for k in ['a_about', 'a_gallery', 'a_shop', 'a_contact']}
        html = HEAD.format(title=page['title'], **attrs) + page['content'] + FOOTER
        open(fname, 'w').write(html)
        print('ok', fname, len(html))
