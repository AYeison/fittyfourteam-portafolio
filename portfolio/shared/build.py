from __future__ import annotations

import json
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATE = "2026-12-19"
SITE_URL = "https://ayeison.github.io/fittyfourteam-portafolio/portfolio"

SITES = {
    "biobio": {
        "name": "BIOBIO Technology",
        "lang": "es",
        "description": "Tienda de tecnología, periféricos, iluminación y accesorios en Chile",
        "footer": "Tecnología y accesorios para estudio, trabajo y juego",
        "location": "Chile",
        "phone": "",
        "image": "hero-tech.jpg",
        "theme": "#0e1113",
        "schema": "Store",
        "nav": [("index.html", "Inicio"), ("tienda.html", "Tienda"), ("producto.html", "Producto"), ("nosotros.html", "Nosotros"), ("contacto.html", "Contacto")],
    },
    "franco": {
        "name": "Alexander Franco Art LLC",
        "lang": "en",
        "description": "Artist portfolio, original paintings, prints and private commissions in Las Vegas",
        "footer": "Original art, prints and private commissions from Las Vegas",
        "location": "Las Vegas, NV",
        "phone": "+17025264016",
        "phone_label": "(702) 526-4016",
        "image": "hero-art.jpg",
        "theme": "#17120e",
        "schema": "Organization",
        "nav": [("index.html", "Home"), ("about.html", "About me"), ("gallery.html", "My Gallery"), ("shop.html", "Shop"), ("contact.html", "Contact me")],
    },
    "gema": {
        "name": "Gema Henao Hair Stylist",
        "lang": "es",
        "description": "Salón de belleza, cabello, color, tratamientos y depilación láser",
        "footer": "Cabello, color, tratamientos y cuidado personal con atención personalizada",
        "location": "Dallas, TX",
        "phone": "+19723636191",
        "phone_label": "(972) 363-6191",
        "image": "hero-salon.jpg",
        "theme": "#fffdf9",
        "schema": "HairSalon",
        "nav": [("index.html", "Inicio"), ("servicios.html", "Servicios"), ("depilacion-laser.html", "Depilación láser"), ("quienes-somos.html", "Quiénes somos"), ("galeria.html", "Galería"), ("consejos.html", "Consejos"), ("contactanos.html", "Contáctanos")],
    },
    "treats": {
        "name": "Venezuelan Treats",
        "lang": "es",
        "description": "Dulces venezolanos hechos a mano, postres y recetas para pedir en Dallas",
        "footer": "Dulces venezolanos hechos a mano para compartir en casa",
        "location": "Dallas, TX",
        "phone": "+14696625141",
        "phone_label": "(469) 662-5141",
        "image": "hero-sweets.jpg",
        "theme": "#fff7f9",
        "schema": "Bakery",
        "nav": [("index.html", "Inicio"), ("productos.html", "Productos"), ("quienes-somos.html", "Quiénes somos"), ("recetas.html", "Recetas"), ("contactanos.html", "Contáctanos")],
    },
}

ENGAGEMENT = {
    "biobio": {
        "eyebrow": "Compra con información",
        "title": "Elige tecnología con claridad",
        "text": "Compara periféricos, iluminación y accesorios para tu setup. Precios de referencia en CLP y asesoría antes de comprar.",
        "primary": ("tienda.html", "Explorar el catálogo"),
        "secondary": ("contacto.html", "Resolver una duda"),
        "points": [
            ("Precios claros", "Valores de referencia en CLP, sin promesas de descuento."),
            ("Asesoría directa", "Consulta compatibilidad, stock y despacho antes de comprar."),
            ("Demo sin pago", "El checkout de este portafolio no procesa cobros ni pedidos reales."),
        ],
        "faqs": [
            ("¿Los precios están actualizados?", "Son valores de referencia. Confirma precio y disponibilidad antes de una compra real."),
            ("¿Puedo resolver dudas por contacto?", "Sí. Usa el formulario de contacto para consultar un producto o su compatibilidad."),
        ],
        "faq_label": "Preguntas frecuentes",
        "cta_title": "Encuentra tu próximo accesorio",
    },
    "franco": {
        "eyebrow": "From studio to space",
        "title": "Original work, clearly presented",
        "text": "Explore paintings, prints and commissions. Availability and shipping are confirmed directly with the studio.",
        "primary": ("gallery.html", "Explore the gallery"),
        "secondary": ("contact.html", "Start a conversation"),
        "points": [
            ("Original process", "Each commission begins with a conversation and a sketch."),
            ("Clear inquiries", "Include the artwork name when asking about availability."),
            ("Portfolio checkout", "Shop inquiries do not create a paid order or reservation."),
        ],
        "faqs": [
            ("Are artworks available to buy?", "Availability is confirmed directly with the studio before purchase."),
            ("Can I request a commission?", "Yes. Use the contact form to describe the piece you have in mind."),
        ],
        "faq_label": "Frequently asked questions",
        "cta_title": "Find your next piece",
    },
    "gema": {
        "eyebrow": "Cuidado personalizado",
        "title": "Un plan para tu próximo cuidado",
        "text": "Conoce servicios, preparación y seguimiento. La valoración inicial permite definir el tratamiento adecuado.",
        "primary": ("servicios.html", "Ver servicios"),
        "secondary": ("contactanos.html", "Agenda una cita"),
        "points": [
            ("Valoración inicial", "El plan se define según tus necesidades y tipo de cabello o piel."),
            ("Indicaciones claras", "Recibe recomendaciones antes y después de cada servicio."),
            ("Cita por contacto", "El formulario de este portafolio no confirma horarios ni reservas."),
        ],
        "faqs": [
            ("¿Necesito una valoración previa?", "Sí, especialmente para color, treatments y depilación láser."),
            ("¿Cómo agenda una cita?", "Completa el formulario o llama al salón para confirmar disponibilidad."),
        ],
        "faq_label": "Preguntas frecuentes",
        "cta_title": "Agenda tu próximo cuidado",
    },
    "treats": {
        "eyebrow": "Hecho para compartir",
        "title": "Dulces venezolanos para tu mesa",
        "text": "Descubre productos, recetas e historia. Confirma disponibilidad y entrega antes de realizar un pedido.",
        "primary": ("productos.html", "Ver dulces"),
        "secondary": ("contactanos.html", "Hacer un pedido"),
        "points": [
            ("Pequeños lotes", "Preparación artesanal para compartir en casa."),
            ("Recetas incluidas", "Ideas para preparar en casa algunos de los favoritos."),
            ("Pedidos con anticipación", "La entrega local se confirma antes de cada pedido."),
        ],
        "faqs": [
            ("¿Hacen entregas a domicilio?", "Consulta cobertura y condiciones de entrega en Dallas antes de pedir."),
            ("¿Puedo pedir con anticipación?", "Sí. Indica productos, cantidades y fecha deseada en el formulario."),
        ],
        "faq_label": "Preguntas frecuentes",
        "cta_title": "Comparte un trocito de Venezuela",
    },
}


def image(site: str, filename: str, alt: str, class_name: str = "", eager: bool = False) -> str:
    loading = ' loading="eager" fetchpriority="high"' if eager else ' loading="lazy"'
    classes = f' class="{class_name}"' if class_name else ""
    return f'<img src="assets/images/{filename}" alt="{escape(alt)}" width="1000" height="750"{classes}{loading} decoding="async" />'


def logo(site: str) -> str:
    if site == "biobio":
        return '<span class="logo-mark">B</span><span class="logo-text">Biobio<small>Technology Service</small></span>'
    if site == "franco":
        return '<span class="logo-mark franko-mark" aria-hidden="true"></span><span class="logo-text">Alexander Franco<small>Art LLC</small></span>'
    if site == "gema":
        return '<span class="logo-mark serif">GH</span><span class="logo-text">Gema Henao<small>Hair Stylist</small></span>'
    return '<span class="logo-mark treats-mark">VT</span><span class="logo-text">Venezuelan<small>TREATS</small></span>'


def top_strip(site: str) -> str:
    cfg = SITES[site]
    if site == "biobio":
        left = "Tecnología y accesorios"
        right = '<a href="tienda.html">Ver catálogo</a>'
    else:
        left = escape(cfg["location"])
        phone = cfg.get("phone_label", "")
        right = f'<a href="tel:{cfg["phone"]}">{escape(phone)}</a>' if phone else '<a href="contact.html">Contact</a>'
    return f'<div class="top-strip"><div class="container top-strip-inner"><span>{left}</span>{right}</div></div>'


def header(site: str, active: str) -> str:
    cfg = SITES[site]
    english = site == "franco"
    nav_label = "Main" if english else "Principal"
    skip_label = "Skip to content" if english else "Saltar al contenido"
    menu_label = "Open menu" if english else "Abrir menú"
    home_label = "home" if english else "inicio"
    links = []
    for href, label in cfg["nav"]:
        current = ' class="active" aria-current="page"' if href == active else ""
        links.append(f'<a href="{href}"{current}>{escape(label)}</a>')
    if site == "biobio":
        actions = '''<form class="search" role="search" action="tienda.html" method="get">
  <label class="visually-hidden" for="site-search">Buscar productos</label>
  <input id="site-search" name="q" type="search" placeholder="Buscar productos" />
  <button type="submit" aria-label="Buscar">Buscar</button>
</form>
<button class="theme-toggle" type="button" aria-label="Cambiar entre tema claro y oscuro" aria-pressed="false"><span aria-hidden="true"></span></button>
<a class="wishlist-link" href="tienda.html#wishlist" aria-label="Ver lista de deseos">Favoritos <span data-wishlist-count>0</span></a>
<a class="cart-link" href="tienda.html#carrito" aria-label="Ver carrito">Carrito <span data-cart-count>0</span></a>'''
    elif site == "franco":
        actions = '<a class="header-cta" href="contact.html">Commission</a>'
    elif site == "gema":
        actions = '<a class="header-cta" href="contactanos.html">Haz una cita</a>'
    else:
        actions = '<a class="header-cta" href="contactanos.html">Hacer pedido</a>'
    return f'''<a class="skip-link" href="#contenido">{skip_label}</a>
{top_strip(site)}
<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="index.html" aria-label="{escape(cfg['name'])}: {home_label}">{logo(site)}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="{menu_label}"><span></span><span></span><span></span></button>
    <nav class="main-nav" id="site-menu" aria-label="{nav_label}">{''.join(links)}</nav>
    <div class="header-actions">{actions}</div>
  </div>
</header>'''


def newsletter(site: str) -> str:
    if site == "franco":
        title = "Studio notes"
        text = "New work, exhibitions and studio news"
        button = "Subscribe"
        label = "Email address"
    else:
        title = "Newsletter"
        text = "Novedades y recomendaciones, sin spam"
        button = "Suscribirme"
        label = "Correo electrónico"
    return f'''<form class="newsletter" data-newsletter novalidate>
  <h2>{title}</h2><p>{text}</p>
  <label for="newsletter-email">{label}</label>
  <div class="newsletter-row"><input id="newsletter-email" name="email" type="email" autocomplete="email" required /><button class="btn btn-primary" type="submit">{button}</button></div>
  <p class="form-status" data-form-status aria-live="polite"></p>
</form>'''


def footer(site: str) -> str:
    cfg = SITES[site]
    english = site == "franco"
    contact_label = "Contact" if english else "Contacto"
    privacy_label = "Privacy" if english else "Privacidad"
    terms_label = "Terms" if english else "Términos"
    footer_label = "Footer" if english else "Pie de página"
    nav = "".join(f'<a href="{href}">{escape(label)}</a>' for href, label in cfg["nav"][1:])
    phone = f'<a href="tel:{cfg["phone"]}">{escape(cfg["phone_label"])}</a>' if cfg.get("phone") else ""
    return f'''<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand"><a class="logo" href="index.html">{logo(site)}</a><p>{escape(cfg['footer'])}</p></div>
    <nav class="footer-nav" aria-label="{footer_label}">{nav}</nav>
    <div class="footer-contact"><h2>{contact_label}</h2><p>{escape(cfg['location'])}</p>{phone}</div>
    {newsletter(site)}
  </div>
  <div class="container footer-bottom"><span>© <span data-year>2026</span> {escape(cfg['name'])}</span><nav aria-label="Legal"><a href="privacidad.html">{privacy_label}</a><a href="terminos.html">{terms_label}</a></nav></div>
</footer>'''


def contact_form(site: str) -> str:
    if site == "franco":
        fields = '''<div class="field"><label for="contact-name">Name</label><input id="contact-name" name="name" autocomplete="name" required /></div>
  <div class="field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" required /></div>
  <div class="field"><label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="6" required></textarea></div>'''
        button = "Send message"
        note = "This static portfolio validates the form in your browser. Connect an email service before publishing."
    elif site == "gema":
        fields = '''<div class="field"><label for="contact-name">Nombre</label><input id="contact-name" name="name" autocomplete="name" required /></div>
  <div class="field"><label for="contact-phone">Teléfono</label><input id="contact-phone" name="phone" type="tel" autocomplete="tel" required /></div>
  <div class="field"><label for="contact-service">Servicio de interés</label><select id="contact-service" name="service"><option value="">Selecciona un servicio</option><option>Corte y peinado</option><option>Color y mechas</option><option>Tratamientos capilares</option><option>Depilación láser</option><option>Facial</option></select></div>
  <div class="field"><label for="contact-message">Mensaje</label><textarea id="contact-message" name="message" rows="5"></textarea></div>'''
        button = "Solicitar cita"
        note = "Formulario frontend: conéctalo a tu servicio de reservas antes de publicar."
    elif site == "treats":
        fields = '''<div class="field"><label for="contact-name">Nombre</label><input id="contact-name" name="name" autocomplete="name" required /></div>
  <div class="field"><label for="contact-phone">Teléfono</label><input id="contact-phone" name="phone" type="tel" autocomplete="tel" required /></div>
  <div class="field"><label for="contact-message">Tu pedido</label><textarea id="contact-message" name="message" rows="5" required></textarea></div>'''
        button = "Enviar pedido"
        note = "Formulario frontend: conéctalo a tu servicio de pedidos antes de publicar."
    else:
        fields = '''<div class="field"><label for="contact-name">Nombre</label><input id="contact-name" name="name" autocomplete="name" required /></div>
  <div class="field"><label for="contact-email">Correo</label><input id="contact-email" name="email" type="email" autocomplete="email" required /></div>
  <div class="field"><label for="contact-message">Mensaje</label><textarea id="contact-message" name="message" rows="6" required></textarea></div>'''
        button = "Enviar mensaje"
        note = "Formulario frontend: conéctalo a tu servicio de correo antes de publicar."
    return f'''<form class="contact-form" data-contact-form novalidate>
  {fields}
  <button class="btn btn-primary" type="submit">{button}</button>
  <p class="form-note">{note}</p><p class="form-status" data-form-status aria-live="polite"></p>
</form>'''


def head(site: str, title: str, description: str, page: str) -> str:
    cfg = SITES[site]
    canonical = f"{SITE_URL}/{site}/" if page == "index.html" else f"{SITE_URL}/{site}/{page}"
    full_title = f"{title}: {cfg['name']}"
    image_url = f"{SITE_URL}/{site}/assets/images/{cfg['image']}"
    schema = {
        "@context": "https://schema.org",
        "@type": cfg["schema"],
        "name": cfg["name"],
        "url": canonical if page == "index.html" else f"{SITE_URL}/{site}/",
        "description": cfg["description"],
        "image": image_url,
    }
    if cfg.get("phone"):
        schema["telephone"] = cfg["phone"]
    fonts = ""
    if site == "franco":
        fonts = '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&amp;family=Caveat:wght@600&amp;display=swap" rel="stylesheet" />'
    elif site == "gema":
        fonts = '<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600&amp;family=Playfair+Display:wght@500;600&amp;display=swap" rel="stylesheet" />'
    elif site == "treats":
        fonts = '<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700&amp;family=Pacifico&amp;display=swap" rel="stylesheet" />'
    products_script = '<script src="assets/products.js" defer></script>' if site == "biobio" else ""
    return f'''<!doctype html>
<html lang="{cfg['lang']}"{" data-theme=\"dark\"" if site == "biobio" else ""}>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{escape(full_title)}</title>
<meta name="description" content="{escape(description)}" />
<meta name="robots" content="index,follow" />
<link rel="canonical" href="{canonical}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="{cfg['lang']}" />
<meta property="og:site_name" content="{escape(cfg['name'])}" />
<meta property="og:title" content="{escape(full_title)}" />
<meta property="og:description" content="{escape(description)}" />
<meta property="og:url" content="{canonical}" />
<meta property="og:image" content="{image_url}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="{cfg['theme']}" />
{fonts}
<link rel="stylesheet" href="../shared/assets/base.css" />
<link rel="stylesheet" href="assets/style.css" />
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
<script src="../shared/assets/base.js" defer></script>
{products_script}
<script src="assets/app.js" defer></script>
</head>'''


def engagement_section(site: str, filename: str) -> str:
    if site == "biobio" and filename == "tienda.html":
        return ""
    data = ENGAGEMENT[site]
    primary_href, primary_label = data["primary"]
    secondary_href, secondary_label = data["secondary"]
    if filename in {"privacidad.html", "terminos.html", "checkout.html"}:
        return f'''<section class="section engagement-compact" aria-labelledby="engagement-title"><div class="container cta-band"><div><p class="eyebrow">{escape(data['eyebrow'])}</p><h2 id="engagement-title">{escape(data['title'])}</h2><p>{escape(data['text'])}</p></div><div class="actions"><a class="btn btn-primary" href="{primary_href}">{escape(primary_label)}</a><a class="btn btn-secondary" href="{secondary_href}">{escape(secondary_label)}</a></div></div></section>'''
    points = "".join(f'<article><h3>{escape(title)}</h3><p>{escape(text)}</p></article>' for title, text in data["points"])
    faqs = "".join(f'<details class="tip"><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>' for question, answer in data["faqs"])
    return f'''<section class="section engagement-section" aria-labelledby="engagement-title">
<div class="container">
  <div class="section-head"><div><p class="eyebrow">{escape(data['eyebrow'])}</p><h2 id="engagement-title">{escape(data['title'])}</h2><p>{escape(data['text'])}</p></div><a class="text-link" href="{primary_href}">{escape(primary_label)}</a></div>
  <div class="features">{points}</div>
  <details class="engagement-faq"><summary>{escape(data['faq_label'])}</summary><div class="tips-grid">{faqs}</div></details>
  <div class="cta-band"><div><h2>{escape(data['cta_title'])}</h2><p>{escape(data['text'])}</p></div><div class="actions"><a class="btn btn-primary" href="{primary_href}">{escape(primary_label)}</a><a class="btn btn-secondary" href="{secondary_href}">{escape(secondary_label)}</a></div></div>
</div>
</section>'''


def page(site: str, filename: str, title: str, description: str, content: str, active: str = "") -> str:
    return f'''{head(site, title, description, filename)}
<body>
{header(site, active)}
<main id="contenido">
{content}
{engagement_section(site, filename)}
</main>
{footer(site)}
</body>
</html>
'''


def legal_content(site: str, kind: str) -> str:
    cfg = SITES[site]
    if site == "franco":
        if kind == "privacidad":
            body = '''<h1>Privacy policy</h1><p class="lead">How this static portfolio handles information.</p>
<div class="legal-body"><h2>Information you provide</h2><p>The contact form validates your name, email and message in the browser. This static version does not transmit those fields to a server. If an email or booking service is connected later, the provided information will be used only to respond to your request.</p><h2>Local storage</h2><p>This site does not use advertising cookies. It may use browser storage for interface preferences only.</p><h2>Your choices</h2><p>You can contact the studio by phone to request access, correction or deletion of information that has been sent through a connected service.</p><h2>Contact</h2><p>Alexander Franco Art LLC, Las Vegas, NV, <a href="tel:+17025264016">(702) 526-4016</a>.</p></div>'''
        else:
            body = '''<h1>Terms of use</h1><p class="lead">Terms for browsing this artist portfolio.</p>
<div class="legal-body"><h2>Information and availability</h2><p>Artwork, prints, prices and availability are presented as portfolio information and must be confirmed directly with the studio before a purchase or commission.</p><h2>Images</h2><p>Photography is used as representative visual material. Artwork remains the property of its respective owner.</p><h2>Contact requests</h2><p>Sending an inquiry does not reserve an artwork, create a contract or confirm a shipment.</p><h2>Intellectual property</h2><p>The site design and text may not be reused without permission, except for brief quotes with attribution.</p></div>'''
    else:
        if kind == "privacidad":
            body = f'''<h1>Política de privacidad</h1><p class="lead">Información básica sobre el uso de datos en este sitio.</p>
<div class="legal-body"><h2>Responsable</h2><p>{escape(cfg['name'])}, {escape(cfg['location'])}.</p><h2>Datos que proporcionas</h2><p>Los formularios validan nombre, correo o teléfono y mensaje en tu navegador. Esta versión estática no transmite esos campos a un servidor. Si se conecta un servicio de contacto o reservas, los datos se usarán únicamente para responder a tu solicitud.</p><h2>Cookies y almacenamiento local</h2><p>Este sitio no utiliza cookies publicitarias. Puede guardar preferencias de interfaz en el almacenamiento local del navegador.</p><h2>Tus derechos</h2><p>Puedes solicitar acceso, corrección o eliminación de la información mediante los canales de contacto publicados.</p><h2>Actualización</h2><p>Última actualización: {DATE}.</p></div>'''
        else:
            body = f'''<h1>Términos de uso</h1><p class="lead">Condiciones para utilizar este sitio de portafolio.</p>
<div class="legal-body"><h2>Información y disponibilidad</h2><p>Productos, servicios, precios y disponibilidad son información de referencia y deben confirmarse directamente con {escape(cfg['name'])} antes de una compra o reserva.</p><h2>Imágenes</h2><p>Las fotografías son material visual representativo y no sustituyen la verificación del producto o servicio.</p><h2>Solicitudes</h2><p>Enviar un formulario no confirma un pedido, una cita ni un contrato.</p><h2>Propiedad intelectual</h2><p>El diseño y los textos no pueden reutilizarse sin permiso, salvo citas breves con atribución.</p><h2>Actualización</h2><p>Última actualización: {DATE}.</p></div>'''
    return f'<div class="container page legal-page">{body}</div>'


def write_common(site: str, pages: dict[str, tuple[str, str, str, str]]) -> None:
    folder = ROOT / site
    folder.mkdir(parents=True, exist_ok=True)
    for filename, (title, description, content, active) in pages.items():
        (folder / filename).write_text(page(site, filename, title, description, content, active), encoding="utf-8")
    for filename, kind, title in [("privacidad.html", "privacidad", "Política de privacidad"), ("terminos.html", "terminos", "Términos de uso")]:
        if site == "franco":
            title = "Privacy policy" if kind == "privacidad" else "Terms of use"
        content = legal_content(site, kind)
        (folder / filename).write_text(page(site, filename, title, f"{title}: {SITES[site]['name']}", content, filename), encoding="utf-8")
    base = f"{SITE_URL}/{site}"
    (folder / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n", encoding="utf-8")
    all_pages = list(pages) + ["privacidad.html", "terminos.html"]
    urls = []
    for filename in all_pages:
        loc = f"{base}/" if filename == "index.html" else f"{base}/{filename}"
        urls.append(f"  <url><loc>{loc}</loc><lastmod>{DATE}</lastmod></url>")
    (folder / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")


BIOBIO_PRODUCTS = [
    {
        "id": "mouse-gaming", "name": "Mouse inalámbrico gaming", "category": "Accesorios", "price": 15900,
        "image": "mouse.jpg", "images": ["mouse.jpg", "gaming.jpg", "keyboard.jpg"],
        "description": "Mouse inalámbrico con sensor de alta precisión para sesiones de juego y trabajo.",
        "specs": ["Conexión inalámbrica", "Sensor de alta precisión", "Uso de escritorio"],
    },
    {
        "id": "audifonos-monster", "name": "Audífonos Monster RGB", "category": "Audífonos", "price": 17900,
        "image": "headphones.jpg", "images": ["headphones.jpg", "gaming.jpg", "hero-tech.jpg"],
        "description": "Audífonos con conexión inalámbrica y control de audio para escritorio.",
        "specs": ["Conexión inalámbrica", "Control de audio", "Uso de escritorio"],
    },
    {
        "id": "foco-24-fria", "name": "Foco LED 24 W luz fría", "category": "Iluminación", "price": 5900,
        "image": "bulb.jpg", "images": ["bulb.jpg", "hero-tech.jpg", "keyboard.jpg"],
        "description": "Foco LED de luz fría para iluminación de escritorio y espacios de trabajo.",
        "specs": ["LED de 24 W", "Luz fría", "Iluminación de escritorio"],
    },
    {
        "id": "mousepad-ultra", "name": "Mouse pad Ultra", "category": "Accesorios", "price": 6900,
        "image": "keyboard.jpg", "images": ["keyboard.jpg", "mouse.jpg", "gaming.jpg"],
        "description": "Base de escritorio para acompañar tu setup de computación.",
        "specs": ["Base de escritorio", "Para setup de computación"],
    },
    {
        "id": "combo-slim", "name": "Combo teclado y mouse Slim", "category": "Gamer", "price": 17900,
        "image": "gaming.jpg", "images": ["gaming.jpg", "keyboard.jpg", "mouse.jpg"],
        "description": "Combo inalámbrico compacto para escritorio.",
        "specs": ["Teclado y mouse", "Conexión inalámbrica", "Formato compacto"],
    },
    {
        "id": "teclado-k100u", "name": "Teclado de escritorio K100U", "category": "Accesorios", "price": 8900,
        "image": "keyboard.jpg", "images": ["keyboard.jpg", "mouse.jpg", "hero-tech.jpg"],
        "description": "Teclado de escritorio compacto y resistente.",
        "specs": ["Formato compacto", "Uso de escritorio", "Accesorio de computación"],
    },
]


def clp(value: int) -> str:
    return "$" + f"{value:,}".replace(",", ".")


def biobio_product_card(product: dict) -> str:
    search = " ".join([product["name"], product["category"], product["description"], *product.get("specs", [])]).lower()
    return f'''<article class="product-card" data-product-card data-id="{product['id']}" data-category="{escape(product['category'])}" data-price="{product['price']}" data-search="{escape(search)}">
  <a href="producto.html?id={product['id']}" class="product-image">{image('biobio', product['image'], product['name'])}</a>
  <div class="product-body"><p class="eyebrow">{escape(product['category'])}</p><h2><a href="producto.html?id={product['id']}">{escape(product['name'])}</a></h2><p class="price">{clp(product['price'])}</p><div class="product-actions"><button class="btn btn-primary" type="button" data-add-product="{product['id']}">Añadir al carrito</button><button class="btn btn-secondary wishlist-toggle" type="button" data-wishlist-toggle="{product['id']}" aria-pressed="false" aria-label="Guardar {escape(product['name'])} en favoritos">Favorito</button></div><a class="text-link" href="producto.html?id={product['id']}">Ver detalle y galería</a></div>
</article>'''


def biobio_gallery(product: dict) -> str:
    images = product.get("images") or [product["image"]]
    thumbnails = "".join(
        f'<button class="product-thumbnail" type="button" data-gallery-image="assets/images/{escape(filename)}" data-gallery-alt="{escape(product["name"])}" aria-label="Ver imagen {index} de {escape(product["name"])}" aria-pressed="{str(index == 1).lower()}"><img src="assets/images/{escape(filename)}" alt="" width="1000" height="750" loading="lazy" decoding="async" /></button>'
        for index, filename in enumerate(images, 1)
    )
    return f'''<div class="product-gallery"><div class="product-page-image" data-product-image>{image('biobio', product['image'], product['name'], '', True)}</div><div class="product-thumbnails" data-product-thumbnails role="group" aria-label="Galería del producto">{thumbnails}</div></div>'''


def biobio_pages() -> dict[str, tuple[str, str, str, str]]:
    cards = "\n".join(biobio_product_card(product) for product in BIOBIO_PRODUCTS)
    categories = sorted({product["category"] for product in BIOBIO_PRODUCTS})
    category_buttons = '<button type="button" data-category="" class="active" aria-pressed="true">Todos</button>' + "".join(
        f'<button type="button" data-category="{escape(category)}" aria-pressed="false">{escape(category)}</button>'
        for category in categories
    )
    home = f'''<section class="hero biobio-hero"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow">Tecnología para tu día a día</p><h1>Completa tu setup con productos elegidos con intención</h1><p class="lead">Periféricos, iluminación y accesorios con precios de referencia en CLP, galería de productos y asesoría directa.</p><div class="actions"><a class="btn btn-primary" href="tienda.html">Explorar la tienda</a><a class="btn btn-secondary" href="contacto.html">Solicitar asesoría</a></div></div><div class="hero-media">{image('biobio', 'hero-tech.jpg', 'Notebook sobre un escritorio de madera', 'hero-image', True)}</div></div></section>
<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Compra informada</p><h2>Más que una ficha de producto</h2></div></div><div class="features"><article><h3>Compara con calma</h3><p>Busca por nombre, categoría y rango de precio para encontrar una opción relevante.</p></article><article><h3>Revisa antes de comprar</h3><p>Cada ficha incluye galería, especificaciones de referencia y condiciones de demostración.</p></article><article><h3>Guarda tus favoritas</h3><p>Usa la lista de deseos y el carrito local para organizar tu selección.</p></article></div></div></section>
<section class="section section-muted"><div class="container"><div class="section-head"><div><p class="eyebrow">Selección de la tienda</p><h2>Productos para completar tu setup</h2></div><a class="text-link" href="tienda.html">Ver todos los productos</a></div><div class="product-grid">{cards}</div></div></section>
<section class="section"><div class="container split-panel"><div>{image('biobio', 'gaming.jpg', 'Setup de tecnología sobre un escritorio')}</div><div><p class="eyebrow">Asesoría antes de comprar</p><h2>¿No sabes qué periférico necesitas?</h2><p>Cuéntanos cómo lo vas a usar y te orientamos sobre opciones, compatibilidad y disponibilidad.</p><a class="btn btn-primary" href="contacto.html">Solicitar asesoría</a></div></div></section>'''
    store = f'''<div class="container page store-page"><div class="page-head"><p class="eyebrow">Catálogo</p><h1>Catálogo de productos</h1><p class="lead">Busca, filtra y compara periféricos, iluminación y accesorios con precios en CLP.</p></div><div class="shop-layout"><aside class="filters" aria-label="Filtros de productos"><form data-price-filter><div class="field"><label for="filter-min">Precio mínimo</label><input id="filter-min" name="min" type="number" min="0" inputmode="numeric" /></div><div class="field"><label for="filter-max">Precio máximo</label><input id="filter-max" name="max" type="number" min="0" inputmode="numeric" /></div><button class="btn btn-secondary" type="submit">Aplicar precio</button></form><h2>Categorías</h2><div class="category-list" role="group" aria-label="Filtrar por categoría">{category_buttons}</div><button class="text-link clear-filters" type="button" data-clear-filters>Limpiar filtros</button></aside><div class="catalog" data-catalog><div class="catalog-toolbar"><p data-result-count aria-live="polite" aria-atomic="true">{len(BIOBIO_PRODUCTS)} productos</p><div class="catalog-tools"><div class="field"><label for="catalog-search">Buscar en catálogo</label><input id="catalog-search" type="search" data-catalog-search placeholder="Nombre o categoría" /></div><div class="field"><label for="sort-products">Ordenar por</label><select id="sort-products" data-sort><option value="relevance">Relevancia</option><option value="price-asc">Precio: menor a mayor</option><option value="price-desc">Precio: mayor a menor</option><option value="name">Nombre</option></select></div></div><a href="#carrito" class="text-link">Ver carrito</a></div><div class="product-grid">{cards}</div><p class="empty-state" data-empty-state aria-live="polite" hidden>No hay productos que coincidan con los filtros.</p></div></div><section class="cart-panel" id="carrito" aria-labelledby="cart-title"><div class="section-head"><div><p class="eyebrow">Tu selección</p><h2 id="cart-title">Carrito</h2></div><p data-cart-total>Total: $0</p></div><div data-cart-items></div><p class="empty-state" data-cart-empty>Todavía no agregaste productos.</p><p class="form-status" data-cart-status aria-live="polite"></p><div class="actions"><a class="btn btn-primary" data-checkout-link href="checkout.html">Ir al checkout de demostración</a><a class="btn btn-secondary" href="#wishlist">Ver favoritos</a></div><p class="form-note">La demostración no procesa pagos, no reserva stock y no envía pedidos.</p></section><section class="cart-panel" id="wishlist" aria-labelledby="wishlist-title"><div class="section-head"><div><p class="eyebrow">Guardados en este navegador</p><h2 id="wishlist-title">Lista de deseos</h2></div><p data-wishlist-count-label>0 productos</p></div><div data-wishlist-items></div><p class="empty-state" data-wishlist-empty>Aún no guardaste productos en favoritos.</p></section></div>'''
    product = f'''<div class="container page"><a class="back-link" href="tienda.html">← Volver a la tienda</a><div class="product-page"><div class="product-gallery"><div class="product-page-image" data-product-image>{image('biobio', 'hero-tech.jpg', 'Accesorios de tecnología BIOBIO', '', True)}</div><div class="product-thumbnails" data-product-thumbnails role="group" aria-label="Galería del producto" hidden></div></div><div class="product-page-copy"><p class="eyebrow" data-product-category>Catálogo</p><h1 data-product-name>Selecciona un producto</h1><p class="price" data-product-price>Precios en CLP</p><p data-product-description>Elige un producto desde la tienda para ver su ficha, precio y disponibilidad.</p><ul class="product-specs" data-product-specs hidden></ul><div class="product-buy-row"><div class="field quantity-field" data-product-quantity-field hidden><label for="product-quantity">Cantidad</label><input id="product-quantity" type="number" min="1" max="99" value="1" inputmode="numeric" data-product-quantity /></div><button class="btn btn-primary" type="button" data-add-product="mouse-gaming" data-product-add hidden>Añadir al carrito</button><button class="btn btn-secondary" type="button" data-product-wishlist data-wishlist-toggle="mouse-gaming" aria-pressed="false" hidden>Guardar en favoritos</button></div><p class="form-status" data-cart-status aria-live="polite"></p><p class="form-note">Imágenes representativas y especificaciones de referencia. Stock, despacho y precio final se confirmarán antes de una compra real.</p></div></div></div>'''
    about = f'''<div class="container page"><div class="page-head"><p class="eyebrow">BIOBIO Technology</p><h1>Asesoría para comprar mejor</h1><p class="lead">Una tienda de tecnología dedicada a accesorios, iluminación y periféricos, con información clara y atención directa.</p></div><div class="split-panel"><div>{image('biobio', 'gaming.jpg', 'Setup de tecnología sobre un escritorio')}</div><div><h2>Consejo directo, compra informada</h2><p>Atendemos compradores particulares y pequeños negocios con periféricos gaming, iluminación y accesorios de computación.</p><p>Nuestro objetivo es que encuentres el producto que realmente necesitas, con precios de referencia y consulta antes de comprar.</p><a class="btn btn-primary" href="tienda.html">Ver la tienda</a></div></div><div class="features"><article><h3>Catálogo organizado</h3><p>Categorías, búsqueda y filtros para comparar sin ruido.</p></article><article><h3>Decisión informada</h3><p>Especificaciones de referencia y galería para revisar cada opción.</p></article><article><h3>Compra transparente</h3><p>La demo deja claro cuándo un precio, stock o pedido debe confirmarse.</p></article></div></div>'''
    contact = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Contacto</p><h1>Hablemos de tu próximo setup</h1><p class="lead">Consulta por stock, precios, compatibilidad o disponibilidad de despacho.</p></div><div class="contact-grid"><div>{contact_form('biobio')}</div><aside class="info-card"><h2>Datos de contacto</h2><p>Mercado: Chile</p><p>Precios de referencia en CLP</p><p>Horario de atención: consulta por el formulario.</p><a class="text-link" href="tienda.html">Volver al catálogo</a></aside></div></div>'''
    checkout = '''<div class="container page checkout-page"><a class="back-link" href="tienda.html#carrito">← Volver al carrito</a><div class="page-head"><p class="eyebrow">Demostración</p><h1>Checkout de demostración</h1><p class="lead">Completa el formulario para ver el flujo. No se procesará un pago, no se reservará stock y no se enviará un pedido real.</p></div><div class="checkout-layout"><form class="contact-form" data-checkout-form novalidate><div class="field"><label for="checkout-name">Nombre</label><input id="checkout-name" name="name" autocomplete="name" required /></div><div class="field"><label for="checkout-email">Correo</label><input id="checkout-email" name="email" type="email" autocomplete="email" required /></div><div class="field"><label for="checkout-phone">Teléfono</label><input id="checkout-phone" name="phone" type="tel" autocomplete="tel" required /></div><div class="field"><label for="checkout-address">Dirección</label><input id="checkout-address" name="address" autocomplete="street-address" required /></div><div class="field"><label for="checkout-city">Ciudad</label><input id="checkout-city" name="city" autocomplete="address-level2" required /></div><div class="field"><label for="checkout-notes">Notas del pedido</label><textarea id="checkout-notes" name="notes" rows="4"></textarea></div><button class="btn btn-primary" type="submit" data-checkout-submit>Confirmar pedido de demostración</button><p class="form-note">Al confirmar verás una confirmación local de demostración. No habrá cargo ni envío.</p><p class="form-status" data-checkout-status aria-live="polite"></p></form><aside class="info-card checkout-summary"><h2>Resumen del carrito</h2><div data-checkout-items></div><p class="empty-state" data-checkout-empty>Agrega productos antes de continuar.</p><p data-checkout-total>Total: $0</p></aside></div><div class="cta-band checkout-confirmation" data-checkout-confirmation tabindex="-1" hidden></div></div>'''
    return {
        "index.html": ("Tecnología para completar tu setup", "Tienda de tecnología BIOBIO: periféricos, iluminación y accesorios en CLP", home, "index.html"),
        "tienda.html": ("Tienda", "Catálogo BIOBIO con búsqueda, filtros, favoritos, carrito y checkout de demostración", store, "tienda.html"),
        "producto.html": ("Producto", "Ficha de producto BIOBIO con galería, especificaciones y carrito", product, "producto.html"),
        "checkout.html": ("Checkout de demostración", "Flujo de checkout de demostración de BIOBIO, sin pagos ni pedidos reales", checkout, "checkout.html"),
        "nosotros.html": ("Nosotros", "Conoce BIOBIO Technology Service Computacional", about, "nosotros.html"),
        "contacto.html": ("Contacto", "Contacto y consulta de productos BIOBIO Technology", contact, "contacto.html"),
    }


def franco_lightbox() -> str:
    return '''<dialog class="art-dialog" data-art-dialog aria-labelledby="art-dialog-title"><button class="dialog-close" type="button" data-dialog-close aria-label="Close">Close</button><img src="assets/images/gallery-1.jpg" alt="" width="1000" height="750" data-dialog-image /><div><h2 id="art-dialog-title" data-dialog-title>Artwork</h2><p data-dialog-caption></p></div></dialog>'''


def franco_pages() -> dict[str, tuple[str, str, str, str]]:
    gallery = [
        ("gallery-1.jpg", "Abstract painting in warm orange and blue"),
        ("gallery-2.jpg", "Expressive contemporary canvas"),
        ("hero-art.jpg", "Colorful abstract painting with layered brush strokes"),
        ("gallery-3.jpg", "Painting displayed in a studio"),
        ("gallery-4.jpg", "Artwork on view in a gallery"),
        ("studio.jpg", "Artist tools and painting supplies"),
    ]
    gallery_cards = "\n".join(
        f'<button class="gallery-item" type="button" data-lightbox data-image="assets/images/{filename}" data-alt="{escape(alt)}" aria-label="Enlarge: {escape(alt)}">{image("franco", filename, alt)}<span>{escape(alt)}</span></button>'
        for filename, alt in gallery
    )
    home = f'''<section class="hero franco-hero"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow">Alexander Franco Art LLC</p><h1>Art and Inspiration</h1><p class="lead">Original paintings, murals and private commissions from a Las Vegas based artist.</p><div class="actions"><a class="btn btn-primary" href="gallery.html">View the gallery</a><a class="btn btn-secondary" href="contact.html">Commission a piece</a></div></div><div class="hero-media">{image('franco', 'hero-art.jpg', 'Layered abstract painting in orange, yellow and blue', 'hero-image', True)}</div></div></section>
<section class="section"><div class="container split-panel"><div><p class="eyebrow">Original work</p><h2>Made by hand, made to be lived with</h2><p>Portraits, murals and private commissions. Every piece begins as a sketch and ends as a story on canvas.</p><a class="text-link" href="about.html">About the artist</a></div><div class="hero-media">{image('franco', 'studio.jpg', 'Paint brushes and art supplies in the studio')}</div></div></section>
<section class="section section-muted"><div class="container"><div class="section-head"><div><p class="eyebrow">Selected work</p><h2>From the gallery</h2></div><a class="text-link" href="gallery.html">View all work</a></div><div class="gallery-grid franko-featured">{''.join(f'<a class="gallery-item" href="gallery.html">{image("franco", filename, alt)}<span>{escape(alt)}</span></a>' for filename, alt in gallery[:3])}</div></div></section>'''
    about = f'''<div class="container page"><div class="page-head"><p class="eyebrow">About me</p><h1>Alexander Franco</h1><p class="lead">Painter based in Las Vegas, working between portraiture and expressive contemporary color.</p></div><div class="split-panel"><div>{image('franco', 'studio.jpg', 'The artist studio with painting supplies')}</div><div><h2>From a sketch to a finished canvas</h2><p>Each commission begins with a conversation and a pencil sketch. The process moves through color, texture and proportion until the story on the canvas feels true.</p><p>Original work, gallery pieces, murals and private commissions are available through a direct conversation with the studio.</p><a class="btn btn-primary" href="contact.html">Start a commission</a></div></div></div>'''
    gallery_page = f'''<div class="container page"><div class="page-head"><p class="eyebrow">My Gallery</p><h1>Selected paintings</h1><p class="lead">Select an image to see it larger. For availability, write to the studio.</p></div><div class="gallery-grid">{gallery_cards}</div></div>{franco_lightbox()}'''
    shop_items = [("Carmine Study", "gallery-2.jpg", "$120", "Print"), ("Neon Avenue", "hero-art.jpg", "$95", "Print"), ("Kitchen Table", "gallery-1.jpg", "$680", "Original")]
    shop = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Shop</p><h1>Prints and small originals</h1><p class="lead">Prices are reference values. Availability and shipping are confirmed directly with the studio.</p></div><div class="shop-grid">{''.join(f'<article class="shop-item"><a href="contact.html?obra={escape(name)}">{image("franco", filename, name)}</a><h2>{escape(name)}</h2><p>{kind}, <strong>{price}</strong></p><a class="btn btn-secondary" href="contact.html?obra={escape(name)}">Ask to buy</a></article>' for name, filename, price, kind in shop_items)}</div></div>'''
    contact = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Contact me</p><h1>Commissions, exhibits or a conversation about paint</h1><p class="lead">Write to the studio or call (702) 526-4016.</p></div><div class="contact-grid"><div>{contact_form('franco')}</div><aside class="info-card"><h2>Studio</h2><p>Las Vegas, NV</p><p><a href="tel:+17025264016">(702) 526-4016</a></p><p>Inquiries about a specific artwork can include its name in the message.</p></aside></div></div>'''
    return {
        "index.html": ("Art and Inspiration", "Alexander Franco Art LLC: original paintings, gallery and commissions in Las Vegas", home, "index.html"),
        "about.html": ("About me", "About Alexander Franco Art LLC and the studio process", about, "about.html"),
        "gallery.html": ("My Gallery", "Selected paintings and artwork from Alexander Franco Art LLC", gallery_page, "gallery.html"),
        "shop.html": ("Shop", "Art prints and original works from Alexander Franco Art LLC", shop, "shop.html"),
        "contact.html": ("Contact me", "Contact Alexander Franco Art LLC about art, prints and commissions", contact, "contact.html"),
    }


def gema_lightbox() -> str:
    return '''<dialog class="art-dialog" data-art-dialog aria-labelledby="gema-dialog-title"><button class="dialog-close" type="button" data-dialog-close aria-label="Cerrar">Cerrar</button><img src="assets/images/hair.jpg" alt="" width="1000" height="750" data-dialog-image /><div><h2 id="gema-dialog-title" data-dialog-title">Resultado</h2><p data-dialog-caption></p></div></dialog>'''


def gema_pages() -> dict[str, tuple[str, str, str, str]]:
    services = [("Corte y peinado", "hair.jpg", "Cortes y peinados para el día a día o una ocasión especial."), ("Color y mechas", "beauty.jpg", "Color global, balayage y mechas con diagnóstico personalizado."), ("Tratamientos capilares", "styling.jpg", "Hidratación y treatments para cuidar el cabello."), ("Faciales", "facial.jpg", "Limpieza facial y cuidado de la piel."), ("Uñas", "portrait.jpg", "Manicure y esmaltado con acabado cuidado."), ("Cejas y pestañas", "beauty.jpg", "Diseño y acabado para cejas y pestañas.")]
    service_cards = "\n".join(f'<article class="service-card"><a href="contactanos.html?servicio={escape(name)}">{image("gema", filename, name)}</a><div><h2>{escape(name)}</h2><p>{escape(description)}</p><a class="text-link" href="contactanos.html?servicio={escape(name)}">Solicitar cita</a></div></article>' for name, filename, description in services)
    home = f'''<section class="hero gema-hero"><div class="container hero-grid"><div class="hero-copy"><blockquote class="quote"><p>“La elegancia es la única belleza que nunca se marchita”</p><cite>Audrey Hepburn</cite></blockquote><h1>Cuidado personal con atención personalizada</h1><p class="lead">Cabello, color, tratamientos y depilación láser en un espacio pensado para ti.</p><a class="btn btn-primary" href="contactanos.html">Haz una cita</a></div><div class="hero-media">{image('gema', 'hero-salon.jpg', 'Interior luminoso de un salón de belleza', 'hero-image', True)}</div></div></section>
<section class="section"><div class="container split-panel"><div class="photo-frame">{image('gema', 'hair.jpg', 'Resultado de un tratamiento capilar')}</div><div><p class="eyebrow">Resultados</p><h2>Cabello y estética que realzan tu estilo</h2><p>Trabajamos color, corte y tratamientos con una valoración inicial para definir el resultado que buscas.</p><a class="btn btn-secondary" href="galeria.html">Ver galería</a></div></div></section>
<section class="section section-muted"><div class="container split-panel"><div><p class="eyebrow">Sobre nosotros</p><h2>Gema Henao Hair Stylist</h2><p>Cabello, color, corte y cuidado personal con productos profesionales y trato cercano.</p><a class="text-link" href="quienes-somos.html">Conócenos</a></div><div>{image('gema', 'styling.jpg', 'Estilista trabajando en el salón')}</div></div></section>
<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Servicios</p><h2>Elige tu próximo cuidado</h2></div><a class="text-link" href="servicios.html">Ver todos los servicios</a></div><div class="service-grid">{''.join(f'<article class="service-card compact"><h2>{escape(name)}</h2><p>{escape(description)}</p><a class="text-link" href="contactanos.html?servicio={escape(name)}">Solicitar cita</a></article>' for name, _, description in services[:3])}</div></div></section>'''
    services_page = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Servicios</p><h1>Cuidado para cabello, piel y uñas</h1><p class="lead">Cada servicio comienza con una valoración para definir el tratamiento adecuado.</p></div><div class="service-grid">{service_cards}</div><a class="btn btn-primary" href="depilacion-laser.html">Conocer depilación láser</a></div>'''
    laser = '''<div class="container page"><div class="page-head"><p class="eyebrow">Depilación láser</p><h1>Un plan según tu tipo de piel y vello</h1><p class="lead">Valoración inicial, sesiones y seguimiento para definir el proceso.</p></div><div class="laser-steps"><article><span>01</span><h2>Valoración</h2><p>Evaluamos la zona y definimos el plan de sesiones.</p></article><article><span>02</span><h2>Sesión</h2><p>Procedimiento con indicaciones de cuidado antes y después.</p></article><article><span>03</span><h2>Seguimiento</h2><p>Control de avance y recomendaciones en cada visita.</p></article></div><div class="info-card"><h2>Zonas y precios de referencia</h2><ul class="price-list"><li><span>Axilas</span><strong>$45 / sesión</strong></li><li><span>Piernas completas</span><strong>$150 / sesión</strong></li><li><span>Rostro completo</span><strong>$70 / sesión</strong></li><li><span>Espalda</span><strong>$120 / sesión</strong></li></ul><p>Los valores se confirman durante la valoración.</p><a class="btn btn-primary" href="contactanos.html?servicio=Depilación%20láser">Agendar valoración</a></div></div>'''
    about = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Quiénes somos</p><h1>Gema Henao Hair Stylist</h1><p class="lead">Un salón dedicado a realzar la belleza natural de cada clienta.</p></div><div class="split-panel"><div>{image('gema', 'hero-salon.jpg', 'Interior del salón Gema Henao')}</div><div><h2>Técnica, productos y trato cercano</h2><p>El salón combina color, corte, tratamientos y tecnología láser con atención personalizada.</p><p>Consulta los servicios disponibles o agenda una valoración por teléfono o formulario.</p><a class="btn btn-primary" href="contactanos.html">Contáctanos</a></div></div></div>'''
    gallery_items = [("hair.jpg", "Corte y color"), ("beauty.jpg", "Cuidado facial"), ("facial.jpg", "Tratamiento facial"), ("portrait.jpg", "Peinado y estilo"), ("styling.jpg", "Trabajo en el salón"), ("hero-salon.jpg", "Interior del salón")]
    gallery_cards = "\n".join(f'<button class="gallery-item" type="button" data-lightbox data-image="assets/images/{filename}" data-alt="{escape(alt)}" aria-label="Ampliar: {escape(alt)}">{image("gema", filename, alt)}<span>{escape(alt)}</span></button>' for filename, alt in gallery_items)
    gallery = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Galería</p><h1>Una muestra de nuestro trabajo</h1><p class="lead">Selecciona una imagen para ampliarla.</p></div><div class="gallery-grid">{gallery_cards}</div></div>{gema_lightbox()}'''
    tips = '''<div class="container page"><div class="page-head"><p class="eyebrow">Consejos</p><h1>Cuidado entre visitas</h1><p class="lead">Recomendaciones generales; sigue siempre las indicaciones de tu profesional.</p></div><div class="tips-grid"><details class="tip"><summary>Cómo prolongar tu color</summary><p>Lava con agua tibia o fría y utiliza productos específicos para cabello teñido.</p></details><details class="tip"><summary>Antes de tu depilación láser</summary><p>Evita el sol y los exfoliantes según las indicaciones de la sesión.</p></details><details class="tip"><summary>Hidratación semanal</summary><p>Una rutina de hidratación ayuda a cuidar el cabello, especialmente con mechas.</p></details></div></div>'''
    contact = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Contáctanos</p><h1>Agenda tu cita</h1><p class="lead">Llama al (972) 363-6191 o completa el formulario con el servicio que te interesa.</p></div><div class="contact-grid"><div>{contact_form('gema')}</div><aside class="info-card"><h2>Salón</h2><p><a href="tel:+19723636191">(972) 363-6191</a></p><p>Dallas, TX, ubicación de referencia</p><p>Horario: consúltalo al agendar.</p></aside></div></div>'''
    return {
        "index.html": ("La elegancia es la única belleza", "Gema Henao Hair Stylist: cabello, color, treatments y depilación láser", home, "index.html"),
        "servicios.html": ("Servicios", "Servicios de belleza y cuidado personal en Gema Henao Hair Stylist", services_page, "servicios.html"),
        "depilacion-laser.html": ("Depilación láser", "Depilación láser con valoración y seguimiento en Gema Henao", laser, "depilacion-laser.html"),
        "quienes-somos.html": ("Quiénes somos", "Conoce Gema Henao Hair Stylist", about, "quienes-somos.html"),
        "galeria.html": ("Galería", "Galería de resultados y espacios de Gema Henao Hair Stylist", gallery, "galeria.html"),
        "consejos.html": ("Consejos", "Consejos de cuidado capilar y depilación láser", tips, "consejos.html"),
        "contactanos.html": ("Contáctanos", "Agenda una cita en Gema Henao Hair Stylist", contact, "contactanos.html"),
    }


def treats_pages() -> dict[str, tuple[str, str, str, str]]:
    products = [("Galletas de polvorosa (docena)", "cookies.jpg", "$12.00"), ("Golfeados (6 unidades)", "chocolate.jpg", "$15.00"), ("Alfajores de coco (docena)", "dessert.jpg", "$14.00"), ("Besitos de coco (docena)", "brownies.jpg", "$13.00"), ("Dulce de lechosa (vaso)", "hero-sweets.jpg", "$9.00"), ("Quesillo completo", "cake.jpg", "$25.00")]
    product_cards = "\n".join(f'<article class="product-card"><a class="product-image" href="contactanos.html?pedido={escape(name)}">{image("treats", filename, name)}</a><div class="product-body"><h2>{escape(name)}</h2><p class="price">{price}</p><a class="btn btn-primary" href="contactanos.html?pedido={escape(name)}">Pedir</a></div></article>' for name, filename, price in products)
    home = f'''<section class="hero treats-hero"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow">Un trocito de Venezuela</p><h1>Disfruta de un trocito de Venezuela, a tu puerta</h1><p class="lead">Dulces venezolanos hechos a mano para compartir en casa.</p><div class="actions"><a class="btn btn-primary" href="productos.html">Comprar ya</a><a class="btn btn-secondary" href="recetas.html">Ver recetas</a></div></div><div class="hero-media">{image('treats', 'hero-sweets.jpg', 'Postre con salsa de caramelo y helado', 'hero-image', True)}</div></div></section>
<section class="section"><div class="container features"><article><h2>Hechos a mano</h2><p>Recetas familiares preparadas en pequeños lotes.</p></article><article><h2>Entrega local</h2><p>Consulta cobertura y condiciones de entrega en Dallas.</p></article><article><h2>Ingredientes reales</h2><p>Papelón, leche, coco y ingredientes de cocina.</p></article></div></section>
<section class="section section-muted"><div class="container"><div class="section-head"><div><p class="eyebrow">Para compartir</p><h2>Favoritos de la casa</h2></div><a class="text-link" href="productos.html">Ver productos</a></div><div class="product-grid">{''.join(f'<article class="product-card"><a class="product-image" href="productos.html">{image("treats", filename, name)}</a><div class="product-body"><h2>{escape(name)}</h2><p class="price">{price}</p></div></article>' for name, filename, price in products[:3])}</div></div></section>'''
    products_page = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Productos</p><h1>Dulces listos para pedir</h1><p class="lead">Precios de referencia. Confirma disponibilidad y entrega antes de tu pedido.</p></div><div class="product-grid">{product_cards}</div></div>'''
    about = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Quiénes somos</p><h1>Una cocina de familia</h1><p class="lead">Venezuelan Treats lleva los dulces que extrañan los venezolanos a Dallas.</p></div><div class="split-panel"><div>{image('treats', 'cookies.jpg', 'Galletas horneadas para compartir')}</div><div><h2>De la cocina de casa a tu mesa</h2><p>Lo que empezó como un antojo de casa se convirtió en una marca de dulces tradicionales, postres y recetas para compartir.</p><a class="btn btn-primary" href="productos.html">Ver productos</a></div></div></div>'''
    recipes = [("Polvorosas caseras", "cookies.jpg", "Mantequilla, azúcar y harina. Masa fría, horno suave y paciencia."), ("Golfeados de anís", "chocolate.jpg", "Masa dulce con papelón y anís, enrollada y horneada."), ("Besitos de coco", "brownies.jpg", "Coco rallado, azúcar y huevo para hornear en casa.")]
    recipes_page = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Recetas</p><h1>Para cocinar en casa</h1><p class="lead">Abre cada receta para ver los pasos principales.</p></div><div class="recipe-grid">{''.join(f'<details class="recipe"><summary>{image("treats", filename, name)}<span>{escape(name)}</span></summary><div><p>{escape(description)}</p><ol><li>Prepara los ingredientes y calienta el horno.</li><li>Mezcla y da forma a la masa.</li><li>Hornea y deja enfriar antes de servir.</li></ol></div></details>' for name, filename, description in recipes)}</div></div>'''
    contact = f'''<div class="container page"><div class="page-head"><p class="eyebrow">Contáctanos</p><h1>Haz tu pedido</h1><p class="lead">Pedidos con anticipación. Escríbenos también al (469) 662-5141.</p></div><div class="contact-grid"><div>{contact_form('treats')}</div><aside class="info-card"><h2>Datos</h2><p><a href="tel:+14696625141">(469) 662-5141</a></p><p>Dallas, TX, entregas por confirmar</p><p>Incluye productos, cantidades y fecha deseada en tu mensaje.</p></aside></div></div>'''
    return {
        "index.html": ("Un trocito de Venezuela", "Venezuelan Treats: dulces venezolanos hechos a mano en Dallas", home, "index.html"),
        "productos.html": ("Productos", "Dulces y postres venezolanos de Venezuelan Treats", products_page, "productos.html"),
        "quienes-somos.html": ("Quiénes somos", "Historia de Venezuelan Treats", about, "quienes-somos.html"),
        "recetas.html": ("Recetas", "Recetas caseras de dulces venezolanos", recipes_page, "recetas.html"),
        "contactanos.html": ("Contáctanos", "Pedidos y contacto de Venezuelan Treats", contact, "contactanos.html"),
    }


def build_site(site: str) -> None:
    builders = {"biobio": biobio_pages, "franco": franco_pages, "gema": gema_pages, "treats": treats_pages}
    if site not in builders:
        raise ValueError(f"Unknown site: {site}")
    write_common(site, builders[site]())
    if site == "biobio":
        products_js = "window.BIOBIO_PRODUCTS = " + json.dumps(BIOBIO_PRODUCTS, ensure_ascii=False) + ";\n"
        (ROOT / site / "assets" / "products.js").write_text(products_js, encoding="utf-8")
