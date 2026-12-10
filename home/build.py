"""Render both static homepages. Run with Python 3 from any directory."""
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
LIVE = "https://peregrin3.com"
EMAIL = "mailto:ivan@ivanadiaz.com?subject="
# The two columns form complete, independently authored versions of each story.
stories = [
    ("dispatch", ("Texas dispatch · A working example", "Despacho en Texas · Un ejemplo"),
     ("Why drive", "¿Por qué regresar"), ("home empty?", "con la caja vacía?"),
     ("We build custom systems that connect truck schedules with customer loads. See who needs a pickup on a route you’re already running.",
      "Conectamos los horarios de tus camiones con las cargas de tus clientes. Descubre quién necesita una recogida en una ruta que ya haces."),
     ("See the Waco example", "Ver el ejemplo de Waco"), "#case-6", ("", ""), []),
    ("software", ("The intelligence layer", "Herramientas conectadas"),
     ("Keep your software.", "Conserva tu software."), ("Make it smarter.", "Dale más alcance."),
     ("Your dispatch board shows an empty truck in Waco. A customer email asks for a 3 PM pickup to Dallas. Bring them together before the truck heads home.",
      "Tu tablero muestra un camión vacío en Waco. Un cliente pide por correo una recogida a las tres rumbo a Dallas. Cruza los datos antes del regreso."),
     ("Explore the connections", "Explora las conexiones"), "#case-6",
     ("One return trip to check", "Un viaje de regreso por revisar"),
     [("Waco unload", "Descarga en Waco"), ("Dry van", "Caja seca"), ("3 PM pickup", "Recogida a las 3"), ("Confirm the load with the shipper", "Confirma la carga con el cliente")]),
    ("opportunities", ("Revenue intelligence", "Oportunidades en tu cartera"),
     ("Find opportunities", "Encuentra oportunidades"), ("within your own business.", "en tu propio negocio."),
     ("See which clients need a renewal, a check-in or another service you already offer.",
      "Descubre quién tiene una renovación pendiente, a quién conviene llamar y quién podría necesitar otro de tus servicios."),
     ("Explore a business example", "Ver un ejemplo"), "#industries",
     ("From client files to a call list", "De expedientes a llamadas"),
     [("Review client files", "Revisar expedientes"), ("Bookkeeping review", "Revisar contabilidad"), ("June renewal", "Renovar en junio"), ("Overdue check-in", "Retomar el contacto")]),
    ("starter", ("Featured promotion", "Promoción destacada"),
     ("Your business.", "Tu negocio."), ("Your first custom system.", "Tu primer sistema a medida."),
     ("A custom business database, five automated workflows and one hour of hands-on training with Ivan.",
      "Una base de datos a medida, cinco flujos automatizados y una hora de capacitación práctica con Ivan."),
     ("Ask about the starter system", "Pregunta por el sistema inicial"), "starter-mail",
     ("Inside the starter system", "Qué incluye tu sistema"),
     [("Custom database", "Base a medida"), ("Five automated workflows", "Cinco flujos automatizados"), ("One hour of hands-on training", "Una hora de capacitación práctica")]),
    ("workshop", ("Idea accelerator", "De la idea al prototipo"),
     ("Bring your creative", "Dale vida a"), ("ideas to life.", "tus ideas."),
     ("Sketch it with Ivan. Build together. Depending on scope, take home a prototype or an implementation plan.",
      "Dibuja tu idea con Ivan y construyan juntos. Según el alcance, llévate un prototipo o un plan para ponerlo en marcha."),
     ("Let's build together.", "Construyamos juntos."), "build-mail",
     ("A quote builder, from sketch to screen", "Un cotizador, del boceto a la pantalla"),
     [("Sketch", "Boceto"), ("Blueprint", "Plano"), ("Prototype", "Prototipo")])
]
next_questions = [
    ("How did dispatch find that load?", "¿Cómo encontró esa carga el equipo?"),
    ("Who else needs a call?", "¿A quién más conviene llamar?"),
    ("What would we build first?", "¿Qué crearíamos primero?"),
    ("What could you build with Ivan?", "¿Qué podrías crear con Ivan?"),
    ("Which truck could take the load?", "¿Qué camión podría llevar la carga?")
]
pillars = [
    (("Database architecture", "Arquitectura de datos"), ("Give each client, household, company, asset and transaction a place in the same story.", "Reúne a cada cliente, familia, empresa y activo con las operaciones que les corresponden."), ("Link the truck to its owner", "Vincula el camión con su dueña")),
    (("Workflow automation", "Automatización de procesos"), ("Move real work forward with rules for who qualifies, who approves and what happens when something is missing.", "Define quién cumple los requisitos, quién aprueba y qué hacer si falta un documento."), ("Route an incomplete renewal", "Asigna una renovación incompleta")),
    (("Business intelligence", "Inteligencia de negocio"), ("Spot an approaching deadline, a profitable service or a relationship that needs attention.", "Detecta vencimientos, servicios rentables y relaciones que requieren atención."), ("Flag a service to discuss", "Señala un servicio para conversar")),
    (("Consoles and registries", "Paneles y registros"), ("See who owns the next step, what was decided and what still needs a follow-up.", "Consulta quién lleva el caso, qué se decidió y qué sigue pendiente."), ("Record the owner's decision", "Registra la decisión de la dueña"))
]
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
# Preserve the original numeric deep links while putting the three target audiences first.
case_order = (6, 0, 3, 1, 2, 4, 5)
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

def render(spanish):
    def t(en, es): return es if spanish else en
    def local(pair): return t(*pair)
    prefix = "../" if spanish else "./"
    lang = t("en", "es")
    a = prefix + "home/assets/"
    def mail(pair): return EMAIL + quote(local(pair))
    contact = mail(("Peregrin3 — Let's discuss my business", "Peregrin3 — Hablemos de mi negocio"))
    login = LIVE + "/private/login.html"
    mark = '<svg class="mark" viewBox="0 0 64 48" aria-hidden="true"><path d="M3 3 47 18Q53 15 60 19L63 23 54 24Q40 36 25 36L12 44 21 31 3 32 18 25Z" fill="currentColor"/></svg>'
    brand = mark + '<span>Peregrin<span class="brand-three">3</span></span>'
    def cta(href, label, style="button"):
        return f'<a class="{style}" href="{href}">{label} <span aria-hidden="true">↗</span></a>'
    def label(text): return f'<p class="label"><i></i>{text}</p>'
    def slide(i,story):
        key, tag, title, accent, desc, button, href, caption, chips = story
        href = {"starter-mail":mail(("Starter system inquiry", "Consulta sobre el sistema inicial")), "build-mail":mail(("Idea accelerator session", "Sesión para desarrollar mi idea"))}.get(href,href)
        notes = "".join(f'<span class="node"><i aria-hidden="true"></i>{local(item)}</span>' for item in chips)
        if key == "dispatch":
            description = t("An empty truck in Waco is heading to Dallas. A Waco shipper has a 3 PM pickup to Dallas. Dispatch can call to confirm the match.", "Un camión vacío en Waco vuelve a Dallas. Un cliente tiene carga para Dallas a las tres. El equipo puede llamar para confirmar.")
            visual = f'''<div class="hero-visual film"><img src="{a}dispatch-{lang}.webp" alt="{description}" width="960" height="720" fetchpriority="high">
              <video data-src="{a}dispatch-{lang}.mp4" muted playsinline preload="none" aria-hidden="true" hidden></video></div>'''
        else:
            visual = f'''<div class="hero-visual"><img src="{a}{key}.webp" alt="" width="900" height="680" loading="lazy">
              <div class="story-note"><div class="note-title">{local(caption)}</div><div class="diagram">{notes}</div></div></div>'''
        lead = "h2"
        return f'''<article class="slide {key}" data-slide {'' if i==0 else 'hidden'}>
          <div class="hero-copy">{label(local(tag))}<{lead}>{local(title)} <em>{local(accent)}</em></{lead}>
          <p class="lede">{local(desc)}</p>{cta(href,local(button))}</div>
          {visual}</article>'''
    def case_panel(i,entry):
        tab,title,desc,steps=entry
        context = ""
        if i == 0:
            context = '<p class="case-context">' + t("The same office may handle business formation, notary work or insurance. Compare staff time spent rebuilding a file and renewals reviewed before their deadlines to assess the value of connecting these services.", "La misma oficina puede ofrecer trámites para abrir empresas, servicios notariales o seguros. Para evaluar el valor de conectar estos servicios, compara cuánto tarda el equipo en reunir un expediente y cuántas renovaciones revisa a tiempo.") + '</p>'
            context += f'''<details class="case-film"><summary>{t("Watch Ana’s truck renewal example", "Ver el ejemplo de renovación de Ana")}</summary><video controls playsinline preload="none" poster="{a}ana-{lang}.webp" src="{a}ana-{lang}.mp4" aria-label="{t("Ana’s tax visit and truck renewal", "La cita de Ana y la renovación de su registro")}"></video></details>'''
        return f'''<article class="case-panel" id="case-{i}" data-case-panel><div><h3>{local(title)}</h3><p>{local(desc)}</p>{context}</div>
        <ol class="case-path">{''.join('<li>'+local(step)+'</li>' for step in steps)}</ol></article>'''
    def comparison(connected):
        if connected:
            rows=[("Ana's truck", "Camión de Ana"), ("Registration due in June", "Registro vence en junio"), ("Owner to confirm with Ana", "Responsable: confirmar con Ana")]
        else:
            rows=[("Ana · Tax file", "Ana · Expediente fiscal"), ("Truck · Vehicle list", "Camión · Lista de vehículos"), ("June · Calendar", "Junio · Calendario")]
        return ''.join('<li>'+local(row)+'</li>' for row in rows)
    room_features=[("Bids & opportunities", "Licitaciones y oportunidades"), ("Document review & Google Drive uploads", "Revisión de documentos y carga a Google Drive"), ("Messages & progress updates", "Mensajes y avances del proyecto"), ("Assistant & shared idea planning", "Asistente y desarrollo conjunto de ideas")]
    title=t("Peregrin3 | Custom systems for small businesses","Peregrin3 | Sistemas a medida para pequeños negocios")
    desc=t("Connect the tools, client relationships and service history your business already has. Build a custom system with Ivan Diaz.", "Conecta las herramientas, las relaciones y el historial de servicios de tu negocio. Diseña un sistema a medida con Ivan Diaz.")
    return f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#23272B">
<link rel="canonical" href="{LIVE}/{t('','es/')}"><link rel="alternate" hreflang="en" href="{LIVE}/"><link rel="alternate" hreflang="es" href="{LIVE}/es/">
<link rel="icon" href="{prefix}favicon.png"><link rel="apple-touch-icon" href="{prefix}preview-card.png">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{LIVE}/{t('','es/')}"><meta property="og:image" content="{LIVE}/home/assets/dispatch-yard.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{a}fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{prefix}home/home.css"><script defer src="{prefix}home/home.js"></script>
<noscript><style>.hero .slide[hidden]{{display:grid!important;margin-top:3rem}}.hero{{padding-bottom:2rem}}</style></noscript>
<script>if(location.hostname==='peregrin3.com'||location.hostname==='www.peregrin3.com'){{const s=document.createElement('script');s.src='/config/plausible.js';s.defer=true;document.head.append(s)}}</script></head>
<body id="top"><a class="skip" href="#main">{t("Skip to content","Saltar al contenido")}</a>
<header><div class="wrap mast"><a class="brand" href="#top">{brand}</a><nav aria-label="{t('Main navigation','Navegación principal')}"><a href="#build">{t('How it works','Cómo funciona')}</a><a href="#industries">{t('Industries','Sectores')}</a><a href="#fleet">{t('Our work','Proyectos')}</a></nav>
<div class="head-actions"><a class="language" lang="{t('es','en')}" hreflang="{t('es','en')}" href="{t('es/index.html','../index.html')}">{t('Español','English')}</a><a class="login" href="{login}">{t('Client Login','Acceso clientes')} <span aria-hidden="true">↗</span></a></div></div></header>
<main id="main"><h1 class="sr">{t("Custom systems for small businesses","Sistemas a medida para pequeños negocios")}</h1><div class="hero-wrap"><section class="hero wrap" aria-label="{t('Business stories','Historias de negocios')}">
<nav class="audience-links" aria-label="{t('Choose your business','Elige tu actividad')}"><a href="#case-6">{t('I dispatch trucks','Coordino camiones')}</a><a href="#case-0">{t('I prepare taxes','Preparo impuestos')}</a><a href="#case-3">{t('I build and remodel','Construyo y remodelo')}</a></nav>
{''.join(slide(i,s) for i,s in enumerate(stories))}
<div class="story-controls" hidden><div class="story-count"><strong data-count>01</strong><span>/ 05</span></div><div class="story-tabs">{''.join(f'<button type="button" data-go="{i}" data-question="{local(next_questions[i])}" aria-label="{local(s[1])}" aria-current="{str(i==0).lower()}"><span></span></button>' for i,s in enumerate(stories))}</div><button class="next-story" data-next-question><b>{t("Up next","A continuación")}</b> <span>{local(next_questions[0])}</span></button><div class="players">
<button data-prev aria-label="{t('Previous story','Historia anterior')}">←</button><button data-pause aria-label="{t('Pause rotation','Pausar rotación')}" data-play-label="{t('Play rotation','Reproducir historias')}" data-pause-label="{t('Pause rotation','Pausar rotación')}">Ⅱ</button><button data-next aria-label="{t('Next story','Historia siguiente')}">→</button></div></div><span class="sr" data-announce role="status"></span></section></div>
<section class="section wrap" id="build"><div class="section-head"><div>{label(t('Four connected capabilities','Cuatro capacidades conectadas'))}<h2>{t('How the pieces fit together.','Así encajan las piezas.')}</h2></div><p>{t('Follow one truck renewal from a client record to a decision your team can act on.','Sigue la renovación de un camión desde el expediente del cliente hasta la decisión que toma tu equipo.')}</p></div>
<ol class="pillars">{''.join(f'<li><span class="pillar-icon icon-{i}" aria-hidden="true"><b></b></span><h3>{local(p[0])}</h3><p>{local(p[1])}</p><small>{local(p[2])}</small></li>' for i,p in enumerate(pillars))}</ol></section>
<section class="sand-section" id="industries"><div class="wrap section">{label(t('Industry stories','Historias por sector'))}<h2>{t('What could this look like in your business?','¿Cómo se vería en tu negocio?')}</h2>
<div class="case-options" hidden>{''.join(f'<button data-case="{i}" aria-controls="case-{i}">{local(cases[i][0])}</button>' for i in case_order)}</div>
<div class="cases">{''.join(case_panel(i,cases[i]) for i in case_order)}</div>
<p class="fine">{t('Illustrative scenarios. What can be connected depends on data access, client consent and applicable rules. Your team decides when to act.', 'Ejemplos ilustrativos. Las conexiones dependen del acceso a los datos, del consentimiento del cliente y de las normas aplicables. Tu equipo decide cuándo actuar.')}</p></div></section>
<section class="section wrap compare-section" id="compare"><div>{label(t('A closer look','En la práctica'))}<h2>{t("More software isn't always the answer.","Más software no siempre es la respuesta.")}</h2><div class="myths">{''.join(f'<details><summary>{local(m[0])}</summary><p>{local(m[1])}</p></details>' for m in myths)}</div></div>
<div class="compare-card"><div class="paper-label">{t("One client's file","El expediente de un cliente")}</div><div class="switch" hidden><button data-compare="0">{t('Before','Antes')}</button><button data-compare="1">{t('After','Después')}</button></div>
{''.join(f'<div class="comparison view-{i}" data-view><h3>{text}</h3><ul>{comparison(i)}</ul><p>{note}</p></div>' for i,(text,note) in enumerate([(t('Three separate records.','Tres registros sueltos.'),t('Who needs a call? Someone has to piece it together.','¿A quién llamamos? Alguien tiene que reunir las pistas.')),(t('One clear next step.','Un siguiente paso claro.'),t('The owner can review the deadline and ask Ana whether she needs help renewing.','La persona a cargo puede revisar la fecha y preguntarle a Ana si necesita ayuda con la renovación.'))]))}</div></section>
<section class="room-section" id="aerie"><div class="wrap section room-grid"><div>{label(t('The Aerie · Client Room','The Aerie · Sala de clientes'))}<h2>{t('A place to work together.','Un espacio para trabajar juntos.')}</h2><p>{t('Use the existing sign-in page for account access. This project notebook shows how the proposed collaborative room could work.', 'Usa la página de acceso para entrar con tu cuenta. Este cuaderno muestra cómo podría funcionar la sala de colaboración propuesta.')}</p>{cta(login,t('Client Login','Acceso para clientes'))}</div><div class="room-preview"><div class="paper-label">{t('Workspace concept','Concepto de la sala')}</div><h3>{t('Project notebook','Cuaderno del proyecto')}</h3><ul>{''.join('<li>'+local(x)+'</li>' for x in room_features)}</ul><small>{t('Proposed features · sample view','Funciones propuestas · vista de ejemplo')}</small></div></div></section>
<section class="section wrap" id="fleet">{label(t('Selected work','Proyectos realizados'))}<h2>{t("See what we've built.","Conoce lo que hemos creado.")}</h2><div class="products">{''.join(f'<a class="product" href="{LIVE}/{key}/"><img loading="lazy" width="1050" height="665" src="{a}{key}.webp" alt="{t("Screenshot of","Captura de")} {name}"><div><small>{local(category)}</small><h3>{name} <span aria-hidden="true">↗</span></h3><p>{local(summary)}</p></div></a>' for key,name,category,summary in products)}</div></section>
<section class="sand-section" id="architect"><div class="wrap section architect"><img src="{a}ivan.webp" loading="lazy" width="230" height="250" alt="Ivan A. Diaz"><div>{label(t('Your systems architect','Tu arquitecto de sistemas'))}<h2>{t('Build it with Ivan.','Constrúyelo con Ivan.')}</h2><p>{t('Bring a sketch, a stubborn process or a question. Ivan mentors you through the choices and builds alongside you, from the first working screen to an implementation plan that fits your business.', 'Trae un boceto, un proceso que se atora o una pregunta. Ivan te orienta y construye contigo, desde la primera pantalla funcional hasta un plan de implementación pensado para tu negocio.')}</p>{cta(contact,t("Let's build together.","Construyamos juntos."),'button dark')}</div></div></section>
</main><footer id="contact"><div class="wrap foot"><a class="brand" href="#top">{brand}</a><p>{t('Your business. Your data. Your intelligence. Your opportunities.','Tu negocio. Tus datos. Tu inteligencia. Tus oportunidades.')}</p><a href="{contact}">{t('Contact Ivan','Contacta a Ivan')} ↗</a></div></footer></body></html>'''

if __name__ == "__main__":
    for directory, spanish in [(ROOT, False), (ROOT / "es", True)]:
        directory.mkdir(exist_ok=True)
        (directory / "index.html").write_text(render(spanish), encoding="utf-8")
