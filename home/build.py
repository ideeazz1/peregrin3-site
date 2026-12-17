"""Render both static homepages. Run with Python 3 from any directory."""
from pathlib import Path
from html import escape
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
LIVE = "https://peregrin3.com"
EMAIL = "mailto:ivan@ivanadiaz.com?subject="
from spaces import capabilities, spaces
from command_center import dashboard
from showcase import showcase
from illustrations import ecosystem, notebook

cases = [
    (("Tax & multiservice", "Impuestos y multiservicios"), ("One tax return. A much bigger picture.", "Una declaración cuenta solo parte de la historia."),
     ("At her tax appointment, Ana mentions starting a delivery business. With her permission, link the business to her client file and ask whether she needs monthly bookkeeping. Her truck registration is another reason to follow up.", "En su cita de impuestos, Ana cuenta que abrió un negocio de reparto. Con su permiso, vincula la empresa a su expediente y pregúntale si necesita contabilidad mensual. El registro de su camión también da pie a otra conversación."),
     [("Tax return filed", "Declaración presentada"), ("Delivery business identified", "Negocio de reparto identificado"), ("Offer monthly bookkeeping", "Ofrecer contabilidad mensual")]),
    (("Insurance", "Seguros"), ("A renewal worth a conversation.", "Una renovación que merece una llamada."),
     ("A contractor adds a vehicle during the policy year. Link the change to the account and renewal date so the agent can review coverage with the owner.", "Un contratista incorpora un vehículo durante la vigencia de su póliza. Vincula el cambio con la cuenta y la fecha de renovación para revisar la cobertura con el dueño."),
     [("Vehicle added", "Vehículo añadido"), ("Policy linked", "Póliza vinculada"), ("Review coverage", "Revisar cobertura")]),
    (("Mortgage", "Hipotecas"), ("Pick up where the last conversation ended.", "Retoma la conversación donde quedó."),
     ("A borrower asked to revisit a renovation after closing. Connect the permission to follow up, the loan milestone and the original question so the advisor can call with context.", "Un cliente pidió hablar de una remodelación después del cierre. Vincula su permiso de contacto, la fecha de cierre y la consulta original para retomar el tema."),
     [("Request recorded", "Solicitud registrada"), ("Closing confirmed", "Cierre confirmado"), ("Schedule a check-in", "Agendar una llamada")]),
    (("Contractors", "Contratistas"), ("Catch a change before the final invoice.", "Detecta el cambio antes de facturar."),
     ("A homeowner approves extra tile in the kitchen. Connect that approval, the materials and the labor to the job so the office can include the change on the final invoice.", "Un propietario aprueba colocar más azulejo en la cocina. Vincula la autorización, el material y la mano de obra al proyecto para que la oficina incluya el cambio en la factura final."),
     [("Change requested", "Cambio solicitado"), ("Approval linked", "Aprobación vinculada"), ("Include the approved change on the invoice", "Incluir el cambio aprobado en la factura")]),
    (("Property management", "Administración de inmuebles"), ("One repair can reveal a recurring issue.", "Una reparación puede revelar un problema recurrente."),
     ("Link work orders to the unit, equipment and service warranty. A manager can see repeat repairs and decide whether to call the vendor before approving another bill.", "Vincula las órdenes de trabajo con la unidad, el equipo y la garantía. Así se pueden detectar reparaciones repetidas y consultar al proveedor antes de autorizar otro gasto."),
     [("Repair logged", "Reparación registrada"), ("Warranty found", "Garantía localizada"), ("Review vendor options", "Evaluar opciones de servicio")]),
    (("Professional services", "Servicios profesionales"), ("Know when a project has outgrown its scope.", "Reconoce cuándo cambió el alcance."),
     ("Connect a signed agreement, time records and new client requests. The partner can decide which work is covered and what needs a new proposal.", "Reúne el contrato, las horas trabajadas y las nuevas solicitudes. La persona responsable puede decidir qué cubre el acuerdo y qué requiere otra propuesta."),
     [("Request received", "Solicitud recibida"), ("Agreement matched", "Contrato localizado"), ("Prepare a scope review", "Revisar el alcance")]),
    (("Truck dispatch", "Despacho de camiones"), ("A return load before the truck heads home.", "Una carga antes de volver a casa."),
     ("One of 200 trucks across Texas has unloaded in Waco. Its dry van is headed home to Dallas. A regular shipper needs that trailer type for a 3 PM Waco pickup going the same way. Dispatch can check the rate, timing and driver availability before accepting.",
      "Uno de los 200 camiones que recorren Texas acaba de descargar en Waco. La caja seca vuelve a Dallas. Un cliente habitual necesita ese tipo de remolque para recoger carga a las tres con el mismo destino. El equipo puede revisar la tarifa, el horario y la disponibilidad del conductor antes de aceptar."),
     [("Empty in Waco", "Vacío en Waco"), ("Customer freight to Dallas", "Carga de un cliente para Dallas"), ("Call to confirm the load", "Llamar para confirmar la carga")])
]
myths = [
    (("A CRM tells me everything about a client.", "Mi CRM ya me dice todo del cliente."), ("A contact card holds a name. Linking the company, assets and service history explains why a call matters.", "Una ficha guarda un nombre. La empresa, sus activos y su historial explican por qué conviene llamar.")),
    (("Automation and intelligence do the same job.", "Automatización e inteligencia hacen lo mismo."), ("A rule sends the reminder. Connected records help you decide whether the reminder still makes sense.", "Una regla envía el recordatorio. Los datos conectados te ayudan a decidir si todavía tiene sentido enviarlo.")),
    (("AI can fix the process on its own.", "La IA puede arreglar el proceso por sí sola."), ("A good process starts with reliable information, clear decisions and someone responsible for exceptions.", "Un buen proceso empieza con información confiable, decisiones claras y una persona que atienda las excepciones.")),
    (("One more app will create more value.", "Otra aplicación me dará más valor."), ("Start with the decision you need to make. Sometimes a connection between two existing tools is enough.", "Empieza por la decisión que necesitas tomar. A veces basta con conectar dos herramientas que ya usas.")),
    (("Growth means finding new clients.", "Crecer exige conseguir más clientes."), ("Your current clients may already need another service you offer. Their history helps you ask the right question.", "Tus clientes actuales quizá necesiten otro de tus servicios. Su historial te orienta para hacer la pregunta adecuada.")),
    (("A custom system means starting over.", "Un sistema a medida exige empezar de cero."), ("Keep the tools that serve you. We look at the gaps between them and design around available access.", "Conserva las herramientas que te sirven. Revisamos los vacíos entre ellas y diseñamos según los accesos disponibles.")),
    (("I need to become a technology expert.", "Tengo que volverme experto en tecnología."), ("You bring the business judgment. Ivan translates it into a system your team can use and maintain.", "Tú conoces el negocio. Ivan convierte ese conocimiento en un sistema que tu equipo pueda usar y mantener."))
]
products = [
    ("nido","Nido",("Tax preparation", "Preparación de impuestos"), ("Clients often arrive unsure what to bring. A bilingual checklist turns their tax situation into a practical document list.", "Muchos clientes llegan sin saber qué llevar. Una lista bilingüe les indica qué documentos reunir según su situación fiscal.")),
    ("jobswoop","JobSwoop",("Career services", "Servicios de empleo"), ("Job seekers repeat the same information across searches. One guided intake captures their experience and preferences for full-time roles or internships.", "Buscar trabajo implica repetir los mismos datos. Un formulario guiado reúne experiencia y preferencias para puestos de tiempo completo o prácticas.")),
    ("bid-flight","Bid Flight",("Public contracting", "Contratación pública"), ("Local contracts are scattered across buyers. A searchable selection helps a business find relevant bids and review the original opportunity.", "Los contratos locales están repartidos entre distintas entidades. Un buscador permite encontrar licitaciones afines y consultar la convocatoria original."))
]

def render(spanish, space=None):
    def t(en, es): return es if spanish else en
    def local(pair): return t(*pair)
    directory = ("es/" if spanish else "") + (f"spaces/{space['slug']}/" if space else "")
    prefix = "../" * directory.count("/") or "./"
    section_home = (prefix + ("es/" if spanish else "") + "index.html") if space else ""
    peer = prefix + ("" if spanish else "es/") + (f"spaces/{space['slug']}/" if space else "") + "index.html"
    route = f"spaces/{space['slug']}/" if space else ""
    lang = t("en", "es")
    a = prefix + "home/assets/"
    def mail(pair): return EMAIL + quote(local(pair))
    contact = mail(("Peregrin3 — Let's discuss my business", "Peregrin3 — Hablemos de mi negocio"))
    login = "https://peregrin3-client-rooms.fly.dev/rooms/"
    mark = '<svg class="mark" viewBox="0 0 320 320" aria-hidden="true"><rect width="320" height="320" rx="72" fill="#0B1118"/><g transform="translate(52 12) scale(0.92)"><path d="M 40 160 C 100 130, 175 100, 170 55 C 166 20, 120 12, 96 34 C 78 50, 76 90, 78 130 C 80 165, 86 190, 104 210" fill="none" stroke="#EDF5FA" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(104 210) rotate(48) scale(1.4) translate(26 0)"><path d="M46 2 L40 -2 C36 -8 28 -10 20 -8 C6 -6 -10 -14 -40 -30 C-24 -12 -18 -6 -22 0 L-40 4 L-20 8 C-6 10 10 10 22 8 C32 6 40 6 46 2 Z" fill="#D99065"/><circle cx="32" cy="-1" r="2.6" fill="#0B1118"/></g></g></svg>'
    brand = mark + '<span>Peregrin<span class="brand-three">3</span></span>'
    def cta(href, label, style="button"):
        return f'<a class="{style}" href="{href}">{label} <span aria-hidden="true">↗</span></a>'
    def label(text): return f'<p class="label"><i></i>{text}</p>'
    def space_card(item):
        href = f"spaces/{item['slug']}/index.html"
        return f'''<a class="space-card" id="case-{item['case']}" href="{href}">
          <img src="{a}{item['photo']}.webp" loading="lazy" width="1120" height="680" alt="">
          <div><h3>{local(item['name'])}</h3><p>{local(item['hook'])}</p><span aria-hidden="true">↗</span></div></a>'''

    def secondary_case(i):
        name, heading, desc, _ = cases[i]
        return f'<article id="case-{i}"><h3>{local(name)}</h3><p>{local(desc)}</p></article>'

    def comparison(connected):
        if connected:
            rows=[("Ana's truck", "Camión de Ana"), ("Registration due in June", "Registro vence en junio"), ("Owner to confirm with Ana", "Responsable: confirmar con Ana")]
        else:
            rows=[("Ana · Tax file", "Ana · Expediente fiscal"), ("Truck · Vehicle list", "Camión · Lista de vehículos"), ("June · Calendar", "Junio · Calendario")]
        return ''.join('<li>'+local(row)+'</li>' for row in rows)
    room_features=[("Bids & opportunities", "Licitaciones y oportunidades"), ("Document review & Google Drive uploads", "Revisión de documentos y carga a Google Drive"), ("Messages & progress updates", "Mensajes y avances del proyecto"), ("Assistant & shared idea planning", "Asistente y desarrollo conjunto de ideas")]
    title=t("Peregrin3 | Custom systems for small businesses","Peregrin3 | Sistemas a medida para pequeños negocios")
    desc=t("Connect the tools, client relationships and service history your business already has. Build a custom system with Ivan Diaz.", "Conecta las herramientas, las relaciones y el historial de servicios de tu negocio. Diseña un sistema a medida con Ivan Diaz.")
    if space:
        title = local(space["name"]) + " | Peregrin3"
        desc = local(space["hook"])
    preview_image = f"assets/{space['photo']}.webp" if space else f"review/{lang}-desktop-dashboard.webp"
    head = f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#23272B">
<link rel="canonical" href="{LIVE}/{directory}"><link rel="alternate" hreflang="en" href="{LIVE}/{route}"><link rel="alternate" hreflang="es" href="{LIVE}/es/{route}">
<link rel="icon" href="{prefix}home/assets/peregrin3-mark-email.png"><link rel="apple-touch-icon" href="{prefix}preview-card.png">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{LIVE}/{directory}"><meta property="og:image" content="{LIVE}/home/{preview_image}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{a}fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{prefix}home/home.css"><script defer src="{prefix}home/home.js"></script>
<script>if(location.hostname==='peregrin3.com'||location.hostname==='www.peregrin3.com'){{const s=document.createElement('script');s.src='/config/plausible.js';s.defer=true;document.head.append(s)}}</script></head>
<body id="top"><a class="skip" href="#main">{t("Skip to content","Saltar al contenido")}</a>
<header><div class="wrap mast"><a class="brand" href="{section_home or '#top'}">{brand}</a><nav aria-label="{t('Main navigation','Navegación principal')}"><a href="{section_home}#build">{t('Platform','Plataforma')}</a><a href="{section_home}#industries">{t('Industries','Sectores')}</a><a href="{section_home}#fleet">{t('Our work','Proyectos')}</a><a href="{section_home}#architect">{t('Build with Ivan','Crea con Ivan')}</a></nav>
<div class="head-actions"><a class="language" lang="{t('es','en')}" hreflang="{t('es','en')}" href="{peer}">{t('Español','English')}</a><a class="login" href="{login}">{t('Client Login','Acceso clientes')} <span aria-hidden="true">↗</span></a></div></div></header>'''
    lending = '<a href="/commercial-lending/">Commercial Lending · Coming soon</a>' if not spanish and not space else ''
    foot = f'''</main><footer id="contact"><div class="wrap foot"><a class="brand" href="#top">{brand}</a><p>{t('Your business. Your data. Your intelligence. Your opportunities.','Tu negocio. Tus datos. Tu inteligencia. Tus oportunidades.')}</p>{lending}<a href="{contact}">{t('Contact Ivan','Contacta a Ivan')} ↗</a></div></footer></body></html>'''
    if space:
        steps = [
            (t("Bring together", "Qué reunir"), local(space["inputs"])),
            (t("Team decision", "Qué decidir"), local(space["decision"])),
            (t("Measure the difference", "Qué medir"), local(space["measure"]))
        ]
        subject = mail((f"Peregrin3 — {space['name'][0]} Space", f"Peregrin3 — Espacio de {space['name'][1]}"))
        return head + f'''<main id="main" class="industry-page"><section class="wrap detail-hero">
        <div><a class="back" href="{section_home}#industries">← {t('Industry Spaces','Espacios por sector')}</a>
        {label(local(space['name']))}<h1>{local(space['hook'])}</h1><p>{local(space['intro'])}</p>
        {cta(subject,t("Explore this with Ivan","Explóralo con Ivan"),"button dark")}</div>
        <figure><video controls playsinline preload="none" poster="{a}{space['film']}-{lang}.webp" src="{a}{space['film']}-{lang}.mp4" aria-label="{local(space['hook'])}"></video>
        <figcaption>{t("Illustrative story · 5 seconds","Ejemplo ilustrativo · 5 segundos")}</figcaption></figure></section>
        <section data-header-tone="carbon" class="detail-band"><div class="wrap section"><h2>{t('Inside this Space','Dentro de este espacio')}</h2>
        <p>{local(space['audience'])}</p><div class="measure-grid">{''.join(f'<article><h3>{name}</h3><p>{value}</p></article>' for name,value in steps)}</div></div></section>
        <section class="wrap section detail-notes"><div>{label(t("Design example","Ejemplo de diseño"))}<h2>{t("Start with your existing tools.","Empieza con tus herramientas actuales.")}</h2></div>
        <div><p>{local(space['tools'])}</p><p>{local(space['difference'])}</p><p class="fine">{t("Proposed implementation. Data access, permissions and available integrations must be confirmed for each business.","Implementación propuesta. Los accesos, permisos e integraciones disponibles se confirman con cada negocio.")}</p></div></section>''' + foot

    beats = [
        t("A customer changes an order.", "Un cliente cambia su pedido."),
        t("The signed change meets the original quote.", "El cambio firmado se vincula con la cotización."),
        t("Your teammate knows what to invoice.", "Tu compañero sabe qué facturar.")
    ]
    head = head.replace("</head>", f'<link rel="stylesheet" href="{prefix}home/showcase.css?v=cpa1"><script defer src="{prefix}home/showcase.js?v=cpa1"></script><link rel="stylesheet" href="{prefix}home/previews.css"><link rel="stylesheet" href="{prefix}home/instrument/story.css"><link rel="stylesheet" href="{prefix}home/instrument/dashboard.css"><script defer src="{prefix}home/instrument/story.js"></script><script defer src="{prefix}home/instrument/live.js"></script></head>')
    database_request = mail(("Request my free business database, 5 automations and 1-hour on-site consultation", "Solicitud gratuita de base de datos, 5 automatizaciones y consulta de una hora en mi negocio"))
    head = head.replace("</head>", f'<link rel="stylesheet" href="{prefix}home/headlines.css"><script defer src="{prefix}home/headlines.js"></script></head>')
    headlines = [
        t(("Stop adapting to software.", "Make it adapt to you."), ("¿Adaptarte al software?", "Que se adapte a ti.")),
        t(("Own your data.", "Decide what it does."), ("Tus datos son tuyos.", "Tú decides cómo usarlos.")),
        t(("A client is due for renewal.", "Your system follows up."), ("¿Ya toca renovar?", "Tu sistema avisa al cliente.")),
        t(("Your business. Your rules.", "Your own platform."), ("Tu negocio. Tus reglas.", "Tu propia plataforma.")),
        t(("Imagine how it should work.", "We’ll build it."), ("Imagina cómo funcionaría.", "Nosotros lo creamos.")),
        t(("If you took tomorrow off,", "what would stop?"), ("Si mañana te tomaras el día,", "¿qué se detendría?")),
        t(("That quote you sent Friday.", "Who followed up?"), ("La cotización del viernes.", "¿Quién le dio seguimiento?")),
        t(("What if your software", "handled the follow-up?"), ("¿Y si tu sistema", "le diera seguimiento?")),
        t(("What if your next sale", "is in last year’s client list?"), ("¿Y si tu próxima venta", "está en tu lista de clientes?")),
        t(("Finish this sentence.", "“I wish my software could…”"), ("Completa la frase.", "«Ojalá mi sistema pudiera…»")),
        t(("You bring the idea.", "We’ll build it around you."), ("Tú pones la idea.", "La hacemos a tu medida.")),
    ]
    messages = ''.join(
        f'<span{"" if i == 0 else " hidden"}>{escape(first)} <em>{escape(second)}</em></span>'
        for i, (first, second) in enumerate(headlines)
    )
    hero = f'''<main id="main"><section class="platform-hero wrap">
      <div class="promise"><div class="headlines">
      <h1 aria-live="off">{messages}</h1>
      <button type="button" class="headline-toggle" hidden data-pause="{t('Pause headlines','Pausar titulares')}" data-play="{t('Play headlines','Reproducir titulares')}">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path/></svg>
      </button></div>
      <div class="hero-offer"><p>{t("A custom database, 5 automations and a 1-hour on-site consultation. All free.","Una base de datos a medida, 5 automatizaciones y una hora de consulta en tu negocio. Todo gratis.")}</p>
      {cta(database_request,t("Get the free offer","Solicitar la oferta gratuita"),"button dark")}</div></div>
      {showcase(t, lang, prefix)}
      <details id="fleet-demo" class="fleet-demo"><summary>{t("Explore the full fleet dashboard","Explorar el panel completo de la flota")}</summary>
      <div class="surface" data-assembly="{prefix}home/instrument/assembly.svg">
        <noscript><div class="instrument-static"><img loading="lazy" src="{prefix}home/instrument/assembly.svg" alt=""/>
        <p>{t("Fictional demo · T-17 is free in Waco at 2 PM. A shipper needs a dry van to Dallas at 3 PM. Review the $425 offer before booking.", "Demo ficticia · El T-17 queda libre en Waco a las 2. Un cliente necesita una caja seca para Dallas a las 3. Revisa la oferta de $425 antes de reservar.")}</p></div></noscript>
        <div class="space-stage">{dashboard(t, login, mark)}</div>
      </div></details>
      <details class="handoff-demo"><summary>{t("Watch a five-second handoff","Ver el traspaso en cinco segundos")}</summary><figure class="platform-film"><video playsinline muted preload="none" data-src="{a}platform-handoff.mp4" poster="{a}platform-handoff.webp" aria-hidden="true"></video>
      <div class="film-titles" aria-hidden="true"><small>{t("Illustrative film · The order change","Ejemplo ilustrativo · El cambio de pedido")}</small>{''.join(f'<strong data-beat{"" if i==2 else " hidden"}>{beat}</strong>' for i,beat in enumerate(beats))}</div>
      <button class="film-control" hidden type="button" data-play="{t('Play film','Reproducir video')}" data-pause="{t('Pause film','Pausar video')}" data-replay="{t('Replay film','Volver a ver')}">▶</button>
      <figcaption class="sr">{' '.join(beats)}</figcaption></figure></details></section>'''
    platform = f'''<section data-header-tone="carbon" id="build" class="capability-band"><div class="wrap section capability-layout">
      <div>{label(t("The platform","La plataforma"))}<h2>{t("Give your team the whole picture.","Que tu equipo vea el panorama completo.")}</h2>
      <p>{t("These are design options for your custom platform. Ivan works with your team to decide what to build and which tools to connect.","Estas son opciones para diseñar tu plataforma. Ivan trabaja con tu equipo para decidir qué crear y qué herramientas conectar.")}</p>{ecosystem(t)}</div>
      <div class="capabilities">{''.join(f'<details name="capability" id="feature-{name[0]}"><summary><b>{local(name)}</b><span>{local(tag)}</span></summary><p>{local(example)}</p></details>' for name,tag,example in capabilities)}</div></div></section>'''
    industry = f'''<section class="wrap section industry-section" id="industries">{label(t("Industry Spaces","Espacios por sector"))}
      <div class="section-head"><h2>{t("One foundation. Your way of working.","Una base común. Tu forma de trabajar.")}</h2>
      <p>{t("Explore how the same platform could fit three different teams.","Descubre cómo una misma plataforma puede adaptarse a tres equipos distintos.")}</p></div>
      <div class="space-cards">{''.join(space_card(item) for item in spaces)}</div>
      <details class="other-spaces"><summary>{t("Examples for other teams","Ejemplos para otros equipos")}</summary>
      <div>{''.join(secondary_case(i) for i in (1,2,4,5))}</div></details></section>'''
    compare = f'''<section class="section wrap compare-section" id="compare"><div>{label(t('A closer look','En la práctica'))}<h2>{t("More software isn't always the answer.","Más software no siempre es la respuesta.")}</h2><details class="myth-collection"><summary>{t("Seven common questions","Siete preguntas frecuentes")}</summary><div class="myths">{''.join(f'<details><summary>{local(m[0])}</summary><p>{local(m[1])}</p></details>' for m in myths)}</div></details></div>
<div class="compare-card"><div class="paper-label">{t("One client's file","El expediente de un cliente")}</div><div class="switch" hidden><button data-compare="0">{t('Before','Antes')}</button><button data-compare="1">{t('After','Después')}</button></div>
{''.join(f'<div class="comparison view-{i}" data-view><h3>{text}</h3><ul>{comparison(i)}</ul><p>{note}</p></div>' for i,(text,note) in enumerate([(t('Three separate records.','Tres registros sueltos.'),t('Who needs a call? Someone has to piece it together.','¿A quién llamamos? Alguien tiene que reunir las pistas.')),(t('One clear next step.','Un siguiente paso claro.'),t('The owner can review the deadline and ask Ana whether she needs help renewing.','La persona a cargo puede revisar la fecha y preguntarle a Ana si necesita ayuda con la renovación.'))]))}</div></section>
'''
    room = f'''<section data-header-tone="carbon" class="room-section" id="aerie"><div class="wrap section room-grid"><div>{label(t('The Aerie · Client Room','The Aerie · Sala de clientes'))}<h2>{t('A place to work together.','Un espacio para trabajar juntos.')}</h2><p>{t('Bring a bid, a document or a new idea into the conversation with Ivan. This notebook illustrates the proposed Client Room. Existing account holders can use Client Login.', 'Revisa con Ivan una licitación, un documento o una idea nueva. Este cuaderno ilustra la sala de clientes propuesta. Si ya tienes cuenta, usa el acceso para clientes.')}</p>{cta(login,t('Client Login','Acceso para clientes'))}</div><div class="room-preview"><div class="paper-label">{t('Workspace concept','Concepto de la sala')}</div><h3>{t('Project notebook','Cuaderno del proyecto')}</h3>{notebook(t, room_features)}<small>{t('Proposed features · sample view','Funciones propuestas · vista de ejemplo')}</small></div></div></section>
'''
    work = f'''<section class="section wrap" id="fleet">{label(t('Selected work','Proyectos realizados'))}<h2>{t("See what we've built.","Conoce lo que hemos creado.")}</h2><div class="products">{''.join(f'<a class="product" href="{LIVE}/{key}/"><img loading="lazy" width="1050" height="665" src="{a}{key}.webp" alt="{t("Screenshot of","Captura de")} {name}"><div><small>{local(category)}</small><h3>{name} <span aria-hidden="true">↗</span></h3><p>{local(summary)}</p></div></a>' for key,name,category,summary in products)}</div></section>
'''
    architect = f'''<section data-header-tone="sand" class="sand-section" id="architect"><div class="wrap section architect"><img class="offer-logo" src="{a}peregrin3-p-copper.svg" loading="lazy" width="230" height="230" alt="Peregrin3"><div>{label(t("Build with Ivan","Crea con Ivan"))}<h2>{t("A database, 5 automations and a 1-hour on-site consultation. FREE.","Una base de datos, 5 automatizaciones y una hora de consulta en tu negocio. GRATIS.")}</h2><p>{t("Show me one task your team keeps doing by hand. We’ll start there.","Muéstrame una tarea que tu equipo sigue haciendo a mano. Empecemos por ahí.")}</p>{cta(database_request,t("Request my free consultation","Solicitar mi consulta gratuita"),'button dark')}</div></div></section>
'''
    return head + hero + platform + industry + room + work + compare + architect + foot

if __name__ == "__main__":
    for directory, spanish in [(ROOT, False), (ROOT / "es", True)]:
        directory.mkdir(exist_ok=True)
        # Homepages are rendered by home/intelligent.py since the 2026-12 redesign.

        for item in spaces:
            space_dir = directory / "spaces" / item["slug"]
            space_dir.mkdir(parents=True, exist_ok=True)
            (space_dir / "index.html").write_text(render(spanish, item), encoding="utf-8")
