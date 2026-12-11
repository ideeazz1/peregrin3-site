"""Bilingual, public Transportation Space demonstration. All records are fictional."""


def dashboard(t, login, mark):
    records = [
        ("17", "Marisol Vega", "Waco", t("Empty", "Vacío"), "Dallas", "16:45", "Luis Mora", t("Rate sheet", "Hoja de tarifas")),
        ("08", "Rafael Núñez", "Laredo", t("Auto parts", "Autopartes"), "San Antonio", "14:20", "Eva Díaz", t("Bill of lading", "Carta de porte")),
        ("12", "Inés Salgado", "El Paso", t("Tile", "Azulejos"), "Midland", "15:10", "Omar Reyes", t("Delivery ticket", "Nota de entrega")),
        ("21", "Mateo Ríos", "Houston", t("Produce", "Verduras"), "Austin", "17:30", "Luz Vela", t("Load manifest", "Manifiesto")),
    ]
    columns = [t("Business owner", "Dueño del negocio"), t("Current location", "Ubicación actual"),
               t("Cargo type", "Tipo de carga"), t("Destination", "Destino"), t("ETA", "Llegada")]
    rows, rooms, registry = [], [], []
    for i, (truck, owner, city, cargo, destination, eta, driver, document) in enumerate(records):
        hidden = "" if i == 0 else " hidden"
        rows.append(f'''<tr><td><span class="row-label">{owner}</span><button data-truck="{truck}" type="button" aria-pressed="{str(i == 0).lower()}" hidden>{owner}</button><small>T-{truck}</small></td>
        <td>{city}</td><td><span class="cargo{' empty' if i == 0 else ''}">{cargo}</span></td><td>{destination}</td><td>{eta}</td></tr>''')
        opportunity = t("Return pickup at 3 PM", "Carga de regreso a las 3 p. m.") if i == 0 else t("Delivery coordination", "Coordinación de entrega")
        pickup_attrs = ""
        if i == 0:
            booked = t("3 PM pickup confirmed", "Recogida confirmada a las 3 p. m.")
            pickup_attrs = f' data-pickup data-pending="{opportunity} · T-17" data-booked="{booked} · T-17"'
        rooms.append(f'<div data-truck-view="{truck}"{hidden}><strong>{city} → {destination}</strong><p{pickup_attrs}>{opportunity} · T-{truck}</p><p>{document} · {t("Team notes","Notas del equipo")}</p></div>')
        registry.append(f'<p class="linked-file" data-truck-view="{truck}"{hidden}><b>{owner}</b> <span>→</span> T-{truck} <span>→</span> {t("Driver","Conductor")} {driver} <span>→</span> {document}</p>')
    def metrics(items):
        return '<dl class="cc-metrics">' + ''.join(f'<div><dt>{label}</dt><dd>{value}</dd></div>' for label, value in items) + '</dl>'
    states = [(t("Active fleet", "Flota activa"), 24), (t("In transit", "En tránsito"), 18), (t("Available", "Disponibles"), 6)]
    totals = [(t("Registered carriers", "Transportistas registrados"), 12), (t("Drivers", "Conductores"), 26), (t("Upcoming renewals", "Próximas renovaciones"), 2)]
    steps = [t("Truck empty in Waco", "Camión vacío en Waco"), t("Return load identified", "Carga de regreso detectada"),
             t("Rate & availability review", "Revisar tarifa y disponibilidad"), t("Dispatcher confirmation", "Confirmación de despacho")]
    confirmed = t("Dispatcher confirmed", "Despacho confirmado")
    timeline = ''.join(f'<li><i aria-hidden="true"></i>{step}</li>' for step in steps[:-1])
    timeline += f'<li data-confirmed="{confirmed}"><i aria-hidden="true"></i>{steps[-1]}</li>'
    menu = [
        ("overview", t("Overview", "Vista general"), '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>'),
        ("fleet", t("Fleet", "Flota"), '<path d="M2 6h12v11H2zM14 10h4l3 4v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'),
        ("room", "Cloud Room", '<path d="M6 18a4 4 0 0 1-1-8 6 6 0 0 1 12-1 4.5 4.5 0 0 1 1 9Z"/>'),
        ("registry", t("Registry", "Registro"), '<path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/>'),
        ("workflow", t("Dispatch", "Despacho"), '<path d="M3 6h13m-4-4 4 4-4 4M21 18H8m4-4-4 4 4 4"/>'),
    ]
    links = ''.join(f'<a href="#demo-{key}" data-pane="{key}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{glyph}</svg>{name}</a>' for key, name, glyph in menu)
    return f'''<section class="command-center" id="demo-overview" aria-labelledby="cc-heading">
      <aside class="cc-rail"><div class="rail-top"><span class="rail-brand">{mark} Peregrin3</span>
      <button class="rail-toggle" type="button" aria-controls="cc-menu" aria-expanded="false" hidden>{t("Menu","Menú")} <span aria-hidden="true">☰</span></button></div>
      <nav id="cc-menu" aria-label="{t("Dashboard navigation","Navegación del tablero")}">{links}</nav></aside>
      <div class="cc-main"><div class="cc-heading"><div><small>{t("Transportation Space","Espacio de transporte")}</small><h2 id="cc-heading">{t("Montemayor Trucking, LLC Dashboard","Tablero de Montemayor Trucking, LLC")}</h2></div>
      <span>{t("Fictional demo","Demo ficticia")}</span></div>
      <div class="cc-grid">
      <section id="demo-fleet" class="cc-panel cc-orders"><h3>{t("Fleet database","Base de la flota")}</h3>{metrics(states)}
      <div class="fleet-table" role="region" tabindex="0" aria-label="{t("Fleet records","Registros de la flota")}">
      <div class="mobile-fleet-key" aria-hidden="true"><span>{t("Owner","Dueño")}</span><span>{t("Route","Ruta")}</span><span>{t("Cargo · ETA","Carga · Llegada")}</span></div>
      <table><caption class="sr">{t("Four example trucks in Texas","Cuatro camiones de ejemplo en Texas")}</caption>
      <thead><tr>{''.join(f'<th scope="col">{label}</th>' for label in columns)}</tr></thead><tbody>{''.join(rows)}</tbody></table></div>
      <p class="table-hint" hidden>{t("Select an owner to see the linked records.","Elige un dueño para ver sus registros vinculados.")}</p></section>
      <section id="demo-room" class="cc-panel cc-room"><h3>Cloud Room</h3><p class="cc-meta">{t("Proposed client workspace","Espacio propuesto para clientes")}</p>
      {''.join(rooms)}<a href="{login}">{t("Existing client sign-in","Acceso para clientes con cuenta")} <span aria-hidden="true">↗</span></a></section>
      <section id="demo-registry" class="cc-panel cc-registry"><h3>{t("Registry","Registro")}</h3>{metrics(totals)}{''.join(registry)}</section>
      <section id="demo-workflow" class="cc-panel cc-workflow"><h3>{t("Workflow automations","Flujos automatizados")}</h3><p class="cc-meta">T-17 · Waco → Dallas</p>
      <ol class="workflow-path">{timeline}</ol>
      <details class="load-review"><summary>{t("Review the return load","Revisar la carga de regreso")}</summary>
      <div><p><strong>Waco → Dallas</strong> · {t("3 PM pickup","Recogida a las 3 p. m.")}</p>
      <p>{t("Dry van requested. Luis Mora is available from 2 PM. The shipper offered $425 for the return trip.","Se solicita caja seca. Luis Mora está disponible desde las 2 p. m. El cliente ofrece $425 por el viaje de regreso.")}</p>
      <button class="confirm-load" type="button" hidden data-confirm="{t("Confirm sample load","Confirmar carga de ejemplo")}" data-reset="{t("Undo confirmation","Deshacer confirmación")}">{t("Confirm sample load","Confirmar carga de ejemplo")}</button></div></details></section>
      </div></div><span class="sr" role="status" data-truck-status data-prefix="{t("Showing records for","Registros de")}"></span></section>'''
