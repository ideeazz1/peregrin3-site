"""Localized homepage diagrams. The same routes drive the picture and the disclosures."""
from spaces import capabilities

# Coordinates are in the 480 × 270 plot. Keep keys stable if the list is reordered.
NODES = {
    "Memory": (240, 130, "", (
        "The dispatch database keeps T-17’s location, trailer and next stop together.",
        "La base de datos reúne la ubicación, el remolque y el destino del T-17.")),
    "Agents": (405, 45, "M270 124 390 56", (
        "A draft asks the carrier to confirm T-17 for 3 PM. Dispatch reviews it first.",
        "Un borrador pide confirmar el T-17 para las 3. Despacho lo revisa primero.")),
    "Vault": (75, 135, "M90 135H210", (
        "The signed delivery receipt stays with T-17’s booking and the agreed rate.",
        "El recibo firmado queda junto a la reserva del T-17 y la tarifa acordada.")),
    "Spaces": (75, 225, "M90 215 210 147", (
        "Dispatch and billing see the same Dallas delivery in their shared workspace.",
        "Despacho y facturación ven la misma entrega en Dallas en su espacio común.")),
    "Connectors": (75, 45, "M90 56 210 124", (
        "A pickup request from the shipper’s email joins the dispatch board.",
        "La solicitud que llegó por correo aparece en el panel de despacho.")),
    "Workflows": (405, 225, "M270 147 390 215", (
        "Once dispatch verifies the signed receipt, the $425 load goes to billing.",
        "Cuando despacho verifica el recibo firmado, la carga de $425 pasa a facturación.")),
    "Intelligence": (405, 135, "M270 135H390", (
        "T-17 is empty in Waco at 2 PM. The 3 PM load is on its way home to Dallas.",
        "El T-17 queda libre en Waco a las 2. La carga de las 3 va de regreso a Dallas.")),
}

# Hand-drawn linework for each miniature, using the same oblique projection.
MINIATURES = {
    "Connectors": '<path d="M12 30V12l24 10v18z M12 12l12 18 12-8 M25 12l10-4 12 5v15l-7 3 M41 9V6m5 4 3-3m0 7h4"/>',
    "Vault": '<path d="M14 34V15l8-4 8 3 6-3 12 5v18l-17 7z M14 15l10 4 5-2 8 3 11-4 M31 41V23L14 16 M35 26l9-4m-9 8 6-3 M18 22v9l9 4v-9z"/>',
    "Spaces": '<path d="M12 31V14l19-8 18 8v17l-18 9z M12 14l19 9 18-9 M31 23v17 M19 18l19-9 M25 20l18-8 M36 26l8-4v6l-8 4z M18 23v8l8 4v-8z"/>',
    "Agents": '<path d="M12 29V16L33 7l17 7v13l-21 10-5-2-6 3v-6z M12 16l17 7 21-9 M29 23v14 M34 26l11-5m-11 9 7-3 M19 15l12 5 11-5-11-5z"/>',
    "Workflows": '<path d="M7 17l11-5 11 5-11 5z M7 17v6l11 5 11-5v-6 M18 22v6m11 1 11-5 11 5-11 5z M29 29v6l11 5 11-5v-6 M40 34v6 M31 15l10 4v-5m0 5-7 1 M26 33l-9-3"/>',
    "Intelligence": '<path d="M12 34V23l7-3 6 3v12l-7 3z M12 23l6 3 7-3 M18 26v12 M25 30V16l7-3 6 3v14l-7 3z M25 16l6 3 7-3 M31 19v14 M38 24V9l7-3 6 3v16l-7 3z M38 9l6 3 7-3 M44 12v16"/>',
}


def database():
    plates = ''.join(f'''<g transform="translate(0 {y})">
        <path d="M8 12v9a28 10 0 0 0 56 0v-9" fill="#303235"/>
        <ellipse cx="36" cy="12" rx="28" ry="10" fill="#403a37"/>
        <path d="M15 21v4m4-2v4m4-3v4m4-3v4m4-3v4" opacity=".6"/>
        <circle cx="54" cy="23" r="1.5" fill="currentColor" stroke="none"/></g>'''
        for y in (32, 18, 4))
    return f'<svg viewBox="0 0 72 66" aria-hidden="true">{plates}<ellipse cx="36" cy="16" rx="19" ry="6" stroke-dasharray="2 3"/></svg>'


def ecosystem(t):
    traces, nodes = [], []
    for names, _, _ in capabilities:
        key = names[0]
        x, y, path, example = NODES[key]
        if path:
            traces.append(f'<path d="{path}"/><path class="signal" data-route="{key}" d="{path}"/>')
            art = f'''<svg viewBox="0 0 60 51" aria-hidden="true">
                <path class="plinth" d="M2 34 30 21 58 34v4L30 51 2 38z M2 34l28 13 28-13"/>
                <g fill="var(--carbon)">{MINIATURES[key]}</g></svg>'''
        else:
            art = database()
        nodes.append(f'''<button type="button" style="left:{x/480:.3%};top:{y/270:.3%}"
          data-node="{key}" data-example="{t(*example)}" aria-controls="feature-{key}"
          aria-pressed="{str(not path).lower()}">{art}<span>{t(*names)}</span></button>''')
    return f'''<div class="ecosystem" hidden>
        <div class="network" role="group" aria-label="{t('Explore a sample dispatch system','Explora un sistema de despacho de ejemplo')}">
          <svg class="traces" viewBox="0 0 480 270" preserveAspectRatio="none" aria-hidden="true">
            <path class="perimeter" d="M75 45H405V225H75z"/>{''.join(traces)}
          </svg>{''.join(nodes)}
        </div>
        <div class="dispatch-example" aria-live="polite" aria-atomic="true">
          <strong>{t('Dispatch example','Ejemplo de despacho')}</strong>
          <span>{t(*NODES['Memory'][3])}</span>
        </div>
    </div>'''


def notebook(t, features):
    pages = [
        ('M4 6h16v15H4zM8 3v6m8-6v6M4 11h16M8 15h3m2 0h3',
         ('Kitchen remodel · Bid 024', 'Remodelación de cocina · Oferta 024'),
         ('Due Friday · Waiting for the tile estimate', 'Entrega el viernes · Falta el presupuesto del azulejo')),
        ('M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
         ('Tile estimate.pdf', 'Presupuesto de azulejo.pdf'),
         ('Revision 2 · Ready for your review', 'Versión 2 · Lista para tu revisión')),
        ('M3 4h18v13H9l-6 4zM7 9h10M7 13h6',
         ('Client · 10:15 AM', 'Cliente · 10:15 a. m.'),
         ('“Can we see the extra tile as a separate item?”', '«¿Podemos ver el azulejo adicional por separado?»')),
        ('M9 17h6m-6 4h6M8 14a7 7 0 1 1 8 0l-1 3H9z',
         ('Draft for the team', 'Borrador para el equipo'),
         ('Show materials and labor on separate lines before sending the bid.', 'Separa los materiales y la mano de obra antes de enviar la propuesta.')),
    ]
    rows = []
    for label, (icon, title, description) in zip(features, pages, strict=True):
        rows.append(f'''<details name="notebook" {"open" if not rows else ""}>
            <summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="{icon}"/></svg>{t(*label)}</summary>
            <div class="entry"><b>{t(*title)}</b><span>{t(*description)}</span></div>
        </details>''')
    return '<div class="project-pages">' + ''.join(rows) + '</div>'
