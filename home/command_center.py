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
        rooms.append(f'<div data-truck-view="{truck}"{hidden}><strong>{city} → {destination}</strong><p>{opportunity} · T-{truck}</p><p>{document} · {t("Team notes","Notas del equipo")}</p></div>')
        registry.append(f'<p class="linked-file" data-truck-view="{truck}"{hidden}><b>{owner}</b> <span>→</span> T-{truck} <span>→</span> {t("Driver","Conductor")} {driver} <span>→</span> {document}</p>')
    def metrics(items):
        return '<dl class="cc-metrics">' + ''.join(f'<div><dt>{label}</dt><dd>{value}</dd></div>' for label, value in items) + '</dl>'
    states = [(t("Active fleet", "Flota activa"), 24), (t("In transit", "En tránsito"), 18), (t("Available", "Disponibles"), 6)]
    totals = [(t("Registered carriers", "Transportistas registrados"), 12), (t("Drivers", "Conductores"), 26), (t("Upcoming renewals", "Próximas renovaciones"), 2)]
    steps = [t("Truck empty in Waco", "Camión vacío en Waco"), t("Return load identified", "Carga de regreso detectada"),
             t("Rate & availability review", "Revisar tarifa y disponibilidad"), t("Dispatcher confirmation", "Confirmación de despacho")]
    return f'''<section class="command-center" aria-labelledby="cc-heading">
      <div class="cc-heading"><div class="cc-identity">{mark}<div><small>Peregrin3</small><h2 id="cc-heading">{t("Transportation Space","Espacio de transporte")}</h2></div></div>
      <span>{t("Fictional demo","Demo ficticia")}</span></div>
      <div class="cc-grid">
      <section class="cc-panel cc-orders"><h3>{t("Fleet database","Base de la flota")}</h3>{metrics(states)}
      <div class="fleet-table" role="region" tabindex="0" aria-label="{t("Fleet records","Registros de la flota")}">
      <div class="mobile-fleet-key" aria-hidden="true"><span>{t("Owner","Dueño")}</span><span>{t("Route","Ruta")}</span><span>{t("Cargo · ETA","Carga · Llegada")}</span></div>
      <table><caption class="sr">{t("Four example trucks in Texas","Cuatro camiones de ejemplo en Texas")}</caption>
      <thead><tr>{''.join(f'<th scope="col">{label}</th>' for label in columns)}</tr></thead><tbody>{''.join(rows)}</tbody></table></div>
      <p class="table-hint" hidden>{t("Select an owner to see the linked records.","Elige un dueño para ver sus registros vinculados.")}</p></section>
      <section class="cc-panel cc-room"><h3>Cloud Room</h3><p class="cc-meta">{t("Proposed client workspace","Espacio propuesto para clientes")}</p>
      {''.join(rooms)}<a href="{login}">{t("Existing client sign-in","Acceso para clientes con cuenta")} <span aria-hidden="true">↗</span></a></section>
      <section class="cc-panel cc-registry"><h3>{t("Registry","Registro")}</h3>{metrics(totals)}{''.join(registry)}</section>
      <section class="cc-panel cc-workflow"><h3>{t("Workflow automations","Flujos automatizados")}</h3><p class="cc-meta">T-17 · Waco → Dallas</p>
      <ol class="workflow-path">{''.join(f'<li><i aria-hidden="true"></i>{step}</li>' for step in steps)}</ol></section>
      </div><span class="sr" role="status" data-truck-status data-prefix="{t("Showing records for","Registros de")}"></span></section>'''
