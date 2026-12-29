export default {
  "code": "DE",
  "name": "Deutsch",
  "bar": {
    "home": "CODELOT",
    "setup": "SETUP",
    "help": "HILFE",
    "site": "codelot.uk"
  },
  "win": {
    "title": "CODELOT.EXE — SETUP-PROGRAMM v4.02"
  },
  "boot": [
    "Codelot BIOS v4.02  (C) 1994-2026 Codelot",
    "Prozessor       : Mensch/Maschine-Paar @ 4.77 MHz",
    "Speichertest    : 640K OK",
    "Laufwerke ....... C: CODELOT.SYS",
    "Maustreiber     : installiert",
    "Lade CODELOT.EXE ................. fertig"
  ],
  "bootSkip": "Beliebige Taste zum Überspringen . . .",
  "brand": {
    "name": "C O D E L O T",
    "tag": "Softwareentwicklung",
    "menu": "Hauptmenü"
  },
  "items": [
    {
      "id": "about",
      "key": "A",
      "label": "Über uns",
      "hint": "Wie wir arbeiten und was uns wichtig ist."
    },
    {
      "id": "projects",
      "key": "P",
      "label": "Projekte",
      "hint": "KI-Systeme, Cloud, Geschäftsanwendungen und CRM."
    },
    {
      "id": "tech",
      "key": "T",
      "label": "Technologie",
      "hint": "Zuerst KI, dann die Cloud darunter."
    },
    {
      "id": "repo",
      "key": "R",
      "label": "Repositories",
      "hint": "Open Source auf GitLab."
    },
    {
      "id": "start",
      "key": "S",
      "label": "Projekt starten",
      "hint": "Was Sie senden und wie es weitergeht."
    },
    {
      "id": "contacts",
      "key": "C",
      "label": "Kontakt",
      "hint": "E-Mail, Adresse und Bürozeiten."
    },
    {
      "id": "exit",
      "key": "Q",
      "label": "Zurück zu DOS",
      "hint": "Einstellungen speichern und beenden."
    }
  ],
  "titles": {
    "about": " ÜBER UNS ",
    "projects": " PROJEKTE — WAS WIR LIEFERN ",
    "tech": " TECHNOLOGIE — KI & PLATTFORM ",
    "repo": " REPOSITORIES — OPEN SOURCE ",
    "start": " PROJEKT STARTEN — ABLAUF ",
    "contacts": " KONTAKT — BÜRO ERREICHEN ",
    "help": " HILFE — BEDIENUNG DES PROGRAMMS "
  },
  "panelBack": "ESC drücken, um ins Hauptmenü zurückzukehren.",
  "noteLabel": "HINWEIS:",
  "about": {
    "intro": "Wir bauen KI-Systeme so, wie früher DOS-Utilities gebaut wurden: klein, schnell und ehrlich in ihrer Funktion. Modelle arbeiten in echten Geschäftsprozessen, und wir betreiben die Cloud darunter.",
    "rows": [
      {
        "k": "Team",
        "v": "KI-, Plattform- und Data-Engineers"
      },
      {
        "k": "Standort",
        "v": "Vereinigtes Königreich"
      },
      {
        "k": "Fokus",
        "v": "angewandte KI · Cloud · Business-Systeme"
      },
      {
        "k": "Modell",
        "v": "Festpreisprojekte · feste Teams"
      }
    ],
    "note": "jeder KI-Pilot kommt mit einem Plan für den Produktivbetrieb. Keine Demos für die Schublade."
  },
  "projects": {
    live: {
      title: "LAUFENDE PROJEKTE",
      rows: [
        {
          id: "sport-adviser", name: "Sport Adviser", url: "https://sportadviser.co.uk/", web: "sportadviser.co.uk", p: "Laravel · MCP · LLM",
          what: "Garmin-MCP-Server für KI-Assistenten",
          kind: "Eigenes Produkt",
          intro: "Sport Adviser ist ein MCP-Server, der Garmin-Daten mit ChatGPT, Claude, Gemini und anderen KI-Assistenten verbindet. Sportler und Trainer fragen nach Trainings, Schlaf und Erholung und senden neue Trainings an die Uhr.",
          points: [
            "Von Grund auf entwickelter MCP-Server: rund 70 Tools mit Zugriffskontrolle und versioniertem Vertrag, Trainermodus nur mit Einwilligung.",
            "Modell-Routing mit Ausweichanbietern, einem Modell je Aufgabe, Budgets, eigenen Schlüsseln der Nutzer und bereinigtem Aufrufprotokoll.",
            "Trainingsauswertungen werden von einem zweiten Modell bewertet, Trainingshypothesen an den eigenen Daten des Sportlers geprüft.",
            "Trainings werden im Garmin-Format erzeugt und erst nach Bestätigung des Sportlers an das Gerät gesendet.",
            "Rund 16.000 automatisierte Tests, Mutationstests und ein Live-Lauf vor jedem Release.",
          ],
        },
        {
          id: "novella", name: "Novella", url: "https://novella.observer/", web: "novella.observer", p: "Laravel · pgvector · AI",
          what: "Plattform zur Beobachtung der EU-Gesetzgebung",
          kind: "Eigenes Produkt, seit September 2026",
          intro: "Novella verfolgt die Gesetze der EU-Länder und die Umsetzung der EU-Richtlinien in ihnen. Es bewahrt jede Fassung eines Dokuments auf, übersetzt sie und zeigt, was sich geändert hat. Gemacht für Compliance-Fachleute, Juristen und Unternehmen, die in mehreren EU-Ländern tätig sind.",
          points: [
            "KI in der Dokumentenverarbeitung: Übersetzung, semantische Suche und Verknüpfungen zwischen Dokumenten, von KI mit zitierten Belegen geprüft.",
            "Vom ersten Commit bis zum Produktivbetrieb in 3 Monaten, mit Laravel 13, PostgreSQL mit pgvector und Filament.",
            "Architekturgrenzen werden durch automatisierte Tests gesichert, nicht durch Absprachen.",
            "Unit-, Property-based-, Mutations-, Integrations- und Vertragstests, nach Risikozonen ausgewählt.",
          ],
        },
        {
          id: "specchietto", name: "Specchietto.store", url: "https://specchietto.store/", web: "specchietto.store", p: "Laravel · Stripe · Twilio",
          what: "Shop für Autospiegel mit KI-Assistent in WhatsApp",
          kind: "Entwickelt für Tutto Per Quattro, Turin, September bis November 2026",
          intro: "Specchietto.store verkauft Autospiegel, Spiegelgläser und Abdeckungen in ganz Italien. Im WhatsApp-Verkaufskanal arbeitet ein KI-Assistent, der das Auto anhand des Kennzeichens oder eines Fotos des Fahrzeugscheins erkennt, den passenden Spiegel findet, die Bestellung anlegt und einen Zahlungslink sendet.",
          points: [
            "Gemeinsamer WhatsApp-Posteingang (Twilio) für Mitarbeiter, mit Kundenkarte und Bestelleditor; komplexe Fälle übernimmt ein Mensch.",
            "Zuordnung von Teilen zu Fahrzeugen, mit LLMs für rund 7.700 Teile gewonnen; KI-Vorschläge werden von Menschen geprüft.",
            "Shop mit 10.000 Seiten in drei Sprachen, mit serverseitigem Rendering, schema.org-Daten, llms.txt und Google-Merchant-Center-Feed.",
            "Stripe-Checkout, Versandtarife, Click & Collect sowie italienische und EU-Vorgaben.",
          ],
        },
      ],
    },
    "head": {
      "n": "Nr.",
      "what": "WAS WIR BAUEN",
      "platform": "PLATTFORM"
    },
    "rows": [
      {
        "n": "01",
        "what": "KI-Assistenten und Copiloten für Teams",
        "p": "LLM · RAG"
      },
      {
        "n": "02",
        "what": "KI-Agenten für Geschäftsprozesse",
        "p": "Agenten · Tools"
      },
      {
        "n": "03",
        "what": "Dokumenten- und E-Mail-Verarbeitung mit KI",
        "p": "OCR · LLM"
      },
      {
        "n": "04",
        "what": "KI im CRM: Scoring, Antworten, Anrufe",
        "p": "Bitrix24 · KI"
      },
      {
        "n": "05",
        "what": "Private Modell-Hosting und Fine-Tuning",
        "p": "GPU · VPC"
      },
      {
        "n": "06",
        "what": "ML-Pipelines, Evaluierung und Guardrails",
        "p": "MLOps"
      },
      {
        "n": "07",
        "what": "Cloud-Infrastruktur und Landing Zones",
        "p": "AWS · GCP"
      },
      {
        "n": "08",
        "what": "Migration vom Rechenzentrum in die Cloud",
        "p": "AWS · GCP"
      },
      {
        "n": "09",
        "what": "Container, CI/CD und Infrastructure as Code",
        "p": "K8s · Terraform"
      },
      {
        "n": "10",
        "what": "Datenplattformen, ETL und Integrationen",
        "p": "ETL · API"
      },
      {
        "n": "11",
        "what": "Webplattformen, Portale und Backoffice",
        "p": "Web · Cloud"
      },
      {
        "n": "12",
        "what": "CRM-Einführung und eigene Module",
        "p": "Bitrix24"
      },
      {
        "n": "13",
        "what": "Monitoring, Support und SLA",
        "p": "24/7 · Bereitschaft"
      }
    ],
    "note": "die meisten Projekte beginnen mit einem KI-Anwendungsfall und enden mit der Infrastruktur, die ihn betreibt."
  },
  "tech": {
    "groups": [
      {
        "title": "─ KÜNSTLICHE INTELL.─",
        "lines": [
          "[X] LLM-Integrationen",
          "[X] RAG & Vektorsuche",
          "[X] Autonome Agenten",
          "[X] Sprache & Sprachausgabe",
          "[X] Computer Vision",
          "[X] Fine-Tuning & Evaluierung"
        ]
      },
      {
        "title": "─ KI-BETRIEB ───────",
        "lines": [
          "[X] Privates Modell-Hosting",
          "[X] Prompt- & Kostenkontrolle",
          "[X] Guardrails & Audit",
          "[X] Mensch im Prozess",
          "[X] Datenpipelines für KI",
          "[X] GPU-Kapazitätsplanung"
        ]
      },
      {
        "title": "─ CLOUD ────────────",
        "lines": [
          "[X] Amazon Web Services",
          "[X] Google Cloud",
          "[X] Hybrid & On-Premise",
          "[X] Kostenoptimierung"
        ]
      },
      {
        "title": "─ INFRASTRUKTUR ────",
        "lines": [
          "[X] Kubernetes-Cluster",
          "[X] Infrastructure as Code",
          "[X] CI/CD-Pipelines",
          "[X] Monitoring & Alerting"
        ]
      },
      {
        "title": "─ DATEN ────────────",
        "lines": [
          "[X] Datenbanken & Warehouses",
          "[X] ETL und Migrationen",
          "[X] Systemintegrationen",
          "[X] Backup & Recovery"
        ]
      },
      {
        "title": "─ BUSINESS-SYSTEME ─",
        "lines": [
          "[X] Bitrix24 CRM",
          "[X] Portale & Backoffice",
          "[X] Prozessautomatisierung",
          "[X] Reporting & Dashboards"
        ]
      }
    ]
  },
  "repo": {
    "intro": "Wiederverwendbare Teile unserer Arbeit veröffentlichen wir als Open Source. Gruppe:",
    "head": {
      "repo": "REPOSITORY",
      "state": "STATUS"
    },
    "rows": [
      {
        "name": "website-editorial-rules — Redaktionsregeln für Website-Texte und ein Claude-Code-Plugin",
        "state": "ONLINE",
        "url": "https://github.com/yurievyuri/website-editorial-rules"
      },
      {
        "name": "claude-starter — Entwicklungsregeln (CLAUDE.md) für Claude Code mit Skills und Linter",
        "state": "ONLINE",
        "url": "https://github.com/yurievyuri/claude-starter"
      },
      {
        "name": "agent-runtime — Tool-Calling-Loop mit Guardrails",
        "state": "BALD"
      },
      {
        "name": "rag-kit — Retrieval-Pipeline und Evaluierung",
        "state": "BALD"
      },
      {
        "name": "bitrix-connect — Bitrix24 API-Client und Webhooks",
        "state": "BALD"
      },
      {
        "name": "tf-landing-zone — Terraform-Basis für AWS und GCP",
        "state": "BALD"
      }
    ],
    "note": "Repositories werden nach Freigabe öffentlich. Bei Bedarf früher — fragen Sie nach.",
    "link": "gitlab.com/codelot"
  },
  "start": {
    "steps": [
      {
        "n": "1.",
        "v": "Kurzes Briefing senden: Problem, Betroffene, Termin."
      },
      {
        "n": "2.",
        "v": "Wir antworten innerhalb eines Arbeitstages."
      },
      {
        "n": "3.",
        "v": "Kostenloses Scoping — 45 Minuten, keine Präsentation nötig."
      },
      {
        "n": "4.",
        "v": "Sie erhalten einen Plan: Umfang, Meilensteine, Preis, Risiken."
      },
      {
        "n": "5.",
        "v": "Pilot in 2–4 Wochen, dann Produktivbetrieb mit Support."
      }
    ],
    "includeTitle": "─ NÜTZLICH BEIZULEGEN ──────────────",
    "include": [
      "[X] Wie der Prozess heute abläuft",
      "[X] Beteiligte Systeme (Cloud, CRM, Datenbanken)",
      "[X] Welche Daten geteilt werden können",
      "[ ] Fertige Spezifikation — nicht erforderlich"
    ],
    "ctaBefore": "Schreiben Sie an",
    "ctaAfter": "— einfacher Text genügt.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107]
  },
  "contacts": {
    "rows": [
      {
        "k": "ADRESSE",
        "v": "Unit 4, Old Street Yard, London EC1V"
      },
      {
        "k": "ZEITEN",
        "v": "Mo–Fr 09:00–18:00 GMT"
      }
    ],
    "mailLabel": "E-MAIL",
    "webLabel": "WEB",
    "note": "Beschreiben Sie die Aufgabe als einfachen Text. Antwort innerhalb eines Arbeitstages.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107],
    "web": "https://codelot.uk"
  },
  "help": {
    "intro": "Das Programm verhält sich wie ein DOS-Setup-Utility. Alles ist über die Tastatur erreichbar, und alles, was drückbar aussieht, ist es auch.",
    "kbTitle": "─ TASTATUR ─────────────────────────",
    "kb": [
      {
        "k": "↑ / ↓",
        "v": "Auswahl bewegen"
      },
      {
        "k": "ENTER / LEER",
        "v": "Eintrag öffnen"
      },
      {
        "k": "ESC",
        "v": "zurück ins Hauptmenü"
      },
      {
        "k": "A P T R S C",
        "v": "direkt zu den Abschnitten"
      },
      {
        "k": "F1",
        "v": "dieser Hilfebildschirm"
      },
      {
        "k": "Q",
        "v": "zurück zur DOS-Eingabe"
      }
    ],
    "mouseTitle": "─ MAUS / TOUCH ─────────────────────",
    "mouse": [
      {
        "k": "Zeiger",
        "v": "hebt einen Eintrag hervor"
      },
      {
        "k": "Klick / Tipp",
        "v": "öffnet ihn"
      },
      {
        "k": "Obere Zeile",
        "v": "Sprache und Farben als Menü"
      },
      {
        "k": "[■] [↑] [×]",
        "v": "Hilfe · zurück ins Hauptmenü"
      },
      {
        "k": "Statuszeile",
        "v": "die Tasten unten sind klickbar"
      }
    ]
  },
  "exit": {
    "saved": "Setup beendet. Konfiguration in CODELOT.CFG gespeichert",
    "prompt": "C:\\CODELOT>",
    "cmd": "CODELOT.EXE",
    "ready": "Befehl steht bereit — ENTER drücken zum Ausführen."
  },
  "status": {
    "help": "F1 Hilfe",
    "move": "↑↓ Bewegen",
    "select": "ENTER Wählen",
    "back": "ESC Zurück",
    "item": "Eintrag",
    "of": "von",
    "running": "CODELOT.EXE  640K frei",
    "colour": "Farben:",
    "lang": "Sprache:"
  },
  "palettes": {
    "ibm": "IBM",
    "sand": "SAND",
    "amber": "AMBER"
  },
  "dir": "ltr",
  // Readable page only (scripts/build-pages.mjs). Answers to the questions are assembled from the texts above.
  page: {
    ai: "Künstliche Intelligenz",
    faq: "Fragen und Antworten",
    langs: "Sprachen",
    updated: "Aktualisiert",
    questions: [
      "Was macht Codelot?",
      "Welche Leistungen bietet Codelot an?",
      "Welche Produkte hat Codelot entwickelt?",
      "Mit welchen Cloud- und Infrastrukturtechnologien arbeitet Codelot?",
      "Welche Formen der Zusammenarbeit bietet Codelot an?",
      "Wie beginnt ein Projekt mit Codelot?",
      "Ist das erste Gespräch kostenlos?",
      "Wie lange dauert ein KI-Pilot?",
      "Wo ist das Büro von Codelot und wann ist es geöffnet?",
    ],
  },
};
