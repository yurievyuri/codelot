export default {
  "code": "ES",
  "name": "Español",
  "bar": {
    "home": "CODELOT",
    "setup": "CONFIG",
    "help": "AYUDA",
    "site": "codelot.uk"
  },
  "win": {
    "title": "CODELOT.EXE — UTILIDAD DE CONFIGURACIÓN v4.02"
  },
  "boot": [
    "Codelot BIOS v4.02  (C) 1994-2026 Codelot",
    "Procesador      : pareja humano/máquina @ 4.77 MHz",
    "Test de memoria : 640K OK",
    "Detectando discos ... C: CODELOT.SYS",
    "Driver de ratón : instalado",
    "Cargando CODELOT.EXE .............. hecho"
  ],
  "bootSkip": "Pulse cualquier tecla para omitir . . .",
  "brand": {
    "name": "C O D E L O T",
    "tag": "Ingeniería de software",
    "menu": "Menú principal"
  },
  "items": [
    {
      "id": "about",
      "key": "A",
      "label": "Acerca de",
      "hint": "Cómo trabajamos y qué nos importa."
    },
    {
      "id": "projects",
      "key": "P",
      "label": "Proyectos",
      "hint": "Sistemas de IA, nube, aplicaciones de negocio y CRM."
    },
    {
      "id": "tech",
      "key": "T",
      "label": "Tecnología",
      "hint": "Primero la IA, luego la nube que la sostiene."
    },
    {
      "id": "repo",
      "key": "R",
      "label": "Repositorios",
      "hint": "Código abierto que publicamos en GitLab."
    },
    {
      "id": "start",
      "key": "S",
      "label": "Iniciar proyecto",
      "hint": "Qué enviarnos y qué ocurre después."
    },
    {
      "id": "contacts",
      "key": "C",
      "label": "Contacto",
      "hint": "Correo, dirección y horario."
    },
    {
      "id": "exit",
      "key": "Q",
      "label": "Salir a DOS",
      "hint": "Guardar la configuración y salir."
    }
  ],
  "titles": {
    "about": " ACERCA DE ",
    "projects": " PROYECTOS — QUÉ ENTREGAMOS ",
    "tech": " TECNOLOGÍA — IA Y PLATAFORMA ",
    "repo": " REPOSITORIOS — CÓDIGO ABIERTO ",
    "start": " INICIAR PROYECTO — PROCEDIMIENTO ",
    "contacts": " CONTACTO — HABLAR CON LA OFICINA ",
    "help": " AYUDA — CÓMO USAR EL PROGRAMA "
  },
  "panelBack": "Pulse ESC para volver al menú principal.",
  "noteLabel": "NOTA:",
  "about": {
    "intro": "Construimos sistemas de IA como se construían las utilidades de DOS: pequeños, rápidos y honestos sobre lo que hacen. Los modelos trabajan dentro de procesos de negocio reales y nosotros operamos la nube que los sostiene.",
    "rows": [
      {
        "k": "Equipo",
        "v": "ingenieros de IA, plataforma y datos"
      },
      {
        "k": "Sede",
        "v": "Reino Unido"
      },
      {
        "k": "Enfoque",
        "v": "IA aplicada · nube · sistemas de negocio"
      },
      {
        "k": "Formato",
        "v": "alcance fijo · equipo dedicado"
      }
    ],
    "note": "cada piloto de IA llega con un plan de producción. Sin demos que mueren."
  },
  "projects": {
    live: {
      title: "PROYECTOS EN MARCHA",
      rows: [
        {
          id: "sport-adviser", name: "Sport Adviser", url: "https://sportadviser.co.uk/", web: "sportadviser.co.uk", p: "Laravel · MCP · LLM",
          what: "Servidor MCP de Garmin para asistentes de IA",
          kind: "Producto propio",
          intro: "Sport Adviser es un servidor MCP que conecta los datos de Garmin con ChatGPT, Claude, Gemini y otros asistentes de IA. Deportistas y entrenadores preguntan por entrenamientos, sueño y recuperación, y envían nuevos entrenamientos al reloj.",
          points: [
            "Servidor MCP creado desde cero: unas 70 herramientas con control de acceso y contrato versionado, y un modo entrenador sujeto a consentimiento.",
            "Enrutamiento de modelos con cambio de proveedor ante fallos, un modelo por tarea, presupuestos, claves propias del usuario y un registro de llamadas sin datos sensibles.",
            "Análisis de sesiones evaluados por un segundo modelo e hipótesis de entrenamiento contrastadas con los datos del propio deportista.",
            "Entrenamientos generados en el formato de Garmin y enviados al dispositivo solo tras la confirmación del deportista.",
            "Unas 16.000 pruebas automatizadas, pruebas de mutación y una ejecución real antes de cada versión.",
          ],
        },
        {
          id: "novella", name: "Novella", url: "https://novella.observer/", web: "novella.observer", p: "Laravel · pgvector · AI",
          what: "Plataforma de seguimiento de la legislación de la UE",
          kind: "Producto propio, desde septiembre de 2026",
          intro: "Novella sigue las leyes de los países de la Unión Europea y cómo se incorporan a ellas las directivas de la UE. Conserva cada versión de un documento, la traduce y muestra qué ha cambiado. Está hecho para especialistas en cumplimiento normativo, abogados y empresas que trabajan en varios países de la UE.",
          points: [
            "IA en el tratamiento de documentos: traducción, búsqueda semántica y vínculos entre documentos comprobados por IA con citas como prueba.",
            "Del primer commit a producción en 3 meses, con Laravel 13, PostgreSQL con pgvector y Filament.",
            "Los límites de la arquitectura se garantizan con pruebas automatizadas, no con acuerdos.",
            "Pruebas unitarias, basadas en propiedades, de mutación, de integración y de contrato, elegidas por zona de riesgo.",
          ],
        },
        {
          id: "specchietto", name: "Specchietto.store", url: "https://specchietto.store/", web: "specchietto.store", p: "Laravel · Stripe · Twilio",
          what: "Tienda de retrovisores con asistente de IA en WhatsApp",
          kind: "Hecho para Tutto Per Quattro, Turín, de septiembre a noviembre de 2026",
          intro: "Specchietto.store vende retrovisores, cristales y carcasas para coches en toda Italia. Su canal de ventas en WhatsApp usa un asistente de IA que identifica el coche por la matrícula o por una foto del permiso de circulación, encuentra el retrovisor, crea el pedido y envía un enlace de pago.",
          points: [
            "Bandeja de WhatsApp unificada (Twilio) para operadores, con ficha de cliente y editor de pedidos; los casos complejos pasan a una persona.",
            "Datos de compatibilidad entre piezas y vehículos extraídos con LLM para unas 7.700 piezas, con revisión humana de las sugerencias de la IA.",
            "Tienda de 10.000 páginas en tres idiomas, con renderizado en servidor, datos schema.org, llms.txt y un feed de Google Merchant Center.",
            "Pago con Stripe, tarifas de envío, recogida en tienda y cumplimiento de la normativa italiana y de la UE.",
          ],
        },
      ],
    },
    "head": {
      "n": "N.º",
      "what": "QUÉ CONSTRUIMOS",
      "platform": "PLATAFORMA"
    },
    "rows": [
      {
        "n": "01",
        "what": "Asistentes y copilotos de IA para el equipo",
        "p": "LLM · RAG"
      },
      {
        "n": "02",
        "what": "Agentes de IA que ejecutan procesos",
        "p": "agentes · tools"
      },
      {
        "n": "03",
        "what": "Procesamiento de documentos y correo con IA",
        "p": "OCR · LLM"
      },
      {
        "n": "04",
        "what": "IA en el CRM: scoring, respuestas, llamadas",
        "p": "Bitrix24 · IA"
      },
      {
        "n": "05",
        "what": "Hospedaje privado y ajuste de modelos",
        "p": "GPU · VPC"
      },
      {
        "n": "06",
        "what": "Pipelines de ML, evaluación y salvaguardas",
        "p": "MLOps"
      },
      {
        "n": "07",
        "what": "Infraestructura en la nube y landing zones",
        "p": "AWS · GCP"
      },
      {
        "n": "08",
        "what": "Migración del centro de datos a la nube",
        "p": "AWS · GCP"
      },
      {
        "n": "09",
        "what": "Contenedores, CI/CD e infraestructura como código",
        "p": "K8s · Terraform"
      },
      {
        "n": "10",
        "what": "Plataformas de datos, ETL e integraciones",
        "p": "ETL · API"
      },
      {
        "n": "11",
        "what": "Plataformas web, portales y back-office",
        "p": "web · nube"
      },
      {
        "n": "12",
        "what": "Implantación de CRM y módulos propios",
        "p": "Bitrix24"
      },
      {
        "n": "13",
        "what": "Monitorización, soporte y SLA",
        "p": "24/7 · guardia"
      }
    ],
    "note": "la mayoría de los proyectos empiezan con un caso de uso de IA y acaban con la infraestructura que lo mantiene."
  },
  "tech": {
    "groups": [
      {
        "title": "─ INTELIGENCIA ART. ─",
        "lines": [
          "[X] Integraciones de LLM",
          "[X] RAG y búsqueda vectorial",
          "[X] Agentes autónomos",
          "[X] Voz y habla",
          "[X] Visión por computador",
          "[X] Ajuste y evaluación"
        ]
      },
      {
        "title": "─ OPERACIÓN DE IA ──",
        "lines": [
          "[X] Hospedaje privado de modelos",
          "[X] Control de prompts y costes",
          "[X] Salvaguardas y auditoría",
          "[X] Humano en el bucle",
          "[X] Pipelines de datos para IA",
          "[X] Planificación de GPU"
        ]
      },
      {
        "title": "─ NUBE ─────────────",
        "lines": [
          "[X] Amazon Web Services",
          "[X] Google Cloud",
          "[X] Híbrido y on-premise",
          "[X] Optimización de costes"
        ]
      },
      {
        "title": "─ INFRAESTRUCTURA ──",
        "lines": [
          "[X] Clústeres de Kubernetes",
          "[X] Infraestructura como código",
          "[X] Pipelines CI/CD",
          "[X] Monitorización y alertas"
        ]
      },
      {
        "title": "─ DATOS ────────────",
        "lines": [
          "[X] Bases y almacenes de datos",
          "[X] ETL y migraciones",
          "[X] Integración de sistemas",
          "[X] Copias y recuperación"
        ]
      },
      {
        "title": "─ SISTEMAS DE NEGOCIO",
        "lines": [
          "[X] CRM Bitrix24",
          "[X] Portales y back-office",
          "[X] Automatización de procesos",
          "[X] Informes y paneles"
        ]
      }
    ]
  },
  "repo": {
    "intro": "Las piezas reutilizables de nuestro trabajo se publican como código abierto. Grupo:",
    "head": {
      "repo": "REPOSITORIO",
      "state": "ESTADO"
    },
    "rows": [
      {
        "name": "website-editorial-rules — reglas editoriales para textos web y un plugin de Claude Code",
        "state": "PÚBLICO",
        "url": "https://github.com/yurievyuri/website-editorial-rules"
      },
      {
        "name": "claude-starter — reglas de ingeniería CLAUDE.md para Claude Code, con skills y linter",
        "state": "PÚBLICO",
        "url": "https://github.com/yurievyuri/claude-starter"
      },
      {
        "name": "agent-runtime — bucle de llamada a herramientas con salvaguardas",
        "state": "PRONTO"
      },
      {
        "name": "rag-kit — pipeline de recuperación y evaluación",
        "state": "PRONTO"
      },
      {
        "name": "bitrix-connect — cliente de API y webhooks de Bitrix24",
        "state": "PRONTO"
      },
      {
        "name": "tf-landing-zone — base de Terraform para AWS y GCP",
        "state": "PRONTO"
      }
    ],
    "note": "los repositorios se abren tras su aprobación. Si lo necesita antes, escríbanos.",
    "link": "gitlab.com/codelot"
  },
  "start": {
    "steps": [
      {
        "n": "1.",
        "v": "Envíe un resumen breve: el problema, a quién afecta, el plazo."
      },
      {
        "n": "2.",
        "v": "Respondemos en un día laborable."
      },
      {
        "n": "3.",
        "v": "Sesión de alcance gratuita — 45 minutos, sin presentación."
      },
      {
        "n": "4.",
        "v": "Recibe un plan escrito: alcance, hitos, precio, riesgos."
      },
      {
        "n": "5.",
        "v": "Piloto en 2–4 semanas y luego producción con soporte."
      }
    ],
    "includeTitle": "─ ÚTIL ADJUNTAR ────────────────────",
    "include": [
      "[X] Cómo funciona el proceso hoy",
      "[X] Sistemas implicados (nube, CRM, bases de datos)",
      "[X] Qué datos puede compartir y cuáles no",
      "[ ] Una especificación cerrada — no es necesaria"
    ],
    "ctaBefore": "Escriba a",
    "ctaAfter": "— con texto sencillo basta.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107]
  },
  "contacts": {
    "rows": [
      {
        "k": "DIRECCIÓN",
        "v": "Unit 4, Old Street Yard, London EC1V"
      },
      {
        "k": "HORARIO",
        "v": "Lun–Vie 09:00–18:00 GMT"
      }
    ],
    "mailLabel": "CORREO",
    "webLabel": "WEB",
    "note": "Describa la tarea en texto sencillo. Respondemos en un día laborable.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107],
    "web": "https://codelot.uk"
  },
  "help": {
    "intro": "Este programa se comporta como una utilidad de configuración de DOS. Todo es accesible con el teclado y todo lo que parece pulsable lo es.",
    "kbTitle": "─ TECLADO ──────────────────────────",
    "kb": [
      {
        "k": "↑ / ↓",
        "v": "mover la selección"
      },
      {
        "k": "ENTRAR / ESPACIO",
        "v": "abrir el elemento"
      },
      {
        "k": "ESC",
        "v": "volver al menú principal"
      },
      {
        "k": "A P T R S C",
        "v": "ir directo a las secciones"
      },
      {
        "k": "F1",
        "v": "esta pantalla de ayuda"
      },
      {
        "k": "Q",
        "v": "salir al símbolo de DOS"
      }
    ],
    "mouseTitle": "─ RATÓN / TÁCTIL ───────────────────",
    "mouse": [
      {
        "k": "pasar el cursor",
        "v": "resalta un elemento"
      },
      {
        "k": "clic / toque",
        "v": "lo abre"
      },
      {
        "k": "barra superior",
        "v": "idioma y colores como menú"
      },
      {
        "k": "[■] [↑] [×]",
        "v": "ayuda · volver al menú principal"
      },
      {
        "k": "barra de estado",
        "v": "las teclas de abajo se pueden pulsar"
      }
    ]
  },
  "exit": {
    "saved": "Configuración finalizada. Guardada en CODELOT.CFG",
    "prompt": "C:\\CODELOT>",
    "cmd": "CODELOT.EXE",
    "ready": "El comando está listo — pulse ENTRAR para ejecutarlo."
  },
  "status": {
    "help": "F1 Ayuda",
    "move": "↑↓ Mover",
    "select": "ENTRAR Abrir",
    "back": "ESC Volver",
    "item": "Elemento",
    "of": "de",
    "running": "CODELOT.EXE  640K libres",
    "colour": "Colores:",
    "lang": "Idioma:"
  },
  "palettes": {
    "ibm": "IBM",
    "sand": "ARENA",
    "amber": "ÁMBAR"
  },
  "dir": "ltr",
  // Readable page only (scripts/build-pages.mjs). Answers to the questions are assembled from the texts above.
  page: {
    ai: "Inteligencia artificial",
    faq: "Preguntas y respuestas",
    langs: "Idiomas",
    updated: "Actualizado",
    questions: [
      "¿Qué hace Codelot?",
      "¿Qué servicios ofrece Codelot?",
      "¿Qué productos ha creado Codelot?",
      "¿Con qué tecnologías de nube e infraestructura trabaja Codelot?",
      "¿Qué formatos de colaboración ofrece Codelot?",
      "¿Cómo empieza un proyecto con Codelot?",
      "¿La primera reunión es gratuita?",
      "¿Cuánto dura un piloto de IA?",
      "¿Dónde está la oficina de Codelot y cuál es su horario?",
    ],
  },
};
