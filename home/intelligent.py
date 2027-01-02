"""Render the two homepages (/ and /es/). Run with Python 3 from any directory.

Sophisticated simplicity: one message, one film, three steps, one live example, one offer.
Industry Space pages are rendered by space_pages.py.
"""
import json
from pathlib import Path
from html import escape
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
LIVE = "https://peregrin3.com"
LOGIN = "https://peregrin3-client-rooms.fly.dev/rooms/"
CONTACT = "ivan@ivanadiaz.com"
V = "proof1"

MARK = ('<svg class="mark" viewBox="0 0 320 320" aria-hidden="true"><rect width="320" height="320" rx="72" fill="#0B1118"/>'
        '<g transform="translate(52 12) scale(0.92)"><path d="M 40 160 C 100 130, 175 100, 170 55 C 166 20, 120 12, 96 34 C 78 50, 76 90, 78 130 C 80 165, 86 190, 104 210" fill="none" stroke="#EDF5FA" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>'
        '<g transform="translate(104 210) rotate(48) scale(1.4) translate(26 0)"><path d="M46 2 L40 -2 C36 -8 28 -10 20 -8 C6 -6 -10 -14 -40 -30 C-24 -12 -18 -6 -22 0 L-40 4 L-20 8 C-6 10 10 10 22 8 C32 6 40 6 46 2 Z" fill="#D99065"/>'
        '<circle cx="32" cy="-1" r="2.6" fill="#0B1118"/></g></g></svg>')

P_PATH = "M 40 160 C 100 130, 175 100, 170 55 C 166 20, 120 12, 96 34 C 78 50, 76 90, 78 130 C 80 165, 86 190, 104 210"
FALCON = "M46 2 L40 -2 C36 -8 28 -10 20 -8 C6 -6 -10 -14 -40 -30 C-24 -12 -18 -6 -22 0 L-40 4 L-20 8 C-6 10 10 10 22 8 C32 6 40 6 46 2 Z"

ICON = {
    "db": '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    "link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    "bolt": '<path d="M13 3 5 13h6l-1 8 8-10h-6l1-8Z"/>',
    "clock": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    "check": '<path d="m5 12.5 4.2 4L19 7"/>',
    "send": '<path d="M5 12h12M12 6l6 6-6 6"/>',
}


def icon(name):
    return f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">{ICON[name]}</svg>'


def render(es):
    t = (lambda en, sp: sp) if es else (lambda en, sp: en)
    a = "../home/" if es else "./home/"
    root = "../" if es else "./"
    lang = "es" if es else "en"
    url = f"{LIVE}/es/" if es else f"{LIVE}/"
    title = t("Peregrin3 | Your business, made intelligent", "Peregrin3 | Tu negocio, ahora inteligente")
    desc = t("Databases, workflows and automation built around how your business runs, on the software you already pay for. Built by Ivan Diaz.",
             "Bases de datos, flujos de trabajo y automatización a la medida de tu negocio, con el software que ya pagas. Creado por Ivan Diaz.")

    ld = json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "Organization", "@id": f"{LIVE}/#org", "name": "Peregrin3", "url": f"{LIVE}/",
         "logo": f"{LIVE}/icon.svg", "founder": {"@type": "Person", "name": "Ivan Diaz"},
         "areaServed": "US", "knowsLanguage": ["en", "es"]},
        {"@type": "Service", "name": t("Business database and automation build", "Base de datos y automatización para negocios"),
         "provider": {"@id": f"{LIVE}/#org"}, "description": desc, "areaServed": "US",
         "serviceType": t("Custom databases, workflows and automation", "Bases de datos, flujos y automatización a la medida")},
        {"@type": "WebSite", "url": url, "name": "Peregrin3", "inLanguage": lang, "publisher": {"@id": f"{LIVE}/#org"}}]},
        ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    head = f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)}</title><meta name="description" content="{escape(desc)}">
<link rel="canonical" href="{url}"><link rel="alternate" hreflang="en" href="{LIVE}/"><link rel="alternate" hreflang="es" href="{LIVE}/es/"><link rel="alternate" hreflang="x-default" href="{LIVE}/">
<meta name="theme-color" content="#0B0C12"><link rel="icon" href="{root}favicon-32.png" sizes="32x32"><link rel="icon" href="{root}icon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:title" content="{escape(title)}"><meta property="og:description" content="{escape(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{LIVE}/home/v2/og-{lang}.png"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{a}assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a}v2/v2.css?v={V}"><script defer src="{a}v2/v2.js?v={V}"></script><script defer src="{a}v2/system/system.min.js?v=2"></script><script defer src="{root}social/social-films.js?v=covers1"></script>
<script>if(location.hostname==='peregrin3.com'||location.hostname==='www.peregrin3.com'){{const s=document.createElement('script');s.src='/config/plausible.js';s.defer=true;document.head.append(s)}}</script>
<script type="application/ld+json">{ld}</script>
</head><body>
<a class="skip" href="#main">{t("Skip to content", "Ir al contenido")}</a>
<header class="mast" data-tone="dark"><div class="wrap mast-in"><a class="brand" href="#top" aria-label="Peregrin3">{MARK}<span>Peregrin<b>3</b></span></a>
<nav aria-label="{t('Main navigation', 'Navegación principal')}"><a href="#how">{t("How it works", "Cómo funciona")}</a><a href="#try">{t("Try it", "Pruébalo")}</a><a href="#offer">{t("Offer", "Oferta")}</a></nav>
<div class="mast-act"><a class="lang" lang="{'en' if es else 'es'}" hreflang="{'en' if es else 'es'}" href="{'../index.html' if es else './es/index.html'}">{t("Español", "English")}</a><a class="login" href="{LOGIN}">{t("Client Login", "Acceso clientes")} <span aria-hidden="true">↗</span></a></div></div></header>
<main id="main">'''

    hero = f'''<section class="hero" id="top" data-tone="dark"><canvas class="field" aria-hidden="true"></canvas>
<div class="wrap hero-in"><div class="hero-copy">
<p class="kicker">{t("For small business owners", "Para dueños de negocios")}</p>
<h1>{t("Your business,", "Tu negocio,")}<br><em>{t("made intelligent.", "ahora inteligente.")}</em></h1>
<p class="lede">{t("One system that finds customers, gets you found and follows up, while you run the business.",
                   "Un solo sistema que busca clientes, hace que te encuentren y da seguimiento, mientras tú atiendes tu negocio.")}</p>
<div class="cta-row"><a class="btn light" href="#offer">{t("Book 15 minutes", "Agenda 15 minutos")} {icon("send")}</a><a class="btn ghost" href="#film">{t("Watch the film", "Ver el video")}</a></div></div>
<figure class="sys"><canvas role="img" aria-label="{t('Six automations running at once around one system that connects, thinks, creates and learns: Orbit finds customers, Envoy reaches out, Bond follows up, Evan plans your day, a website built for you, and Local in search and maps', 'Seis automatizaciones trabajando a la vez alrededor de un sistema que conecta, piensa, crea y aprende: Orbit busca clientes, Envoy les escribe, Bond da seguimiento, Evan planea tu día, un sitio web hecho para ti y Local en búsquedas y mapas')}"></canvas></figure></div>
<div class="wrap hero-foot"><span>{t("Built by Ivan Diaz in Texas", "Creado por Ivan Diaz en Texas")}</span><span>{t("English · Español", "Español · English")}</span></div></section>'''

    film = f'''<section class="film" id="film" data-tone="light"><div class="wrap film-in">
<div><p class="label">{t("The launch", "El lanzamiento")}</p><h2>{t("Why I'm launching Peregrin3.", "Por qué lancé Peregrin3.")}</h2>
<p>{t("You may know me as a mortgage lender. For years I've also been building databases and connecting software into workflows that run on their own. I run my own business on it. Now I build it for yours.",
      "Quizá me conoces como asesor hipotecario. Durante años también he construido bases de datos y he conectado software en flujos que trabajan solos. Así opero mi propio negocio. Ahora lo construyo para el tuyo.")}</p>
<p class="meta">{t("32 seconds · with sound", "32 segundos · con sonido · en inglés")}</p></div>
<div class="phone"><video data-cover-film controls playsinline preload="none" poster="{a}v2/launch-reel.webp?v=covers1" aria-label="{t('Peregrin3 launch film', 'Video de lanzamiento de Peregrin3')}"><source src="{a}v2/launch-reel.mp4?v=covers1" type="video/mp4"></video></div></div>
<div class="wrap film-in film-story" id="story"><div><p class="label">{t("The ten-year path", "El camino de diez años")}</p><h2>{t("Ten years of databases.", "Diez años de bases de datos.")}</h2>
<p>{t("From IDX search pages on live MLS feeds in 2016 to scripted workflows in 2026. Every step taught me how a business really runs on its data. That path is why Peregrin3 exists.",
      "De páginas de búsqueda IDX con datos del MLS en 2016 a flujos automatizados con scripts en 2026. Cada paso me enseñó cómo un negocio depende de sus datos. Por ese camino existe Peregrin3.")}</p>
<p class="meta">{t("66 seconds · with sound", "66 segundos · con sonido · en inglés")}</p></div>
<div class="phone"><video data-cover-film controls playsinline preload="none" poster="{root}social/ten-years.webp?v=covers1" aria-label="{t('Ten years of databases, 66 s', 'Diez años de bases de datos, 66 s')}"><source src="{root}social/ten-years.mp4?v=covers1" type="video/mp4"></video></div></div>
<div class="wrap latest" id="demos" data-site-demos><p class="label">{t("Portfolio", "Portafolio")}</p><h3>{t("Website demos.", "Sitios web de muestra.")}</h3></div>
<div class="wrap latest" id="latest" data-social-films data-skip="ten-years" hidden><span id="sample-already-have-a-crm"></span><p class="label">{t("On social", "En redes")}</p><h3>{t("Latest videos.", "Videos recientes.")}</h3></div>
<div class="wrap samples" id="samples" data-tone="samples"><div class="samples-head"><p class="label">{t("Sample client films", "Videos de muestra")}</p><h3>{t("Every client gets a film made for their business.", "Cada cliente recibe un video hecho para su negocio.")}</h3>
<p>{t("See how a restoration company runs every wet room from one file, a contractor fills a crew’s schedule, a tax office tracks returns and a remodeler protects the profit on a kitchen project.", "Vea cómo una empresa de restauración controla cada cuarto mojado desde un solo archivo, un contratista encuentra trabajo para su cuadrilla, una oficina controla las declaraciones y un remodelador protege su ganancia.")}</p></div>
<div class="sample-track" tabindex="0" role="region" aria-label="{t('Sample client films', 'Videos de muestra')}">{''.join(f'''<figure class="sample" id="sample-{k}"><div class="phone sm"><video data-cover-film controls playsinline preload="none" aria-label="{name} · {meta}" poster="{a}v2/sample-{k}.webp?v=covers1"><source src="{a}v2/sample-{k}.mp4?v=covers1" type="video/mp4"></video></div><figcaption><b>{name}</b><span>{meta}</span></figcaption></figure>''' for k, name, meta in [
    # Most recent first. Add every new video at the top.
    ("customer-scout", t("Customer Scout", "Búsqueda de clientes"), t("English · 28 s · Illustrative example", "Inglés · 28 s · Ejemplo ilustrativo")),
    ("insurance", t("Insurance agency", "Agencia de seguros"), t("English · 50 s · Illustrative example", "Inglés · 50 s · Ejemplo ilustrativo")),
    ("restoration", t("Water restoration", "Restauración por agua"), t("English · 46 s · Illustrative example", "Inglés · 46 s · Ejemplo ilustrativo")),
    ("kitchen", t("Kitchen remodeling", "Remodelación de cocinas"), t("Spanish · 50 s · Illustrative example", "Español · 50 s · Ejemplo ilustrativo")),
    ("electrical", t("Electrical contractor", "Contratista eléctrico"), t("Spanish · 42 s · Illustrative example", "Español · 42 s · Ejemplo ilustrativo")),
    ("tax", t("Tax office", "Oficina de impuestos"), t("Spanish · 43 s · Illustrative example", "Español · 43 s · Ejemplo ilustrativo")),
])}</div></div></section>'''

    drawers = [t("Clients", "Clientes"), t("Jobs", "Trabajos"), t("Quotes", "Cotizaciones"), t("Invoices", "Facturas"), t("Crews", "Equipos"), t("Vendors", "Proveedores"), t("Files", "Archivos"), t("Follow-ups", "Seguimiento"), t("Renewals", "Renovaciones")]
    tools = ["Gmail", "Outlook", "Excel", "QuickBooks", "Drive", "WhatsApp"]
    how = f'''<section class="how" id="how" data-tone="light"><div class="wrap">
<p class="label">{t("How it works", "Cómo funciona")}</p><h2>{t("Three steps. One system.", "Tres pasos. Un sistema.")}</h2>
<ol class="steps">
<li class="step" data-step="map"><div class="ui ui-map">{''.join(f'<span class="drawer{" lit" if i == 7 else ""}"><i></i>{d}</span>' for i, d in enumerate(drawers))}</div>
<h3><b>01</b>{t("Map", "Mapear")}</h3><p>{t("We sit with you and map how the business actually runs: who does what, where the information lives, where money gets stuck.",
                                                "Nos sentamos contigo y mapeamos cómo opera tu negocio: quién hace qué, dónde vive la información y dónde se atora el dinero.")}</p></li>
<li class="step" data-step="build"><div class="ui ui-build"><div class="kpis"><span><small>{t("Open jobs", "Trabajos abiertos")}</small><b data-count="24">24</b></span><span><small>{t("Quotes out", "Cotizaciones")}</small><b data-count="11">11</b></span><span><small>{t("Unpaid", "Por cobrar")}</small><b>$8.4k</b></span></div>
<div class="bars">{''.join(f'<i style="--h:{h}%"></i>' for h in (38, 52, 44, 70, 58, 82, 66))}</div><div class="tools">{''.join(f'<span>{x}</span>' for x in tools)}</div></div>
<h3><b>02</b>{t("Build", "Construir")}</h3><p>{t("I build your database and connect it to the software you already pay for. No new tools to learn. Your data stays yours.",
                                                  "Construyo tu base de datos y la conecto con el software que ya pagas. Sin herramientas nuevas que aprender. Tus datos siguen siendo tuyos.")}</p></li>
<li class="step" data-step="ask"><div class="ui ui-ask"><div class="bar"><span class="typed" data-text="{t('Which quotes have no follow-up?', '¿Qué cotizaciones no tienen seguimiento?')}">{t('Which quotes have no follow-up?', '¿Qué cotizaciones no tienen seguimiento?')}</span><i class="caret"></i><em>{icon("send")}</em></div>
<ul class="answer"><li><span>{t("Kitchen remodel · Q-031", "Remodelación de cocina · Q-031")}</span><small>{t("9 days", "9 días")}</small></li><li><span>{t("Panel upgrade · Q-028", "Cambio de panel · Q-028")}</span><small>{t("6 days", "6 días")}</small></li><li class="go"><span>{icon("bolt")} {t("Follow-ups drafted for review", "Seguimientos listos para revisar")}</span></li></ul></div>
<h3><b>03</b>{t("Ask", "Preguntar")}</h3><p>{t("Five automations handle the follow-up. Then you can ask your operation a question in plain words and get an answer.",
                                                  "Cinco automatizaciones se encargan del seguimiento. Luego le preguntas a tu operación en palabras sencillas y te responde.")}</p></li>
</ol><p class="note">{t("Illustrative example.", "Ejemplo ilustrativo.")}</p></div></section>'''

    cases = [
        ("transport", t("Transportation", "Transporte"), "transportation",
         t("Which truck can take the 3 PM Waco pickup?", "¿Qué camión puede tomar la carga de las 3 PM en Waco?"),
         [(t("T-17 · Empty in Waco", "T-17 · Vacío en Waco"), t("Free at 2 PM · Dry van", "Libre a las 2 PM · Caja seca"), True),
          (t("T-08 · Laredo", "T-08 · Laredo"), t("Busy until 5 PM", "Ocupado hasta las 5 PM"), False),
          (t("T-21 · Houston", "T-21 · Houston"), t("Reefer · Wrong trailer", "Refrigerado · Otro remolque"), False)],
         t("Call Luis to confirm $425 before booking.", "Llamar a Luis para confirmar $425 antes de reservar.")),
        ("tax", t("Accounting & Tax", "Contabilidad e impuestos"), "accounting-tax",
         t("Which clients are still missing a W-2?", "¿Qué clientes aún no mandan su W-2?"),
         [(t("Ana R. · W-2 missing", "Ana R. · Falta W-2"), t("Reminder sent Monday", "Recordatorio enviado el lunes"), True),
          (t("Carlos M. · 1099 pending", "Carlos M. · 1099 pendiente"), t("Appointment Friday", "Cita el viernes"), False),
          (t("Rosa T. · Complete", "Rosa T. · Completo"), t("Ready to prepare", "Lista para preparar"), False)],
         t("Send Ana a second reminder Thursday.", "Mandar a Ana un segundo recordatorio el jueves.")),
        ("build", t("Builders & Contractors", "Constructores y contratistas"), "builders-contractors",
         t("Which approved changes aren't invoiced yet?", "¿Qué cambios aprobados aún no están facturados?"),
         [(t("Kitchen · Extra tile", "Cocina · Azulejo extra"), t("Approved · $640 not invoiced", "Aprobado · $640 sin facturar"), True),
          (t("Bath · Fixture swap", "Baño · Cambio de llaves"), t("Invoiced", "Facturado"), False),
          (t("Deck · Railing", "Terraza · Barandal"), t("Waiting for signature", "Esperando firma"), False)],
         t("Add the tile change to the final invoice.", "Agregar el azulejo a la factura final.")),
    ]
    tabs = ''.join(f'<button role="tab" type="button" id="tab-{k}" aria-controls="case-{k}" aria-selected="{"true" if i == 0 else "false"}"{"" if i == 0 else " tabindex=\"-1\""}>{name}</button>' for i, (k, name, *_ ) in enumerate(cases))
    panels = ''.join(
        f'''<div class="case" role="tabpanel" id="case-{k}" aria-labelledby="tab-{k}"{"" if i == 0 else " hidden"}>
<div class="bar"><span class="q">{q}</span><button class="ask" type="button">{t("Ask", "Preguntar")} {icon("send")}</button></div>
<ul class="rows">{''.join(f'<li class="{"hit" if hit else ""}"><span>{r}</span><small>{s}</small></li>' for r, s, hit in rows)}</ul>
<div class="next">{icon("bolt")}<span><small>{t("Suggested next step", "Siguiente paso sugerido")}</small>{nxt}</span></div>
<a class="more" href="./spaces/{slug}/index.html">{t("See the full example", "Ver el ejemplo completo")} →</a></div>'''
        for i, (k, name, slug, q, rows, nxt) in enumerate(cases))
    try_it = f'''<section class="try" id="try" data-tone="rose"><div class="wrap try-in">
<div><p class="label">{t("Try it", "Pruébalo")}</p><h2>{t("Ask a business like yours.", "Pregúntale a un negocio como el tuyo.")}</h2>
<p>{t("Pick an industry and ask. This is the kind of answer your own system gives once your records are connected.",
      "Elige una industria y pregunta. Este es el tipo de respuesta que da tu propio sistema cuando tus registros están conectados.")}</p>
<p class="meta">{t("Fictional example. No one is contacted.", "Ejemplo ficticio. No se contacta a nadie.")}</p></div>
<div class="console"><div class="tabs" role="tablist" aria-label="{t('Industry', 'Industria')}">{tabs}</div>{panels}</div></div></section>'''

    subject = quote(t("Book 15 minutes with Ivan", "Agendar 15 minutos con Ivan"))
    offer = f'''<section class="offer" id="offer" data-tone="metal"><div class="wrap offer-in">
<div><p class="label">{t("Founding clients", "Clientes fundadores")}</p><h2>{t("I build your database free.", "Construyo tu base de datos sin costo.")}<br><em>{t("I invest my time.", "Te invierto mi tiempo.")}</em></h2>
<ul class="gets"><li>{icon("db")}{t("Your database, built around how you work", "Tu base de datos, hecha a tu manera")}</li>
<li>{icon("link")}{t("Connected to the software you already pay for", "Conectada al software que ya pagas")}</li>
<li>{icon("bolt")}{t("5 automations for the work you repeat", "5 automatizaciones para el trabajo que repites")}</li>
<li>{icon("clock")}{t("1 hour of on-site training for you and your team", "1 hora de capacitación en tu negocio para ti y tu equipo")}</li></ul>
<p class="terms">{t("Free for a few founding clients, while I have the time to build them. You keep your data and your tools.",
                    "Sin costo para pocos clientes fundadores, mientras tenga tiempo para construirlos. Tus datos y tus herramientas siguen siendo tuyos.")}</p></div>
<form class="book" action="mailto:{CONTACT}?subject={subject}" method="post" enctype="text/plain"><h3>{t("Book 15 minutes", "Agenda 15 minutos")}</h3>
<label>{t("Your name", "Tu nombre")}<input name="name" autocomplete="name" required></label>
<label>{t("Business", "Negocio")}<input name="business" autocomplete="organization" required></label>
<label>{t("One task your team still does by hand", "Una tarea que tu equipo aún hace a mano")}<textarea name="task" rows="3" required></textarea></label>
<button class="btn dark" type="submit">{t("Send", "Enviar")} {icon("send")}</button>
<small>{t("Opens your email app with the message ready to send to Ivan.", "Abre tu correo con el mensaje listo para Ivan.")}</small></form></div></section>'''

    products = [("nido", "Nido", t("Tax checklist", "Lista para impuestos")), ("jobswoop", "JobSwoop", t("Job search", "Búsqueda de empleo")), ("bid-flight", "Bid Flight", t("Public bids", "Licitaciones"))]
    operator = f'''<section class="operator" data-tone="dark"><div class="wrap op-in">
<p class="quote">{t("I'm an operator, not a marketer. I run my own business on the same system I build for clients.",
                    "Soy operador, no vendedor. Mi propio negocio funciona con el mismo sistema que construyo para mis clientes.")}<span>Ivan Diaz · Peregrin3</span></p>
<div class="built"><small>{t("Also built on Peregrin3", "También creados con Peregrin3")}</small>{''.join(f'<a href="{LIVE}/{k}/"><b>{n}</b><span>{d}</span></a>' for k, n, d in products)}</div></div></section>'''

    foot = f'''</main><footer data-tone="dark"><div class="wrap foot-in"><a class="brand" href="#top" aria-label="Peregrin3">{MARK}<span>Peregrin<b>3</b></span></a>
<p>{t("Your business. Your data. Your intelligence.", "Tu negocio. Tus datos. Tu inteligencia.")}</p>
<nav aria-label="{t('Footer', 'Pie de página')}"><a href="{LOGIN}">{t("Client Login", "Acceso clientes")}</a><a href="{root}commercial-lending/">{t("Commercial Lending", "Préstamos comerciales")}</a><a href="mailto:{CONTACT}">{t("Contact", "Contacto")}</a><a lang="{'en' if es else 'es'}" href="{'../index.html' if es else './es/index.html'}">{t("Español", "English")}</a></nav></div></footer>
</body></html>
'''
    proof = "<section class=\"connected-proof\" id=\"connected\" data-tone=\"light\"><div class=\"wrap proof-inner\"><div class=\"proof-copy\"><p class=\"label\">Trabajo conectado</p><h2>Un mensaje. Un mejor siguiente paso.</h2><p>Mira cómo una consulta se conecta con una cotización, revela lo que falta y prepara una respuesta para tu revisión.</p><a class=\"proof-more\" href=\"#try\">Prueba un ejemplo de tu industria →</a></div><div class=\"proof-panel\" role=\"region\" aria-label=\"Flujo conectado ilustrativo\"><div class=\"proof-top\"><span>Q-031</span><span>Ejemplo · ningún mensaje enviado</span></div><div class=\"proof-steps\" role=\"group\" aria-label=\"Explora cada paso\"><button type=\"button\" class=\"proof-step\" aria-pressed=\"true\" data-proof=\"1\"><span class=\"proof-dot\">1</span><span class=\"proof-content\"><span class=\"proof-label\">Consulta</span><strong>«¿Hay novedades de mi cotización de cocina?»</strong><small>Nuevo mensaje</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"2\"><span class=\"proof-dot\">2</span><span class=\"proof-content\"><span class=\"proof-label\">Registro conectado</span><strong>Remodelación de cocina · Q-031</strong><small>Cotización enviada hace 9 días</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"3\"><span class=\"proof-dot\">3</span><span class=\"proof-content\"><span class=\"proof-label\">Verificación</span><strong>Sin seguimiento registrado</strong><small>Q-031 · necesita atención</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"4\"><span class=\"proof-dot\">4</span><span class=\"proof-content\"><span class=\"proof-label\">Respuesta preparada</span><strong>«Revisaré tu cotización y te responderé.»</strong><small>Q-031 · lista para revisión, no enviada</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button></div><div class=\"proof-end\"><span class=\"proof-status\" role=\"status\">Selecciona un paso para seguir Q-031.</span><button class=\"proof-next\" type=\"button\">Siguiente paso <span aria-hidden=\"true\">→</span></button></div></div></div></section>" if es else "<section class=\"connected-proof\" id=\"connected\" data-tone=\"light\"><div class=\"wrap proof-inner\"><div class=\"proof-copy\"><p class=\"label\">Connected work</p><h2>One message. A smarter next step.</h2><p>See how a customer inquiry connects to a quote, reveals what is missing and prepares a reply for your review.</p><a class=\"proof-more\" href=\"#try\">Try an example for your industry →</a></div><div class=\"proof-panel\" role=\"region\" aria-label=\"Illustrative connected workflow\"><div class=\"proof-top\"><span>Q-031</span><span>Illustrative · no message sent</span></div><div class=\"proof-steps\" role=\"group\" aria-label=\"Explore each step\"><button type=\"button\" class=\"proof-step\" aria-pressed=\"true\" data-proof=\"1\"><span class=\"proof-dot\">1</span><span class=\"proof-content\"><span class=\"proof-label\">Inquiry</span><strong>“Any update on my kitchen quote?”</strong><small>New message</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"2\"><span class=\"proof-dot\">2</span><span class=\"proof-content\"><span class=\"proof-label\">Connected record</span><strong>Kitchen remodel · Q-031</strong><small>Quote sent 9 days ago</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"3\"><span class=\"proof-dot\">3</span><span class=\"proof-content\"><span class=\"proof-label\">Check</span><strong>No follow-up recorded</strong><small>Q-031 · needs attention</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button><button type=\"button\" class=\"proof-step\" aria-pressed=\"false\" data-proof=\"4\"><span class=\"proof-dot\">4</span><span class=\"proof-content\"><span class=\"proof-label\">Prepared reply</span><strong>“Let me check your quote and get back to you.”</strong><small>Q-031 · ready for owner review, not sent</small></span><span class=\"proof-arrow\" aria-hidden=\"true\">↗</span></button></div><div class=\"proof-end\"><span class=\"proof-status\" role=\"status\">Select a step to trace Q-031.</span><button class=\"proof-next\" type=\"button\">Next step <span aria-hidden=\"true\">→</span></button></div></div></div></section>"
    return head + hero + proof + film + how + try_it + offer + operator + foot


if __name__ == "__main__":
    for directory, es in [(ROOT, False), (ROOT / "es", True)]:
        directory.mkdir(exist_ok=True)
        (directory / "index.html").write_text(render(es), encoding="utf-8")
    print("wrote index.html and es/index.html")
