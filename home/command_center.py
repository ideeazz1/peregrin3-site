"""Render the public, fictional print-shop workspace in both languages."""
from html import escape

ICONS = {
    "orders": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>',
    "room": '<path d="M6 17a4 4 0 0 1-.5-8A6.5 6.5 0 0 1 18 8a4.5 4.5 0 0 1 0 9Z"/>',
    "registry": '<path d="M6 3h11l2 2v16H6zM9 8h7M9 12h7M9 16h4"/>',
    "workflow": '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v8h9M9 6h9v9"/>',
}


def icon(name):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">{ICONS[name]}</svg>'


def dashboard(t, login, mark):
    names = dict(orders=t("Order base", "Base de pedidos"), room="Cloud Room",
                 registry=t("Job registry", "Registro de pedidos"), workflow=t("Workflow automations", "Automatizaciones"))
    # All records are synthetic. Their index drives the three coordinated detail views.
    records = [
        ("1042", t("Storefront signs", "Letreros"), "Paloma Market", t("Approved", "Aprobado"),
         t("Revised proof signed", "Prueba revisada y firmada"), "10:42", t("Prepare invoice", "Preparar factura"), 2),
        ("1041", t("Spring menus", "Menús de temporada"), "Café Sol", t("In review", "En revisión"),
         t("Proof sent to client", "Prueba enviada al cliente"), "09:18", t("Check approval", "Verificar aprobación"), 1),
        ("1040", t("Bottle labels", "Etiquetas"), "Loma Press", t("New", "Nuevo"),
         t("Artwork received", "Diseño recibido"), "08:35", t("Prepare proof", "Preparar prueba"), 0),
    ]
    def panel_title(key):
        return f'<h3>{icon(key)}{names[key]}</h3>'
    def views(render):
        return ''.join(f'<div data-job-view="{i}"{"" if i == 0 else " hidden"}>{render(*row)}</div>' for i, row in enumerate(records))
    def room(number, job, client, *_):
        return f'<strong>{escape(client)}</strong><p>{job} · #{number}</p>'
    intake_times = {'1042': '08:10', '1041': '08:05', '1040': '08:20'}
    def registry(number, job, client, status, event, time, next_step, stage):
        opened = f'<div class="log-history"><span>{t("Job opened","Pedido registrado")} · #{number}</span><time>{intake_times[number]}</time></div>'
        return opened + f'<div class="log-line"><span class="log-dot"></span><div><strong>{event}</strong><small>{client} · #{number}</small></div><time>{time}</time></div>'
    def workflow(number, job, client, status, event, time, next_step, stage):
        labels = [t("Intake", "Recepción"), t("Proof", "Prueba"), t("Billing", "Cobro")]
        steps = ''.join(f'<li class="{"done" if i < stage else "current" if i == stage else "later"}"><i aria-hidden="true"></i>{label}</li>' for i, label in enumerate(labels))
        return f'<ol class="workflow-path">{steps}</ol><p>{t("Next step", "Siguiente paso")} · <b>{next_step}</b></p>'
    rows = []
    for i, (number, job, client, status, *_rest) in enumerate(records):
        rows.append(f'<tr data-job-row="{i}"><td><span class="row-label">{job}</span><button type="button" hidden data-job="{i}" aria-pressed="{str(i == 0).lower()}">{job}</button></td><td>{client}</td><td><span class="job-tag state-{i}">{status}</span></td></tr>')
    nav = ''.join(f'<a href="#cc-{k}">{icon(k)}<span>{v}</span></a>' for k,v in names.items())
    return f'''<div class="cord-frame"><div class="command-center">
      <aside class="cc-rail"><div class="cc-brand">{mark} Peregrin3</div>
      <nav aria-label="{t("Sample workspace","Espacio de ejemplo")}">{nav}</nav></aside>
      <section class="cc-main" aria-labelledby="cc-heading">
      <div class="cc-heading"><div><p>Mesa Print Studio</p><h2 id="cc-heading">{t("Command center","Centro de operaciones")}</h2></div><small>{t("Interactive sample","Ejemplo interactivo")}</small></div>
      <div class="cc-grid">
      <section class="cc-panel cc-orders" id="cc-orders">{panel_title("orders")}
      <p class="cc-meta">{t("Airtable-style grid","Cuadrícula estilo Airtable")}<span data-job-hint hidden> · {t("Select a job","Elige un pedido")}</span></p>
      <table><caption class="sr">{t("Sample print orders","Ejemplos de pedidos de impresión")}</caption>
      <thead><tr><th>{t("Job","Pedido")}</th><th>{t("Client","Cliente")}</th><th>{t("Status","Estado")}</th></tr></thead><tbody>{''.join(rows)}</tbody></table></section>
      <section class="cc-panel cc-room" id="cc-room">{panel_title("room")}
      <p class="cc-meta">{t("Proposed client workspace","Espacio propuesto para clientes")}</p>
      {views(room)}<a href="{login}">{t("Existing client sign-in","Acceso para clientes con cuenta")} <span aria-hidden="true">↗</span></a></section>
      <section class="cc-panel" id="cc-registry">{panel_title("registry")}{views(registry)}</section>
      <section class="cc-panel" id="cc-workflow">{panel_title("workflow")}{views(workflow)}</section>
      </div><span class="sr" role="status" data-job-status data-prefix="{t("Showing sample job","Pedido de ejemplo seleccionado")}"></span>
      </section></div></div>'''
