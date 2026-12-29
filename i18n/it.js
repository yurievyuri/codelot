export default {
  "code": "IT",
  "name": "Italiano",
  "bar": {
    "home": "CODELOT",
    "setup": "CONFIG",
    "help": "AIUTO",
    "site": "codelot.uk"
  },
  "win": {
    "title": "CODELOT.EXE — UTILITÀ DI CONFIGURAZIONE v4.02"
  },
  "boot": [
    "Codelot BIOS v4.02  (C) 1994-2026 Codelot",
    "Processore      : coppia uomo/macchina @ 4.77 MHz",
    "Test memoria    : 640K OK",
    "Rilevamento dischi ... C: CODELOT.SYS",
    "Driver mouse    : installato",
    "Caricamento CODELOT.EXE ........... fatto"
  ],
  "bootSkip": "Premi un tasto per saltare . . .",
  "brand": {
    "name": "C O D E L O T",
    "tag": "Ingegneria del software",
    "menu": "Menu principale"
  },
  "items": [
    {
      "id": "about",
      "key": "A",
      "label": "Chi siamo",
      "hint": "Come lavoriamo e cosa ci sta a cuore."
    },
    {
      "id": "projects",
      "key": "P",
      "label": "Progetti",
      "hint": "Sistemi IA, cloud, applicazioni aziendali e CRM."
    },
    {
      "id": "tech",
      "key": "T",
      "label": "Tecnologie",
      "hint": "Prima l'IA, poi il cloud che la sostiene."
    },
    {
      "id": "repo",
      "key": "R",
      "label": "Repository",
      "hint": "Il nostro open source su GitLab."
    },
    {
      "id": "start",
      "key": "S",
      "label": "Avvia un progetto",
      "hint": "Cosa inviarci e cosa succede dopo."
    },
    {
      "id": "contacts",
      "key": "C",
      "label": "Contatti",
      "hint": "E-mail, indirizzo e orari."
    },
    {
      "id": "exit",
      "key": "Q",
      "label": "Esci al DOS",
      "hint": "Salva la configurazione ed esci."
    }
  ],
  "titles": {
    "about": " CHI SIAMO ",
    "projects": " PROGETTI — COSA REALIZZIAMO ",
    "tech": " TECNOLOGIE — IA E PIATTAFORMA ",
    "repo": " REPOSITORY — OPEN SOURCE ",
    "start": " AVVIA UN PROGETTO — PROCEDURA ",
    "contacts": " CONTATTI — SCRIVERE ALL'UFFICIO ",
    "help": " AIUTO — COME USARE IL PROGRAMMA "
  },
  "panelBack": "Premi ESC per tornare al menu principale.",
  "noteLabel": "NOTA:",
  "about": {
    "intro": "Costruiamo sistemi di IA come si costruivano le utilità DOS: piccoli, rapidi e onesti su ciò che fanno. I modelli lavorano dentro processi aziendali reali e noi gestiamo il cloud che li tiene in piedi.",
    "rows": [
      {
        "k": "Team",
        "v": "ingegneri IA, piattaforma e dati"
      },
      {
        "k": "Sede",
        "v": "Regno Unito"
      },
      {
        "k": "Focus",
        "v": "IA applicata · cloud · sistemi aziendali"
      },
      {
        "k": "Formato",
        "v": "progetti a perimetro fisso · team dedicato"
      }
    ],
    "note": "ogni pilota di IA arriva con un piano per la produzione. Nessuna demo destinata a morire."
  },
  "projects": {
    live: {
      title: "PROGETTI ONLINE",
      rows: [
        {
          id: "sport-adviser", name: "Sport Adviser", url: "https://sportadviser.co.uk/", web: "sportadviser.co.uk", p: "Laravel · MCP · LLM",
          what: "Server MCP Garmin per assistenti IA",
          kind: "Prodotto proprio",
          intro: "Sport Adviser è un server MCP che collega i dati Garmin a ChatGPT, Claude, Gemini e altri assistenti IA. Atleti e allenatori chiedono di allenamenti, sonno e recupero e inviano nuovi allenamenti all'orologio.",
          points: [
            "Server MCP creato da zero: circa 70 strumenti con controllo degli accessi e contratto versionato, e una modalità allenatore basata sul consenso.",
            "Instradamento dei modelli con passaggio a un altro fornitore in caso di guasto, un modello per attività, budget, chiavi proprie dell'utente e registro delle chiamate senza dati sensibili.",
            "Analisi delle sessioni valutate da un secondo modello e ipotesi di allenamento verificate sui dati dell'atleta.",
            "Allenamenti generati nel formato Garmin e inviati al dispositivo solo dopo la conferma dell'atleta.",
            "Circa 16.000 test automatici, mutation testing e una prova reale prima di ogni rilascio.",
          ],
        },
        {
          id: "novella", name: "Novella", url: "https://novella.observer/", web: "novella.observer", p: "Laravel · pgvector · AI",
          what: "Piattaforma di monitoraggio della legislazione UE",
          kind: "Prodotto proprio, da settembre 2026",
          intro: "Novella segue le leggi dei Paesi dell'Unione europea e il modo in cui vi vengono recepite le direttive UE. Conserva ogni versione di un documento, la traduce e mostra che cosa è cambiato. È pensata per specialisti di compliance, avvocati e aziende che operano in più Paesi UE.",
          points: [
            "IA nel trattamento dei documenti: traduzione, ricerca semantica e collegamenti tra documenti verificati dall'IA con citazioni a supporto.",
            "Dal primo commit alla produzione in 3 mesi, con Laravel 13, PostgreSQL con pgvector e Filament.",
            "I confini dell'architettura sono garantiti da test automatici, non da accordi.",
            "Test unitari, property-based, di mutazione, di integrazione e di contratto, scelti per zona di rischio.",
          ],
        },
        {
          id: "specchietto", name: "Specchietto.store", url: "https://specchietto.store/", web: "specchietto.store", p: "Laravel · Stripe · Twilio",
          what: "Negozio di specchietti con assistente IA su WhatsApp",
          kind: "Realizzato per Tutto Per Quattro, Torino, da settembre a novembre 2026",
          intro: "Specchietto.store vende specchietti retrovisori, vetri e calotte in tutta Italia. Il canale di vendita WhatsApp usa un assistente IA che identifica l'auto dalla targa o da una foto del libretto di circolazione, trova lo specchietto, crea l'ordine e invia un link di pagamento.",
          points: [
            "Casella WhatsApp unificata (Twilio) per gli operatori, con scheda cliente e creazione dell'ordine; i casi complessi passano a una persona.",
            "Dati di compatibilità tra ricambi e veicoli estratti con LLM per circa 7.700 ricambi, con revisione umana dei suggerimenti dell'IA.",
            "Negozio di 10.000 pagine in tre lingue, con rendering lato server, dati schema.org, llms.txt e feed Google Merchant Center.",
            "Pagamento con Stripe, tariffe di spedizione, ritiro in negozio e conformità alle norme italiane e UE.",
          ],
        },
      ],
    },
    "head": {
      "n": "N.",
      "what": "COSA REALIZZIAMO",
      "platform": "PIATTAFORMA"
    },
    "rows": [
      {
        "n": "01",
        "what": "Assistenti e copiloti IA per il personale",
        "p": "LLM · RAG"
      },
      {
        "n": "02",
        "what": "Agenti IA che eseguono i processi",
        "p": "agenti · tools"
      },
      {
        "n": "03",
        "what": "Elaborazione di documenti ed e-mail con IA",
        "p": "OCR · LLM"
      },
      {
        "n": "04",
        "what": "IA nel CRM: scoring, risposte, chiamate",
        "p": "Bitrix24 · IA"
      },
      {
        "n": "05",
        "what": "Hosting privato e fine-tuning dei modelli",
        "p": "GPU · VPC"
      },
      {
        "n": "06",
        "what": "Pipeline ML, valutazione e guardrail",
        "p": "MLOps"
      },
      {
        "n": "07",
        "what": "Infrastruttura cloud e landing zone",
        "p": "AWS · GCP"
      },
      {
        "n": "08",
        "what": "Migrazione dal data center al cloud",
        "p": "AWS · GCP"
      },
      {
        "n": "09",
        "what": "Container, CI/CD e infrastructure as code",
        "p": "K8s · Terraform"
      },
      {
        "n": "10",
        "what": "Piattaforme dati, ETL e integrazioni",
        "p": "ETL · API"
      },
      {
        "n": "11",
        "what": "Piattaforme web, portali e back-office",
        "p": "web · cloud"
      },
      {
        "n": "12",
        "what": "Implementazione CRM e moduli su misura",
        "p": "Bitrix24"
      },
      {
        "n": "13",
        "what": "Monitoraggio, supporto e SLA",
        "p": "24/7 · reperibilità"
      }
    ],
    "note": "la maggior parte dei progetti inizia con un caso d'uso di IA e finisce con l'infrastruttura che lo mantiene."
  },
  "tech": {
    "groups": [
      {
        "title": "─ INTELLIGENZA ART. ─",
        "lines": [
          "[X] Integrazioni LLM",
          "[X] RAG e ricerca vettoriale",
          "[X] Agenti autonomi",
          "[X] Voce e parlato",
          "[X] Visione artificiale",
          "[X] Fine-tuning e valutazione"
        ]
      },
      {
        "title": "─ OPERATIVITÀ IA ───",
        "lines": [
          "[X] Hosting privato dei modelli",
          "[X] Controllo prompt e costi",
          "[X] Guardrail e audit",
          "[X] Umano nel ciclo",
          "[X] Pipeline dati per l'IA",
          "[X] Pianificazione GPU"
        ]
      },
      {
        "title": "─ CLOUD ────────────",
        "lines": [
          "[X] Amazon Web Services",
          "[X] Google Cloud",
          "[X] Ibrido e on-premise",
          "[X] Ottimizzazione dei costi"
        ]
      },
      {
        "title": "─ INFRASTRUTTURA ───",
        "lines": [
          "[X] Cluster Kubernetes",
          "[X] Infrastructure as code",
          "[X] Pipeline CI/CD",
          "[X] Monitoraggio e alert"
        ]
      },
      {
        "title": "─ DATI ─────────────",
        "lines": [
          "[X] Database e data warehouse",
          "[X] ETL e migrazioni",
          "[X] Integrazione di sistemi",
          "[X] Backup e ripristino"
        ]
      },
      {
        "title": "─ SISTEMI AZIENDALI ",
        "lines": [
          "[X] CRM Bitrix24",
          "[X] Portali e back-office",
          "[X] Automazione dei processi",
          "[X] Reportistica e dashboard"
        ]
      }
    ]
  },
  "repo": {
    "intro": "Le parti riutilizzabili del nostro lavoro sono pubblicate come open source. Gruppo:",
    "head": {
      "repo": "REPOSITORY",
      "state": "STATO"
    },
    "rows": [
      {
        "name": "website-editorial-rules — regole editoriali per i testi web e plugin per Claude Code",
        "state": "PUBBLICO",
        "url": "https://github.com/yurievyuri/website-editorial-rules"
      },
      {
        "name": "claude-starter — regole di sviluppo CLAUDE.md per Claude Code, con skill e linter",
        "state": "PUBBLICO",
        "url": "https://github.com/yurievyuri/claude-starter"
      },
      {
        "name": "agent-runtime — ciclo di tool calling con guardrail",
        "state": "PRESTO"
      },
      {
        "name": "rag-kit — pipeline di retrieval e valutazione",
        "state": "PRESTO"
      },
      {
        "name": "bitrix-connect — client API e webhook Bitrix24",
        "state": "PRESTO"
      },
      {
        "name": "tf-landing-zone — base Terraform per AWS e GCP",
        "state": "PRESTO"
      }
    ],
    "note": "i repository diventano pubblici dopo l'approvazione. Se serve prima, scrivici.",
    "link": "gitlab.com/codelot"
  },
  "start": {
    "steps": [
      {
        "n": "1.",
        "v": "Invia un brief breve: il problema, chi coinvolge, la scadenza."
      },
      {
        "n": "2.",
        "v": "Rispondiamo entro un giorno lavorativo."
      },
      {
        "n": "3.",
        "v": "Sessione di scoping gratuita — 45 minuti, senza presentazione."
      },
      {
        "n": "4.",
        "v": "Ricevi un piano scritto: perimetro, tappe, prezzo, rischi."
      },
      {
        "n": "5.",
        "v": "Pilota in 2–4 settimane, poi produzione con supporto."
      }
    ],
    "includeTitle": "─ UTILE DA ALLEGARE ────────────────",
    "include": [
      "[X] Come funziona il processo oggi",
      "[X] Sistemi coinvolti (cloud, CRM, database)",
      "[X] Quali dati puoi condividere e quali no",
      "[ ] Una specifica completa — non necessaria"
    ],
    "ctaBefore": "Scrivi a",
    "ctaAfter": "— basta testo semplice.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107]
  },
  "contacts": {
    "rows": [
      {
        "k": "INDIRIZZO",
        "v": "Unit 4, Old Street Yard, London EC1V"
      },
      {
        "k": "ORARI",
        "v": "Lun–Ven 09:00–18:00 GMT"
      }
    ],
    "mailLabel": "E-MAIL",
    "webLabel": "SITO",
    "note": "Descrivi l'esigenza in testo semplice. Rispondiamo entro un giorno lavorativo.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107],
    "web": "https://codelot.uk"
  },
  "help": {
    "intro": "Il programma si comporta come un'utilità di configurazione DOS. Tutto è raggiungibile da tastiera e tutto ciò che sembra premibile lo è.",
    "kbTitle": "─ TASTIERA ─────────────────────────",
    "kb": [
      {
        "k": "↑ / ↓",
        "v": "sposta la selezione"
      },
      {
        "k": "INVIO / SPAZIO",
        "v": "apre la voce"
      },
      {
        "k": "ESC",
        "v": "torna al menu principale"
      },
      {
        "k": "A P T R S C",
        "v": "vai diretto alle sezioni"
      },
      {
        "k": "F1",
        "v": "questa schermata di aiuto"
      },
      {
        "k": "Q",
        "v": "esci al prompt DOS"
      }
    ],
    "mouseTitle": "─ MOUSE / TOCCO ────────────────────",
    "mouse": [
      {
        "k": "passaggio",
        "v": "evidenzia una voce"
      },
      {
        "k": "clic / tap",
        "v": "la apre"
      },
      {
        "k": "barra in alto",
        "v": "lingua e colori come menu"
      },
      {
        "k": "[■] [↑] [×]",
        "v": "aiuto · torna al menu principale"
      },
      {
        "k": "barra di stato",
        "v": "i tasti in basso sono cliccabili"
      }
    ]
  },
  "exit": {
    "saved": "Configurazione completata. Salvata in CODELOT.CFG",
    "prompt": "C:\\CODELOT>",
    "cmd": "CODELOT.EXE",
    "ready": "Il comando è pronto — premi INVIO per eseguirlo."
  },
  "status": {
    "help": "F1 Aiuto",
    "move": "↑↓ Sposta",
    "select": "INVIO Apri",
    "back": "ESC Indietro",
    "item": "Voce",
    "of": "di",
    "running": "CODELOT.EXE  640K liberi",
    "colour": "Colori:",
    "lang": "Lingua:"
  },
  "palettes": {
    "ibm": "IBM",
    "sand": "SABBIA",
    "amber": "AMBRA"
  },
  "dir": "ltr",
  // Readable page only (scripts/build-pages.mjs). Answers to the questions are assembled from the texts above.
  page: {
    ai: "Intelligenza artificiale",
    faq: "Domande e risposte",
    langs: "Lingue",
    updated: "Aggiornato",
    questions: [
      "Di cosa si occupa Codelot?",
      "Quali servizi offre Codelot?",
      "Quali prodotti ha realizzato Codelot?",
      "Con quali tecnologie cloud e di infrastruttura lavora Codelot?",
      "Quali formati di collaborazione offre Codelot?",
      "Come inizia un progetto con Codelot?",
      "Il primo incontro è gratuito?",
      "Quanto dura un pilota di IA?",
      "Dove si trova l'ufficio di Codelot e quando è aperto?",
    ],
  },
};
