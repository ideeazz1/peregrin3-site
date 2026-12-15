"""Editorial content shared by the corporate homepage and localized industry pages."""

capabilities = [
    (("Memory", "Memoria"), ("Remember the work.", "Recuerda el trabajo."), ("Carry the last conversation, promise and decision forward when someone else takes over.", "Conserva la última conversación, el compromiso y la decisión para quien tome el relevo.")),
    (("Agents", "Agentes"), ("Give a teammate a head start.", "Ayuda al equipo a empezar."), ("An agent could gather the relevant records and draft a follow-up. Your team reviews it before sending.", "Un agente podría reunir los expedientes y preparar un mensaje de seguimiento. Tu equipo lo revisa antes de enviarlo.")),
    (("Vault", "Archivo"), ("Keep documents with the job.", "Guarda cada documento con su proyecto."), ("Organize signed changes, quotes and receipts around the customer and the work they belong to.", "Organiza cambios firmados, cotizaciones y recibos según el cliente y el trabajo al que pertenecen.")),
    (("Spaces", "Espacios"), ("Give shared work a home.", "Reúne al equipo en un solo lugar."), ("Bring the people, files and outstanding decisions for a job into one workspace.", "Reúne en un espacio a las personas, los archivos y las decisiones pendientes de un proyecto.")),
    (("Connectors", "Conectores"), ("Bring your tools together.", "Conecta tus herramientas."), ("Link available records from the tools you use today. We check access and permissions before choosing a connection.", "Vincula los registros disponibles en tus herramientas actuales. Revisamos los accesos y permisos antes de elegir una conexión.")),
    (("Workflows", "Flujos de trabajo"), ("Move the next step forward.", "Pon en marcha el siguiente paso."), ("Pass an approved change to billing, or send an incomplete file back to the person who can finish it.", "Pasa un cambio aprobado a facturación o devuelve un expediente incompleto a quien pueda completarlo.")),
    (("Intelligence", "Inteligencia"), ("Find a reason to act.", "Descubre cuándo actuar."), ("Compare service history, dates and requests to surface an opportunity. The owner decides whether to pursue it.", "Cruza el historial de servicios, las fechas y las solicitudes para detectar una oportunidad. Tú decides si vale la pena seguirla."))
]

# Each Space uses the same page, localized labels, film player and evidence layout.
spaces = [
    dict(slug="transportation", case=6, film="dispatch", photo="tierra-dispatch",
         name=("Transportation","Transporte"),
         hook=("Find work for the trip home.", "Encuentra carga para el regreso."),
         audience=("Dispatchers, haulers and fleet owners", "Coordinadores de transporte y dueños de flotas"),
         intro=("An empty dry van in Waco is headed for Dallas. A regular shipper needs a pickup at three. Pull the route, trailer and customer request together before the dispatcher makes the call.", "Una caja seca queda vacía en Waco y regresa a Dallas. Un cliente habitual necesita recoger una carga a las tres. Reúne la ruta, el remolque y la solicitud antes de llamar."),
         inputs=("Truck schedule, trailer type and a shipper’s pickup request.", "Horario del camión, tipo de remolque y solicitud de recogida."),
         decision=("Dispatch checks the driver’s availability, rate and delivery window with the shipper.", "El equipo confirma con el cliente la disponibilidad del conductor, la tarifa y la ventana de entrega."),
         measure=("Track empty return miles and how many suggested loads the dispatcher can actually book.", "Mide las millas de regreso en vacío y cuántas cargas sugeridas logra contratar el equipo."),
         tools=("A dispatch board or transportation management system, shipper email and vehicle records. If the fleet uses Samsara, its route and stop data is one possible input to evaluate.", "Un tablero de despacho o sistema de transporte, correos de clientes y registros de vehículos. Si la flota usa Samsara, se podría evaluar el acceso a sus rutas y paradas."),
         difference=("Start with shippers the dispatcher already knows. Match their requests against return trips and flag the missing detail that could rule out a load.", "Empieza con los clientes que el equipo ya conoce. Cruza sus solicitudes con los viajes de regreso y señala el dato pendiente que podría descartar una carga.")),
    dict(slug="accounting-tax", case=0, film="ana", photo="tierra-ana",
         name=("Accounting & Tax","Contabilidad e impuestos"),
         hook=("See the business behind the return.", "Descubre el negocio detrás de la declaración."),
         audience=("Tax preparers, bookkeepers and multiservice firms", "Preparadores de impuestos, contadores y oficinas multiservicio"),
         intro=("Ana comes in for taxes and mentions a new delivery business. With her permission, the team can link that business to her file, ask about bookkeeping and flag the truck registration coming due.", "Ana viene por sus impuestos y cuenta que abrió un negocio de reparto. Con su permiso, el equipo puede vincularlo a su expediente, preguntar por la contabilidad y revisar el vencimiento del registro de su camión."),
         inputs=("Client file, related business, outstanding document requests and agreed follow-ups.", "Expediente del cliente, empresa relacionada, documentos pendientes y acuerdos de seguimiento."),
         decision=("The preparer checks whether the document has already arrived and which additional service the client wants to discuss.", "La persona que prepara la declaración revisa si ya llegó el documento y qué otro servicio desea conversar el cliente."),
         measure=("Count duplicate document requests and time spent reconstructing a file before a client call.", "Cuenta las solicitudes duplicadas y el tiempo dedicado a reconstruir un expediente antes de llamar."),
         tools=("A tax preparation system, a practice manager such as TaxDome and QuickBooks Online. Review permitted client identifiers and request statuses before considering a document or billing connection.", "Un sistema de preparación de impuestos, un gestor como TaxDome y QuickBooks Online. Primero se revisan los identificadores y estados de solicitud autorizados antes de considerar documentos o facturación."),
         difference=("Keep the full relationship in view across household, business and vehicle while limiting each person’s access to the records they need.", "Conserva el contexto de la familia, la empresa y el vehículo, con acceso limitado a los registros que necesita cada persona.")),
    dict(slug="builders-contractors", case=3, film="builder", photo="tierra-builder",
         name=("Builders & Contractors","Construcción y remodelación"),
         hook=("Get the extra work onto the invoice.", "Lleva el trabajo adicional a la factura."),
         audience=("Residential builders, remodelers and specialty trades", "Constructores de vivienda, remodeladores y contratistas especializados"),
         intro=("The homeowner wants more tile in the kitchen. The crew knows, the owner approves and the office still has the original estimate. Connect the change to the job before the invoice goes out.", "El cliente pide más azulejo en la cocina. La cuadrilla lo sabe y el cliente lo aprueba, pero la oficina conserva el presupuesto original. Vincula el cambio con la obra antes de enviar la factura."),
         inputs=("Original estimate, approved scope change, materials and labor.", "Presupuesto original, cambio aprobado, materiales y mano de obra."),
         decision=("The office matches the approval to the job and checks cost and margin before billing.", "La oficina vincula la autorización con la obra y revisa el costo y el margen antes de facturar."),
         measure=("Compare approved changes with invoiced changes at closeout and count the days between approval and billing.", "Compara los cambios aprobados con los facturados al cierre y mide los días entre aprobación y facturación."),
         tools=("The estimate, field notes and accounting system. A builder using Buildertrend may already invoice approved changes there. Check its existing accounting sync before designing any handoff.", "El presupuesto, las notas de obra y el sistema contable. Un constructor que usa Buildertrend quizá ya facture allí los cambios aprobados. Conviene revisar primero su conexión contable."),
         difference=("Catch exceptions between field and office, such as an approved change missing from the final bill. Put the supporting approval beside the decision.", "Detecta excepciones entre obra y oficina, como un cambio aprobado que falta en la factura final. Muestra la autorización junto a la decisión."))
]
