"""Render the three industry example pages (/spaces/<slug>/ and /es/spaces/<slug>/).

Each page shows one fictional business: its film, its dashboard, the five automations
we would build first, the tools it connects and what to measure. Same look as the homepage.
Run with Python 3 from any directory.
"""
from pathlib import Path
from html import escape

from intelligent import ROOT, LIVE, LOGIN, CONTACT, V, MARK, icon
from spaces import spaces as EDITORIAL

ED = {s["slug"]: s for s in EDITORIAL}

TOOL = {
    "sign": '<path d="M4 19h16M6 15l9-9 3 3-9 9H6v-3Z"/>',
    "link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    "doc": '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',
    "truck": '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1"/>',
    "msg": '<path d="M4 5h16v11H9l-5 4z"/>',
    "clock": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    "bell": '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4"/>',
    "cal": '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    "scale": '<path d="M12 4v16M5 20h14M6 8h12M6 8l-3 6h6zM18 8l-3 6h6z"/>',
    "form": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
}


def ico(name, cls="ic"):
    return f'<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true">{TOOL[name]}</svg>'


# Per page: (en, es) pairs. All businesses, people and numbers are fictional.
PAGES = {
    "builders-contractors": dict(
        film="build", others=("transportation", "accounting-tax"),
        h1=(("Get the extra work", "onto the invoice."), ("Que el trabajo extra", "llegue a la factura.")),
        app=("Demo Remodeling", "Remodelaciones Demo"),
        nav=[("Jobs", "Obras"), ("Change orders", "Órdenes de cambio"), ("Estimates", "Presupuestos"), ("Invoices", "Facturas"), ("Crews", "Cuadrillas"), ("Vendors", "Proveedores"), ("Files", "Archivos")],
        active=1,
        ask=("Which approved changes aren't invoiced yet?", "¿Qué cambios aprobados aún no están facturados?"),
        kpis=[(("Open jobs", "Obras abiertas"), "12", ""), (("Approved changes", "Cambios aprobados"), "7", ""), (("Not invoiced", "Sin facturar"), "$640", "hot"), (("Avg. days to bill", "Días para facturar"), "9", "")],
        chart=(("Approved vs. invoiced changes · last 12 weeks", "Cambios aprobados vs. facturados · últimas 12 semanas"), [3, 5, 4, 6, 5, 7, 6, 8, 6, 7, 5, 7], [3, 5, 4, 6, 5, 7, 6, 8, 6, 7, 5, 6]),
        cols=(("Change", "Cambio"), ("Job", "Obra"), ("Amount", "Monto"), ("Status", "Estado")),
        rows=[(("Kitchen · Extra tile", "Cocina · Azulejo extra"), "214", "$640", ("Not invoiced", "Sin facturar"), "cu"),
              (("Bath · Fixture swap", "Baño · Cambio de llaves"), "209", "$310", ("Invoiced", "Facturado"), "ok"),
              (("Deck · Railing", "Terraza · Barandal"), "221", "$1,150", ("Awaiting signature", "Esperando firma"), ""),
              (("Garage · Outlet", "Cochera · Contacto"), "198", "$180", ("Invoiced", "Facturado"), "ok"),
              (("Kitchen · Pendant lights", "Cocina · Lámparas"), "214", "$420", ("Invoiced", "Facturado"), "ok")],
        detail=(("Kitchen · Extra tile", "Cocina · Azulejo extra"), ("Job 214 · Approved Tuesday by the homeowner", "Obra 214 · Aprobado el martes por el propietario"),
                [("doc", ("Original estimate #1042", "Presupuesto original #1042")), ("sign", ("Signed change order", "Orden de cambio firmada")),
                 ("form", ("Materials · 48 sq ft tile", "Material · 48 pies² de azulejo")), ("clock", ("Labor · 6 crew hours", "Mano de obra · 6 horas"))],
                ("Add the tile change to the final invoice.", "Agregar el azulejo a la factura final.")),
        autos=[
            (("The homeowner signs a change", "El propietario firma un cambio"), ("Link it to the job with materials and labor", "Se vincula a la obra con material y mano de obra"), ("Add it to the final invoice draft", "Entra al borrador de la factura final"), ["E-signature", "QuickBooks"], "sign"),
            (("A job reaches closeout", "Una obra llega al cierre"), ("Compare approved and invoiced changes", "Compara cambios aprobados y facturados"), ("Flag any gap to the office", "Avisa a la oficina de cualquier diferencia"), [("Your database", "Su base de datos"), "Email"], "scale"),
            (("An estimate goes 5 days without a reply", "Un presupuesto pasa 5 días sin respuesta"), ("Draft a follow-up in the owner's words", "Prepara un seguimiento con las palabras del dueño"), ("The owner reviews it before it goes out", "El dueño lo revisa antes de enviarlo"), ["Gmail"], "mail"),
            (("A materials receipt arrives", "Llega un recibo de material"), ("File it with the job", "Se archiva con la obra"), ("Update job cost and margin", "Actualiza el costo y el margen"), ["Google Drive", "QuickBooks"], "doc"),
            (("Every Monday at 7 AM", "Cada lunes a las 7 AM"), ("Summarize crews, jobs and open changes", "Resume cuadrillas, obras y cambios pendientes"), ("Send it to the owner's phone", "Lo envía al teléfono del dueño"), [("Calendar", "Calendario"), ("Text message", "Mensaje de texto")], "cal"),
        ],
        tools=["Buildertrend", "QuickBooks", "Google Drive", "Gmail", "DocuSign", ("Spreadsheets", "Hojas de cálculo")],
    ),
    "transportation": dict(
        film="transport", others=("accounting-tax", "builders-contractors"),
        h1=(("Find work for", "the trip home."), ("Encuentra carga", "para el regreso.")),
        app=("Demo Freight", "Transportes Demo"),
        nav=[("Fleet board", "Tablero de flota"), ("Loads", "Cargas"), ("Shippers", "Clientes"), ("Drivers", "Conductores"), ("Trucks", "Camiones"), ("Invoices", "Facturas"), ("Documents", "Documentos")],
        active=0,
        ask=("Which truck can take the 3 PM Waco pickup?", "¿Qué camión puede tomar la carga de las 3 PM en Waco?"),
        kpis=[(("Trucks out", "En ruta"), "42", ""), (("Empty returns", "Regresos vacíos"), "6", "hot"), (("Open loads", "Cargas abiertas"), "9", ""), (("On-time today", "A tiempo hoy"), "96%", "")],
        chart=(("Empty return miles · last 12 weeks", "Millas de regreso en vacío · últimas 12 semanas"), [9, 8, 9, 7, 8, 7, 6, 7, 6, 5, 6, 5], None),
        cols=(("Truck", "Camión"), ("Lane", "Ruta"), ("Trailer", "Remolque"), ("Status", "Estado")),
        rows=[("T-17", "Waco → Dallas", ("Dry van", "Caja seca"), ("Empty at 2 PM", "Vacío a las 2 PM"), "cu"),
              ("T-08", "Laredo → San Antonio", ("Dry van", "Caja seca"), ("Loaded until 5 PM", "Cargado hasta las 5 PM"), "ok"),
              ("T-21", "Houston → Austin", ("Reefer", "Refrigerado"), ("Loaded", "Cargado"), "ok"),
              ("T-33", "Austin", ("Flatbed", "Plataforma"), ("In service", "En servicio"), ""),
              ("T-12", "El Paso → Odessa", ("Dry van", "Caja seca"), ("Loaded", "Cargado"), "ok")],
        detail=(("T-17 · Empty in Waco", "T-17 · Vacío en Waco"), ("Dry van · Driver free at 2 PM · Heading to Dallas", "Caja seca · Conductor libre a las 2 PM · Rumbo a Dallas"),
                [("truck", ("Route and stops · GPS", "Ruta y paradas · GPS")), ("mail", ("Shipper request · 3 PM pickup", "Solicitud del cliente · recoger a las 3 PM")),
                 ("clock", ("Driver hours left · 6.5", "Horas restantes del conductor · 6.5")), ("doc", ("Offer · $425 to Dallas", "Oferta · $425 a Dallas"))],
                ("Call Luis to confirm $425 before booking.", "Llamar a Luis para confirmar $425 antes de reservar.")),
        autos=[
            (("A truck unloads with no return load", "Un camión descarga sin carga de regreso"), ("Match shipper requests on its route and trailer", "Cruza solicitudes de clientes con su ruta y remolque"), ("Send dispatch the offer to review", "Manda la oferta al despachador para revisar"), ["GPS / ELD", ("Text message", "Mensaje de texto")], "truck"),
            (("A shipper emails a load request", "Un cliente envía una carga por correo"), ("Read the pickup, lane and trailer", "Lee recogida, ruta y remolque"), ("Add it to the open loads board", "La agrega al tablero de cargas abiertas"), ["Email", ("Your database", "Su base de datos")], "mail"),
            (("A driver nears the hours limit", "Un conductor se acerca a su límite de horas"), ("Flag it before the next dispatch", "Lo señala antes del siguiente despacho"), ("Suggest an available driver", "Sugiere otro conductor disponible"), ["ELD"], "clock"),
            (("A delivery is confirmed", "Se confirma una entrega"), ("Attach the proof of delivery", "Adjunta el comprobante de entrega"), ("Prepare the invoice for the shipper", "Prepara la factura del cliente"), [("Driver app", "App del conductor"), "QuickBooks"], "doc"),
            (("A registration is due in 30 days", "Un registro vence en 30 días"), ("Create a task for the fleet manager", "Crea una tarea para el encargado de flota"), ("Remind until it's done", "Recuerda hasta que se complete"), [("Vehicle records", "Registros de vehículos"), "Email"], "bell"),
        ],
        tools=["Samsara", "Motive", "QuickBooks", "Gmail", "Outlook", ("Dispatch board", "Tablero de despacho")],
    ),
    "accounting-tax": dict(
        film="tax", others=("builders-contractors", "transportation"),
        h1=(("See the business", "behind the return."), ("Descubre el negocio", "detrás de la declaración.")),
        app=("Demo Tax Office", "Oficina Demo"),
        nav=[("Season", "Temporada"), ("Clients", "Clientes"), ("Households", "Familias"), ("Businesses", "Negocios"), ("Documents", "Documentos"), ("Follow-ups", "Seguimiento"), ("Payments", "Pagos")],
        active=0,
        ask=("Which clients are still missing a W-2?", "¿Qué clientes aún no mandan su W-2?"),
        kpis=[(("Returns", "Declaraciones"), "184", ""), (("Missing documents", "Docs pendientes"), "23", "hot"), (("Ready to prepare", "Listas para preparar"), "61", ""), (("Filed", "Presentadas"), "100", "")],
        chart=(("Returns filed per week", "Declaraciones presentadas por semana"), [2, 4, 6, 9, 11, 12, 14, 13, 15, 12, 10, 8], None),
        cols=(("Client", "Cliente"), ("Return", "Declaración"), ("Last contact", "Último contacto"), ("Status", "Estado")),
        rows=[("Ana R.", ("Individual + new business", "Individual + negocio nuevo"), ("Monday · WhatsApp", "Lunes · WhatsApp"), ("W-2 missing", "Falta W-2"), "cu"),
              ("Carlos M.", ("Self-employed", "Independiente"), ("Appointment Friday", "Cita el viernes"), ("1099 pending", "1099 pendiente"), ""),
              ("Rosa T.", ("Family", "Familiar"), ("Last week", "La semana pasada"), ("Ready", "Lista"), "ok"),
              ("Miguel S.", ("Individual", "Individual"), ("Signed", "Firmada"), ("Filed", "Presentada"), "ok"),
              ("Lucía P.", ("Family", "Familiar"), ("Today", "Hoy"), ("Ready", "Lista"), "ok")],
        detail=(("Ana R. · W-2 missing", "Ana R. · Falta W-2"), ("Reminder sent Monday · Prefers Spanish · WhatsApp", "Recordatorio enviado el lunes · Prefiere español · WhatsApp"),
                [("form", ("Client file · household of 3", "Expediente · familia de 3")), ("link", ("Linked business · delivery service", "Negocio vinculado · servicio de reparto")),
                 ("truck", ("Truck registration · due in June", "Registro del camión · vence en junio")), ("msg", ("2 reminders · 1 reply", "2 recordatorios · 1 respuesta"))],
                ("Send Ana a second reminder Thursday.", "Mandar a Ana un segundo recordatorio el jueves.")),
        autos=[
            (("A document is missing for 7 days", "Falta un documento por 7 días"), ("Send a reminder in the client's language", "Envía un recordatorio en el idioma del cliente"), ("Tell the preparer when it arrives", "Avisa a quien prepara cuando llega"), ["WhatsApp", "Email"], "clock"),
            (("A new client fills out the intake", "Un cliente nuevo llena el formulario"), ("Create the file and link the household", "Crea el expediente y vincula a la familia"), ("Build a document checklist for their situation", "Arma la lista de documentos según su caso"), [("Form", "Formulario"), ("Your database", "Su base de datos")], "form"),
            (("A client mentions a new business", "Un cliente menciona un negocio nuevo"), ("Link the business to their file", "Vincula el negocio a su expediente"), ("Schedule a bookkeeping conversation after the season", "Agenda una plática de contabilidad después de la temporada"), [("Calendar", "Calendario")], "link"),
            (("A return is e-filed", "Se presenta una declaración"), ("Send the status in the client's language", "Envía el estado en el idioma del cliente"), ("Include the signature and payment link", "Incluye el enlace de firma y pago"), [("Tax software", "Software de impuestos"), "WhatsApp"], "doc"),
            (("Every Friday at 5 PM", "Cada viernes a las 5 PM"), ("Summarize returns, missing documents and ready files", "Resume declaraciones, documentos pendientes y listas"), ("Send it to the owner", "Lo envía al dueño"), ["Email"], "cal"),
        ],
        tools=["TaxDome", "QuickBooks Online", "Drake Tax", "WhatsApp", "Gmail", ("Spreadsheets", "Hojas de cálculo")],
    ),
}

CSS = "space.css"


def render(slug, es):
    t = (lambda en, sp: sp) if es else (lambda en, sp: en)
    L = lambda pair: pair[1] if es else pair[0]
    S = lambda v: L(v) if isinstance(v, tuple) else v
    pg, ed = PAGES[slug], ED[slug]
    lang = "es" if es else "en"
    root = "../../../" if es else "../../"
    a = root + "home/"
    home = root + ("es/" if es else "") + "index.html"
    peer = (root + f"spaces/{slug}/index.html") if es else (root + f"es/spaces/{slug}/index.html")
    url = f"{LIVE}/{'es/' if es else ''}spaces/{slug}/"
    h1a, h1b = L(pg["h1"])
    title = f"{L(ed['name'])} | Peregrin3"
    desc = L(ed["hook"]) + " " + t("A dashboard, five automations and a film for one illustrative business.", "Un tablero, cinco automatizaciones y un video para un negocio ilustrativo.")
    film = f"{a}v2/space-{pg['film']}-{lang}"

    head = f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)}</title><meta name="description" content="{escape(desc)}">
<link rel="canonical" href="{url}"><link rel="alternate" hreflang="en" href="{LIVE}/spaces/{slug}/"><link rel="alternate" hreflang="es" href="{LIVE}/es/spaces/{slug}/">
<meta name="theme-color" content="#0B0C12"><link rel="icon" href="{root}favicon-32.png" sizes="32x32"><link rel="icon" href="{root}icon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:title" content="{escape(title)}"><meta property="og:description" content="{escape(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{LIVE}/home/v2/space-{pg['film']}-{lang}.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{a}assets/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a}v2/v2.css?v={V}"><link rel="stylesheet" href="{a}v2/{CSS}?v={V}"><script defer src="{a}v2/space.js?v={V}"></script>
<script>document.documentElement.classList.add('js');if(location.hostname==='peregrin3.com'||location.hostname==='www.peregrin3.com'){{const s=document.createElement('script');s.src='/config/plausible.js';s.defer=true;document.head.append(s)}}</script>
</head><body class="space-page">
<a class="skip" href="#main">{t("Skip to content", "Ir al contenido")}</a>
<header class="mast" data-tone="dark"><div class="wrap mast-in"><a class="brand" href="{home}" aria-label="{t('Peregrin3 home', 'Inicio de Peregrin3')}">{MARK}<span>Peregrin<b>3</b></span></a>
<nav aria-label="{t('Page sections', 'Secciones')}"><a href="#dashboard">{t("Dashboard", "Tablero")}</a><a href="#automations">{t("Automations", "Automatizaciones")}</a><a href="#connect">{t("Tools", "Herramientas")}</a></nav>
<div class="mast-act"><a class="lang" lang="{'en' if es else 'es'}" hreflang="{'en' if es else 'es'}" href="{peer}">{t("Español", "English")}</a><a class="login" href="{LOGIN}">{t("Client Login", "Acceso clientes")} <span aria-hidden="true">↗</span></a></div></div></header>
<main id="main">'''

    hero = f'''<section class="sp-hero" data-tone="dark"><div class="wrap sp-hero-in">
<div><a class="back" href="{home}#try">← {t("All industries", "Todas las industrias")}</a>
<p class="label">{L(ed["name"])}</p><h1>{h1a}<br><em>{h1b}</em></h1>
<p class="lede">{escape(L(ed["intro"]))}</p>
<div class="cta"><a class="btn light" href="{home}#offer">{t("Book 15 minutes", "Agenda 15 minutos")} {icon("send")}</a><a class="btn ghost" href="#dashboard">{t("See the dashboard", "Ver el tablero")}</a></div>
<p class="meta">{t("Fictional business. Illustrative example.", "Negocio ficticio. Ejemplo ilustrativo.")}</p></div>
<figure class="phone sp-film"><video controls muted playsinline preload="metadata" poster="{film}.webp" aria-label="{escape(L(ed['hook']))}"><source src="{film}.mp4" type="video/mp4"></video>
<figcaption>{t("Film · 21 seconds", "Video · 21 segundos")}</figcaption></figure></div></section>'''

    # Dashboard
    nav = ''.join(f'<li class="{"on" if i == pg["active"] else ""}">{L(n)}</li>' for i, n in enumerate(pg["nav"]))
    kpis = ''.join(f'<div class="sp-kpi {c}"><small>{L(n)}</small><b>{v}</b></div>' for n, v, c in pg["kpis"])
    ctitle, s1, s2 = pg["chart"]
    top = max(s1 + (s2 or []))
    bars = ''.join(f'<i style="--h:{round(v / top * 100)}%"{" class=\"c\"" if i == len(s1) - 1 else ""}>{f"<u style=\"--h:{round(s2[i] / v * 100)}%\"></u>" if s2 else ""}</i>' for i, v in enumerate(s1))
    legend = f'<span class="lg"><i></i>{t("Approved", "Aprobados")}</span><span class="lg inv"><i></i>{t("Invoiced", "Facturados")}</span>' if s2 else ''
    cols = ''.join(f'<th>{L(c)}</th>' for c in pg["cols"])
    trs = ''.join(f'<tr class="{"hit" if k == "cu" else ""}"><td>{S(c1)}</td><td>{S(c2)}</td><td>{S(c3)}</td><td><span class="pill {k}">{S(st)}</span></td></tr>' for c1, c2, c3, st, k in pg["rows"])
    dname, dsub, links, nxt = pg["detail"]
    dlinks = ''.join(f'<li>{ico(i)}<span>{L(x)}</span></li>' for i, x in links)
    dashboard = f'''<section class="sp-dash" id="dashboard" data-tone="light"><div class="wrap">
<div class="sp-head"><p class="label">{t("The dashboard", "El tablero")}</p><h2>{t("One screen for the whole operation.", "Una pantalla para toda la operación.")}</h2>
<p>{t("Every record connected: the people, the work, the money and the next step. Ask a question and the answer comes with its evidence.", "Cada registro conectado: las personas, el trabajo, el dinero y el siguiente paso. Haz una pregunta y la respuesta llega con su evidencia.")}</p></div>
<div class="app" role="img" aria-label="{t('Illustrative dashboard for', 'Tablero ilustrativo de')} {escape(L(pg['app']))}">
<aside><div class="app-brand"><i></i>{L(pg["app"])}</div><ul>{nav}</ul><div class="app-auto">{icon("bolt")}<span>{t("5 automations on", "5 automatizaciones activas")}</span></div></aside>
<div class="app-main"><div class="app-bar"><span class="q">{L(pg["ask"])}</span><span class="ask">{t("Ask", "Preguntar")} {icon("send")}</span></div>
<div class="sp-kpis">{kpis}</div>
<div class="chart"><div class="chart-h"><small>{L(ctitle)}</small>{legend}</div><div class="sp-bars">{bars}</div></div>
<table><thead><tr>{cols}</tr></thead><tbody>{trs}</tbody></table></div>
<div class="app-side"><small>{t("Selected record", "Registro seleccionado")}</small><h3>{L(dname)}</h3><p>{L(dsub)}</p>
<small>{t("Linked records", "Registros vinculados")}</small><ul>{dlinks}</ul>
<div class="next">{icon("bolt")}<span><small>{t("Suggested next step", "Siguiente paso sugerido")}</small>{L(nxt)}</span></div></div></div>
<p class="note">{t("Illustrative example. Fictional business, people and numbers.", "Ejemplo ilustrativo. Negocio, personas y cifras ficticios.")}</p></div></section>'''

    # Automations
    def chip(c): return f'<span class="chip">{S(c)}</span>'
    flows = ''.join(f'''<li class="flow"><span class="num">0{i + 1}</span>
<div class="sp-step"><span class="ico-b">{ico(ic)}</span><small>{t("When", "Cuando")}</small><b>{L(w)}</b></div>
<div class="sp-step"><small>{t("Then", "Luego")}</small><b>{L(th)}</b></div>
<div class="sp-step"><small>{t("Then", "Luego")}</small><b>{L(fin)}</b></div>
<div class="chips">{''.join(chip(c) for c in tools)}</div></li>''' for i, (w, th, fin, tools, ic) in enumerate(pg["autos"]))
    automations = f'''<section class="sp-auto" id="automations" data-tone="dark"><div class="wrap">
<div class="sp-head"><p class="label">{t("Workflow automations", "Flujos automatizados")}</p><h2>{t("Five automations,", "Cinco automatizaciones,")}<br><em>{t("built for this work.", "hechas para este trabajo.")}</em></h2>
<p>{t("These are the five we would build first for a business like this one. Each one runs on its own, and a person reviews anything that goes to a customer.", "Estas son las cinco que construiríamos primero para un negocio así. Cada una trabaja sola, y una persona revisa todo lo que llega a un cliente.")}</p></div>
<ol class="flows">{flows}</ol></div></section>'''

    tools = ''.join(f'<span>{S(x)}</span>' for x in pg["tools"])
    steps = [(t("Bring together", "Qué reunir"), L(ed["inputs"]), "link"), (t("Team decision", "Qué decide el equipo"), L(ed["decision"]), "check"), (t("Measure the difference", "Qué medir"), L(ed["measure"]), "scale")]
    def sico(n): return icon(n) if n in ("link", "check") else ico(n)
    connect = f'''<section class="sp-connect" id="connect" data-tone="light"><div class="wrap sp-connect-in">
<div><p class="label">{t("Your tools", "Tus herramientas")}</p><h2>{t("Built on the software you already pay for.", "Sobre el software que ya pagas.")}</h2>
<div class="sp-tools">{tools}</div><p>{escape(L(ed["tools"]))}</p><p>{escape(L(ed["difference"]))}</p>
<p class="note">{t("Proposed implementation. Data access, permissions and available integrations are confirmed for each business.", "Implementación propuesta. Los accesos, permisos e integraciones se confirman con cada negocio.")}</p></div>
<div class="measure-grid">{''.join(f'<article>{sico(i)}<h3>{n}</h3><p>{escape(v)}</p></article>' for n, v, i in steps)}</div></div></section>'''

    offer = f'''<section class="sp-offer" data-tone="dark"><div class="wrap sp-offer-in">
<div><p class="label">{t("Founding clients", "Clientes fundadores")}</p><h2>{t("I build your database free.", "Construyo tu base de datos sin costo.")}<br><em>{t("I invest my time.", "Te invierto mi tiempo.")}</em></h2>
<p class="terms">{t("Your database, connected to your tools, 5 automations and 1 hour of on-site training. Free for a few founding clients, while I have the time to build them.", "Tu base de datos, conectada a tus herramientas, 5 automatizaciones y 1 hora de capacitación en tu negocio. Sin costo para pocos clientes fundadores, mientras tenga tiempo para construirlos.")}</p></div>
<a class="btn light" href="{home}#offer">{t("Book 15 minutes", "Agenda 15 minutos")} {icon("send")}</a></div>
<div class="wrap sp-more">{''.join(f'<a href="{root}{"es/" if es else ""}spaces/{o}/index.html"><small>{t("Another example", "Otro ejemplo")}</small><b>{L(ED[o]["name"])}</b><span>{L(ED[o]["hook"])} →</span></a>' for o in pg["others"])}</div></section>'''

    foot = f'''</main><footer data-tone="dark"><div class="wrap foot-in"><a class="brand" href="{home}" aria-label="Peregrin3">{MARK}<span>Peregrin<b>3</b></span></a>
<p>{t("Your business. Your data. Your intelligence.", "Tu negocio. Tus datos. Tu inteligencia.")}</p>
<nav aria-label="{t('Footer', 'Pie de página')}"><a href="{LOGIN}">{t("Client Login", "Acceso clientes")}</a><a href="mailto:{CONTACT}">{t("Contact", "Contacto")}</a><a lang="{'en' if es else 'es'}" href="{peer}">{t("Español", "English")}</a></nav></div></footer>
</body></html>
'''
    return head + hero + dashboard + automations + connect + offer + foot


if __name__ == "__main__":
    for es in (False, True):
        for slug in PAGES:
            d = ROOT / ("es" if es else "") / "spaces" / slug
            d.mkdir(parents=True, exist_ok=True)
            (d / "index.html").write_text(render(slug, es), encoding="utf-8")
    print("wrote 6 Space pages")
