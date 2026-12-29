export default {
  "code": "FR",
  "name": "Français",
  "bar": {
    "home": "CODELOT",
    "setup": "CONFIG",
    "help": "AIDE",
    "site": "codelot.uk"
  },
  "win": {
    "title": "CODELOT.EXE — UTILITAIRE DE CONFIGURATION v4.02"
  },
  "boot": [
    "Codelot BIOS v4.02  (C) 1994-2026 Codelot",
    "Processeur      : binôme humain/machine @ 4.77 MHz",
    "Test mémoire    : 640K OK",
    "Détection des disques ... C: CODELOT.SYS",
    "Pilote souris   : installé",
    "Chargement de CODELOT.EXE ......... terminé"
  ],
  "bootSkip": "Appuyez sur une touche pour passer . . .",
  "brand": {
    "name": "C O D E L O T",
    "tag": "Ingénierie logicielle",
    "menu": "Menu principal"
  },
  "items": [
    {
      "id": "about",
      "key": "A",
      "label": "À propos",
      "hint": "Comment nous travaillons et ce qui compte pour nous."
    },
    {
      "id": "projects",
      "key": "P",
      "label": "Projets",
      "hint": "Systèmes IA, cloud, applications métier et CRM."
    },
    {
      "id": "tech",
      "key": "T",
      "label": "Technologies",
      "hint": "L'IA d'abord, puis le cloud qui la fait tourner."
    },
    {
      "id": "repo",
      "key": "R",
      "label": "Dépôts",
      "hint": "Notre open source publié sur GitLab."
    },
    {
      "id": "start",
      "key": "S",
      "label": "Démarrer un projet",
      "hint": "Ce qu'il faut envoyer et la suite."
    },
    {
      "id": "contacts",
      "key": "C",
      "label": "Contacts",
      "hint": "E-mail, adresse et horaires."
    },
    {
      "id": "exit",
      "key": "Q",
      "label": "Quitter vers DOS",
      "hint": "Enregistrer la configuration et quitter."
    }
  ],
  "titles": {
    "about": " À PROPOS ",
    "projects": " PROJETS — CE QUE NOUS LIVRONS ",
    "tech": " TECHNOLOGIES — IA & PLATEFORME ",
    "repo": " DÉPÔTS — OPEN SOURCE ",
    "start": " DÉMARRER UN PROJET — PROCÉDURE ",
    "contacts": " CONTACTS — JOINDRE LE BUREAU ",
    "help": " AIDE — UTILISATION DU PROGRAMME "
  },
  "panelBack": "Appuyez sur ESC pour revenir au menu principal.",
  "noteLabel": "NOTE :",
  "about": {
    "intro": "Nous construisons des systèmes d'IA comme on écrivait les utilitaires DOS : petits, rapides et honnêtes sur ce qu'ils font. Les modèles travaillent dans de vrais processus métier, et nous opérons le cloud en dessous.",
    "rows": [
      {
        "k": "Équipe",
        "v": "ingénieurs IA, plateforme et données"
      },
      {
        "k": "Basés",
        "v": "Royaume-Uni"
      },
      {
        "k": "Focus",
        "v": "IA appliquée · cloud · systèmes métier"
      },
      {
        "k": "Format",
        "v": "forfait · équipe dédiée"
      }
    ],
    "note": "chaque pilote IA arrive avec un plan de mise en production. Pas de démos sans lendemain."
  },
  "projects": {
    live: {
      title: "PROJETS EN LIGNE",
      rows: [
        {
          id: "sport-adviser", name: "Sport Adviser", url: "https://sportadviser.co.uk/", web: "sportadviser.co.uk", p: "Laravel · MCP · LLM",
          what: "Serveur MCP Garmin pour assistants IA",
          kind: "Produit maison",
          intro: "Sport Adviser est un serveur MCP qui relie les données Garmin à ChatGPT, Claude, Gemini et d'autres assistants IA. Sportifs et entraîneurs posent des questions sur les séances, le sommeil et la récupération, et envoient de nouvelles séances sur la montre.",
          points: [
            "Serveur MCP conçu de zéro : environ 70 outils avec contrôle d'accès et contrat versionné, et un mode entraîneur soumis au consentement.",
            "Routage des modèles avec bascule entre fournisseurs, un modèle par tâche, des budgets, les clés propres des utilisateurs et un journal des appels expurgé.",
            "Analyses de séances notées par un second modèle, et hypothèses d'entraînement vérifiées sur les données du sportif.",
            "Séances générées au format Garmin et envoyées sur l'appareil uniquement après confirmation du sportif.",
            "Environ 16 000 tests automatisés, des tests de mutation et un essai réel avant chaque version.",
          ],
        },
        {
          id: "novella", name: "Novella", url: "https://novella.observer/", web: "novella.observer", p: "Laravel · pgvector · AI",
          what: "Plateforme de veille de la législation européenne",
          kind: "Produit maison, depuis septembre 2026",
          intro: "Novella suit les lois des pays de l'Union européenne et la façon dont les directives européennes y sont transposées. Le service conserve chaque version d'un document, la traduit et montre ce qui a changé. Il s'adresse aux spécialistes de la conformité, aux juristes et aux entreprises actives dans plusieurs pays de l'UE.",
          points: [
            "L'IA dans le traitement des documents : traduction, recherche sémantique et liens entre documents vérifiés par l'IA, citations à l'appui.",
            "Du premier commit à la production en 3 mois, sur Laravel 13, PostgreSQL avec pgvector et Filament.",
            "Les limites de l'architecture sont garanties par des tests automatisés plutôt que par des accords.",
            "Tests unitaires, fondés sur les propriétés, de mutation, d'intégration et de contrat, choisis selon les zones de risque.",
          ],
        },
        {
          id: "specchietto", name: "Specchietto.store", url: "https://specchietto.store/", web: "specchietto.store", p: "Laravel · Stripe · Twilio",
          what: "Boutique de rétroviseurs avec assistant IA sur WhatsApp",
          kind: "Réalisé pour Tutto Per Quattro, Turin, de septembre à novembre 2026",
          intro: "Specchietto.store vend des rétroviseurs, des miroirs et des coques dans toute l'Italie. Son canal de vente WhatsApp s'appuie sur un assistant IA qui identifie la voiture à partir de la plaque ou d'une photo du certificat d'immatriculation, trouve le rétroviseur, crée la commande et envoie un lien de paiement.",
          points: [
            "Boîte de réception WhatsApp commune (Twilio) pour les opérateurs, avec fiche client et création de commande ; les cas complexes sont confiés à une personne.",
            "Correspondances entre pièces et véhicules extraites par LLM pour environ 7 700 pièces, avec contrôle humain des suggestions de l'IA.",
            "Boutique de 10 000 pages en trois langues, avec rendu côté serveur, données schema.org, llms.txt et flux Google Merchant Center.",
            "Paiement Stripe, tarifs de livraison, retrait sur place et conformité italienne et européenne.",
          ],
        },
      ],
    },
    "head": {
      "n": "N°",
      "what": "CE QUE NOUS CONSTRUISONS",
      "platform": "PLATEFORME"
    },
    "rows": [
      {
        "n": "01",
        "what": "Assistants et copilotes IA pour les équipes",
        "p": "LLM · RAG"
      },
      {
        "n": "02",
        "what": "Agents IA qui exécutent les processus",
        "p": "agents · outils"
      },
      {
        "n": "03",
        "what": "Traitement de documents et e-mails par IA",
        "p": "OCR · LLM"
      },
      {
        "n": "04",
        "what": "IA dans le CRM : scoring, réponses, appels",
        "p": "Bitrix24 · IA"
      },
      {
        "n": "05",
        "what": "Hébergement privé et fine-tuning de modèles",
        "p": "GPU · VPC"
      },
      {
        "n": "06",
        "what": "Pipelines ML, évaluation et garde-fous",
        "p": "MLOps"
      },
      {
        "n": "07",
        "what": "Infrastructure cloud et landing zones",
        "p": "AWS · GCP"
      },
      {
        "n": "08",
        "what": "Migration du datacenter vers le cloud",
        "p": "AWS · GCP"
      },
      {
        "n": "09",
        "what": "Conteneurs, CI/CD et infrastructure as code",
        "p": "K8s · Terraform"
      },
      {
        "n": "10",
        "what": "Plateformes de données, ETL et intégrations",
        "p": "ETL · API"
      },
      {
        "n": "11",
        "what": "Plateformes web, portails et back-office",
        "p": "web · cloud"
      },
      {
        "n": "12",
        "what": "Déploiement CRM et modules sur mesure",
        "p": "Bitrix24"
      },
      {
        "n": "13",
        "what": "Supervision, support et SLA",
        "p": "24/7 · astreinte"
      }
    ],
    "note": "la plupart des missions commencent par un cas d'usage IA et finissent par l'infrastructure qui le maintient."
  },
  "tech": {
    "groups": [
      {
        "title": "─ INTELLIGENCE ART. ─",
        "lines": [
          "[X] Intégrations LLM",
          "[X] RAG et recherche vectorielle",
          "[X] Agents autonomes",
          "[X] Voix et parole",
          "[X] Vision par ordinateur",
          "[X] Fine-tuning et évaluation"
        ]
      },
      {
        "title": "─ EXPLOITATION IA ──",
        "lines": [
          "[X] Hébergement privé de modèles",
          "[X] Contrôle des prompts et coûts",
          "[X] Garde-fous et audit",
          "[X] Humain dans la boucle",
          "[X] Pipelines de données pour l'IA",
          "[X] Planification GPU"
        ]
      },
      {
        "title": "─ CLOUD ────────────",
        "lines": [
          "[X] Amazon Web Services",
          "[X] Google Cloud",
          "[X] Hybride et sur site",
          "[X] Optimisation des coûts"
        ]
      },
      {
        "title": "─ INFRASTRUCTURE ───",
        "lines": [
          "[X] Clusters Kubernetes",
          "[X] Infrastructure as code",
          "[X] Pipelines CI/CD",
          "[X] Supervision et alertes"
        ]
      },
      {
        "title": "─ DONNÉES ──────────",
        "lines": [
          "[X] Bases et entrepôts",
          "[X] ETL et migrations",
          "[X] Intégrations de systèmes",
          "[X] Sauvegarde et restauration"
        ]
      },
      {
        "title": "─ SYSTÈMES MÉTIER ──",
        "lines": [
          "[X] CRM Bitrix24",
          "[X] Portails et back-office",
          "[X] Automatisation des processus",
          "[X] Reporting et tableaux de bord"
        ]
      }
    ]
  },
  "repo": {
    "intro": "Les briques réutilisables de notre travail sont publiées en open source. Groupe :",
    "head": {
      "repo": "DÉPÔT",
      "state": "ÉTAT"
    },
    "rows": [
      {
        "name": "website-editorial-rules — règles éditoriales pour les textes web et plugin Claude Code",
        "state": "PUBLIC",
        "url": "https://github.com/yurievyuri/website-editorial-rules"
      },
      {
        "name": "claude-starter — règles d'ingénierie CLAUDE.md pour Claude Code, avec skills et linter",
        "state": "PUBLIC",
        "url": "https://github.com/yurievyuri/claude-starter"
      },
      {
        "name": "agent-runtime — boucle d'appel d'outils avec garde-fous",
        "state": "BIENTÔT"
      },
      {
        "name": "rag-kit — pipeline de recherche et évaluation",
        "state": "BIENTÔT"
      },
      {
        "name": "bitrix-connect — client API et webhooks Bitrix24",
        "state": "BIENTÔT"
      },
      {
        "name": "tf-landing-zone — base Terraform pour AWS et GCP",
        "state": "BIENTÔT"
      }
    ],
    "note": "les dépôts deviennent publics après validation. Besoin d'un accès anticipé — demandez.",
    "link": "gitlab.com/codelot"
  },
  "start": {
    "steps": [
      {
        "n": "1.",
        "v": "Envoyez un brief court : le problème, les personnes concernées, l'échéance."
      },
      {
        "n": "2.",
        "v": "Nous répondons en un jour ouvré."
      },
      {
        "n": "3.",
        "v": "Cadrage gratuit — 45 minutes, sans présentation."
      },
      {
        "n": "4.",
        "v": "Vous recevez un plan écrit : périmètre, jalons, prix, risques."
      },
      {
        "n": "5.",
        "v": "Pilote en 2 à 4 semaines, puis production avec support."
      }
    ],
    "includeTitle": "─ UTILE À JOINDRE ──────────────────",
    "include": [
      "[X] Le fonctionnement actuel du processus",
      "[X] Les systèmes concernés (cloud, CRM, bases)",
      "[X] Les données que vous pouvez partager",
      "[ ] Un cahier des charges — non obligatoire"
    ],
    "ctaBefore": "Écrivez à",
    "ctaAfter": "— le texte brut suffit.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107]
  },
  "contacts": {
    "rows": [
      {
        "k": "ADRESSE",
        "v": "Unit 4, Old Street Yard, London EC1V"
      },
      {
        "k": "HORAIRES",
        "v": "Lun–Ven 09:00–18:00 GMT"
      }
    ],
    "mailLabel": "E-MAIL",
    "webLabel": "SITE",
    "note": "Décrivez votre besoin en texte simple. Réponse en un jour ouvré.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107],
    "web": "https://codelot.uk"
  },
  "help": {
    "intro": "Ce programme se comporte comme un utilitaire de configuration DOS. Tout est accessible au clavier, et tout ce qui semble cliquable l'est.",
    "kbTitle": "─ CLAVIER ──────────────────────────",
    "kb": [
      {
        "k": "↑ / ↓",
        "v": "déplacer la sélection"
      },
      {
        "k": "ENTRÉE / ESPACE",
        "v": "ouvrir l'élément"
      },
      {
        "k": "ESC",
        "v": "revenir au menu principal"
      },
      {
        "k": "A P T R S C",
        "v": "aller directement aux sections"
      },
      {
        "k": "F1",
        "v": "cet écran d'aide"
      },
      {
        "k": "Q",
        "v": "quitter vers l'invite DOS"
      }
    ],
    "mouseTitle": "─ SOURIS / TACTILE ─────────────────",
    "mouse": [
      {
        "k": "survol",
        "v": "met un élément en surbrillance"
      },
      {
        "k": "clic / tap",
        "v": "l'ouvre"
      },
      {
        "k": "barre du haut",
        "v": "langue et couleurs en menu déroulant"
      },
      {
        "k": "[■] [↑] [×]",
        "v": "aide · retour au menu principal"
      },
      {
        "k": "barre d'état",
        "v": "les touches en bas sont cliquables"
      }
    ]
  },
  "exit": {
    "saved": "Configuration terminée. Enregistrée dans CODELOT.CFG",
    "prompt": "C:\\CODELOT>",
    "cmd": "CODELOT.EXE",
    "ready": "La commande est prête — appuyez sur ENTRÉE pour l'exécuter."
  },
  "status": {
    "help": "F1 Aide",
    "move": "↑↓ Naviguer",
    "select": "ENTRÉE Ouvrir",
    "back": "ESC Retour",
    "item": "Élément",
    "of": "sur",
    "running": "CODELOT.EXE  640K libre",
    "colour": "Couleurs :",
    "lang": "Langue :"
  },
  "palettes": {
    "ibm": "IBM",
    "sand": "SABLE",
    "amber": "AMBRE"
  },
  "dir": "ltr",
  // Readable page only (scripts/build-pages.mjs). Answers to the questions are assembled from the texts above.
  page: {
    ai: "Intelligence artificielle",
    faq: "Questions et réponses",
    langs: "Langues",
    updated: "Mis à jour",
    questions: [
      "Que fait Codelot ?",
      "Quels services propose Codelot ?",
      "Quels produits Codelot a-t-il créés ?",
      "Avec quelles technologies cloud et d'infrastructure Codelot travaille-t-il ?",
      "Quels formats de collaboration propose Codelot ?",
      "Comment démarre un projet avec Codelot ?",
      "Le premier rendez-vous est-il gratuit ?",
      "Combien de temps dure un pilote IA ?",
      "Où se trouve le bureau de Codelot et quand est-il ouvert ?",
    ],
  },
};
