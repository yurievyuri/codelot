export default {
  "code": "PT",
  "name": "Português",
  "bar": {
    "home": "CODELOT",
    "setup": "CONFIG",
    "help": "AJUDA",
    "site": "codelot.uk"
  },
  "win": {
    "title": "CODELOT.EXE — UTILITÁRIO DE CONFIGURAÇÃO v4.02"
  },
  "boot": [
    "Codelot BIOS v4.02  (C) 1994-2026 Codelot",
    "Processador     : par humano/máquina @ 4.77 MHz",
    "Teste de memória: 640K OK",
    "Detectando discos ... C: CODELOT.SYS",
    "Driver do rato  : instalado",
    "Carregando CODELOT.EXE ............ concluído"
  ],
  "bootSkip": "Prima qualquer tecla para saltar . . .",
  "brand": {
    "name": "C O D E L O T",
    "tag": "Engenharia de software",
    "menu": "Menu principal"
  },
  "items": [
    {
      "id": "about",
      "key": "A",
      "label": "Sobre",
      "hint": "Como trabalhamos e o que valorizamos."
    },
    {
      "id": "projects",
      "key": "P",
      "label": "Projetos",
      "hint": "Sistemas de IA, nuvem, aplicações de negócio e CRM."
    },
    {
      "id": "tech",
      "key": "T",
      "label": "Tecnologia",
      "hint": "Primeiro a IA, depois a nuvem que a sustenta."
    },
    {
      "id": "repo",
      "key": "R",
      "label": "Repositórios",
      "hint": "O código aberto que publicamos no GitLab."
    },
    {
      "id": "start",
      "key": "S",
      "label": "Iniciar projeto",
      "hint": "O que enviar e o que acontece depois."
    },
    {
      "id": "contacts",
      "key": "C",
      "label": "Contactos",
      "hint": "E-mail, endereço e horário."
    },
    {
      "id": "exit",
      "key": "Q",
      "label": "Sair para o DOS",
      "hint": "Guardar a configuração e sair."
    }
  ],
  "titles": {
    "about": " SOBRE ",
    "projects": " PROJETOS — O QUE ENTREGAMOS ",
    "tech": " TECNOLOGIA — IA E PLATAFORMA ",
    "repo": " REPOSITÓRIOS — CÓDIGO ABERTO ",
    "start": " INICIAR PROJETO — PROCEDIMENTO ",
    "contacts": " CONTACTOS — FALAR COM O ESCRITÓRIO ",
    "help": " AJUDA — COMO USAR O PROGRAMA "
  },
  "panelBack": "Prima ESC para voltar ao menu principal.",
  "noteLabel": "NOTA:",
  "about": {
    "intro": "Construímos sistemas de IA como se construíam os utilitários de DOS: pequenos, rápidos e honestos sobre o que fazem. Os modelos trabalham dentro de processos de negócio reais e nós operamos a nuvem por baixo.",
    "rows": [
      {
        "k": "Equipa",
        "v": "engenheiros de IA, plataforma e dados"
      },
      {
        "k": "Sede",
        "v": "Reino Unido"
      },
      {
        "k": "Foco",
        "v": "IA aplicada · nuvem · sistemas de negócio"
      },
      {
        "k": "Formato",
        "v": "âmbito fixo · equipa dedicada"
      }
    ],
    "note": "cada piloto de IA vem com um plano para produção. Sem demonstrações que morrem."
  },
  "projects": {
    live: {
      title: "PROJETOS ONLINE",
      rows: [
        {
          id: "sport-adviser", name: "Sport Adviser", url: "https://sportadviser.co.uk/", web: "sportadviser.co.uk", p: "Laravel · MCP · LLM",
          what: "Servidor MCP da Garmin para assistentes de IA",
          kind: "Produto próprio",
          intro: "O Sport Adviser é um servidor MCP que liga os dados da Garmin ao ChatGPT, Claude, Gemini e outros assistentes de IA. Atletas e treinadores perguntam sobre treinos, sono e recuperação e enviam novos treinos para o relógio.",
          points: [
            "Servidor MCP criado de raiz: cerca de 70 ferramentas com controlo de acesso e contrato versionado, e um modo de treinador sujeito a consentimento.",
            "Encaminhamento de modelos com mudança de fornecedor em caso de falha, um modelo por tarefa, orçamentos, chaves próprias do utilizador e um registo de chamadas sem dados sensíveis.",
            "Análises de sessões avaliadas por um segundo modelo e hipóteses de treino verificadas com os dados do próprio atleta.",
            "Treinos gerados no formato da Garmin e enviados para o dispositivo só depois de o atleta confirmar.",
            "Cerca de 16 000 testes automatizados, testes de mutação e uma execução real antes de cada versão.",
          ],
        },
        {
          id: "novella", name: "Novella", url: "https://novella.observer/", web: "novella.observer", p: "Laravel · pgvector · AI",
          what: "Plataforma de acompanhamento da legislação da UE",
          kind: "Produto próprio, desde setembro de 2026",
          intro: "A Novella acompanha as leis dos países da União Europeia e a forma como as diretivas da UE são transpostas para elas. Guarda cada versão de um documento, traduz e mostra o que mudou. Foi feita para especialistas em conformidade, juristas e empresas que trabalham em vários países da UE.",
          points: [
            "IA no tratamento de documentos: tradução, pesquisa semântica e ligações entre documentos verificadas por IA com citações como prova.",
            "Do primeiro commit à produção em 3 meses, com Laravel 13, PostgreSQL com pgvector e Filament.",
            "Os limites da arquitetura são garantidos por testes automatizados, não por acordos.",
            "Testes unitários, baseados em propriedades, de mutação, de integração e de contrato, escolhidos por zona de risco.",
          ],
        },
        {
          id: "specchietto", name: "Specchietto.store", url: "https://specchietto.store/", web: "specchietto.store", p: "Laravel · Stripe · Twilio",
          what: "Loja de retrovisores com assistente de IA no WhatsApp",
          kind: "Feito para a Tutto Per Quattro, Turim, de setembro a novembro de 2026",
          intro: "A Specchietto.store vende retrovisores, vidros e capas para automóveis em toda a Itália. O canal de vendas no WhatsApp usa um assistente de IA que identifica o carro pela matrícula ou por uma foto do documento de registo, encontra o retrovisor, cria a encomenda e envia um link de pagamento.",
          points: [
            "Caixa de entrada WhatsApp unificada (Twilio) para operadores, com ficha de cliente e editor de encomendas; os casos complexos passam para uma pessoa.",
            "Dados de compatibilidade entre peças e veículos extraídos com LLM para cerca de 7 700 peças, com revisão humana das sugestões da IA.",
            "Loja de 10 000 páginas em três línguas, com renderização no servidor, dados schema.org, llms.txt e feed do Google Merchant Center.",
            "Pagamento com Stripe, tarifas de envio, recolha na loja e conformidade com as normas italianas e da UE.",
          ],
        },
      ],
    },
    "head": {
      "n": "N.º",
      "what": "O QUE CONSTRUÍMOS",
      "platform": "PLATAFORMA"
    },
    "rows": [
      {
        "n": "01",
        "what": "Assistentes e copilotos de IA para as equipas",
        "p": "LLM · RAG"
      },
      {
        "n": "02",
        "what": "Agentes de IA que executam processos",
        "p": "agentes · tools"
      },
      {
        "n": "03",
        "what": "Processamento de documentos e e-mail com IA",
        "p": "OCR · LLM"
      },
      {
        "n": "04",
        "what": "IA no CRM: scoring, respostas, chamadas",
        "p": "Bitrix24 · IA"
      },
      {
        "n": "05",
        "what": "Alojamento privado e ajuste de modelos",
        "p": "GPU · VPC"
      },
      {
        "n": "06",
        "what": "Pipelines de ML, avaliação e salvaguardas",
        "p": "MLOps"
      },
      {
        "n": "07",
        "what": "Infraestrutura na nuvem e landing zones",
        "p": "AWS · GCP"
      },
      {
        "n": "08",
        "what": "Migração do centro de dados para a nuvem",
        "p": "AWS · GCP"
      },
      {
        "n": "09",
        "what": "Contentores, CI/CD e infraestrutura como código",
        "p": "K8s · Terraform"
      },
      {
        "n": "10",
        "what": "Plataformas de dados, ETL e integrações",
        "p": "ETL · API"
      },
      {
        "n": "11",
        "what": "Plataformas web, portais e back-office",
        "p": "web · nuvem"
      },
      {
        "n": "12",
        "what": "Implementação de CRM e módulos próprios",
        "p": "Bitrix24"
      },
      {
        "n": "13",
        "what": "Monitorização, suporte e SLA",
        "p": "24/7 · piquete"
      }
    ],
    "note": "a maioria dos projetos começa com um caso de uso de IA e termina com a infraestrutura que o mantém."
  },
  "tech": {
    "groups": [
      {
        "title": "─ INTELIGÊNCIA ART. ─",
        "lines": [
          "[X] Integrações de LLM",
          "[X] RAG e pesquisa vetorial",
          "[X] Agentes autónomos",
          "[X] Voz e fala",
          "[X] Visão por computador",
          "[X] Ajuste e avaliação"
        ]
      },
      {
        "title": "─ OPERAÇÃO DE IA ───",
        "lines": [
          "[X] Alojamento privado de modelos",
          "[X] Controlo de prompts e custos",
          "[X] Salvaguardas e auditoria",
          "[X] Humano no circuito",
          "[X] Pipelines de dados para IA",
          "[X] Planeamento de GPU"
        ]
      },
      {
        "title": "─ NUVEM ────────────",
        "lines": [
          "[X] Amazon Web Services",
          "[X] Google Cloud",
          "[X] Híbrido e on-premise",
          "[X] Otimização de custos"
        ]
      },
      {
        "title": "─ INFRAESTRUTURA ───",
        "lines": [
          "[X] Clusters Kubernetes",
          "[X] Infraestrutura como código",
          "[X] Pipelines CI/CD",
          "[X] Monitorização e alertas"
        ]
      },
      {
        "title": "─ DADOS ────────────",
        "lines": [
          "[X] Bases e armazéns de dados",
          "[X] ETL e migrações",
          "[X] Integração de sistemas",
          "[X] Cópias e recuperação"
        ]
      },
      {
        "title": "─ SISTEMAS DE NEGÓCIO",
        "lines": [
          "[X] CRM Bitrix24",
          "[X] Portais e back-office",
          "[X] Automatização de processos",
          "[X] Relatórios e dashboards"
        ]
      }
    ]
  },
  "repo": {
    "intro": "As partes reutilizáveis do nosso trabalho são publicadas como código aberto. Grupo:",
    "head": {
      "repo": "REPOSITÓRIO",
      "state": "ESTADO"
    },
    "rows": [
      {
        "name": "website-editorial-rules — regras editoriais para textos de sites e plugin do Claude Code",
        "state": "PÚBLICO",
        "url": "https://github.com/yurievyuri/website-editorial-rules"
      },
      {
        "name": "claude-starter — regras de engenharia CLAUDE.md para o Claude Code, com skills e linter",
        "state": "PÚBLICO",
        "url": "https://github.com/yurievyuri/claude-starter"
      },
      {
        "name": "agent-runtime — ciclo de chamada de ferramentas com salvaguardas",
        "state": "BREVE"
      },
      {
        "name": "rag-kit — pipeline de recuperação e avaliação",
        "state": "BREVE"
      },
      {
        "name": "bitrix-connect — cliente de API e webhooks Bitrix24",
        "state": "BREVE"
      },
      {
        "name": "tf-landing-zone — base Terraform para AWS e GCP",
        "state": "BREVE"
      }
    ],
    "note": "os repositórios ficam públicos após aprovação. Se precisar antes, escreva-nos.",
    "link": "gitlab.com/codelot"
  },
  "start": {
    "steps": [
      {
        "n": "1.",
        "v": "Envie um resumo curto: o problema, quem afeta, o prazo."
      },
      {
        "n": "2.",
        "v": "Respondemos no prazo de um dia útil."
      },
      {
        "n": "3.",
        "v": "Sessão de âmbito gratuita — 45 minutos, sem apresentação."
      },
      {
        "n": "4.",
        "v": "Recebe um plano escrito: âmbito, etapas, preço, riscos."
      },
      {
        "n": "5.",
        "v": "Piloto em 2–4 semanas e depois produção com suporte."
      }
    ],
    "includeTitle": "─ ÚTIL ANEXAR ──────────────────────",
    "include": [
      "[X] Como o processo funciona hoje",
      "[X] Sistemas envolvidos (nuvem, CRM, bases de dados)",
      "[X] Que dados pode partilhar e quais não",
      "[ ] Especificação fechada — não é necessária"
    ],
    "ctaBefore": "Escreva para",
    "ctaAfter": "— texto simples é suficiente.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107]
  },
  "contacts": {
    "rows": [
      {
        "k": "ENDEREÇO",
        "v": "Unit 4, Old Street Yard, London EC1V"
      },
      {
        "k": "HORÁRIO",
        "v": "Seg–Sex 09:00–18:00 GMT"
      }
    ],
    "mailLabel": "E-MAIL",
    "webLabel": "SITE",
    "note": "Descreva a tarefa em texto simples. Respondemos no prazo de um dia útil.",
    "mail": [104,101,108,108,111,64,99,111,100,101,108,111,116,46,117,107],
    "web": "https://codelot.uk"
  },
  "help": {
    "intro": "Este programa comporta-se como um utilitário de configuração do DOS. Tudo é acessível pelo teclado e tudo o que parece premível é.",
    "kbTitle": "─ TECLADO ──────────────────────────",
    "kb": [
      {
        "k": "↑ / ↓",
        "v": "mover a seleção"
      },
      {
        "k": "ENTER / ESPAÇO",
        "v": "abrir o item"
      },
      {
        "k": "ESC",
        "v": "voltar ao menu principal"
      },
      {
        "k": "A P T R S C",
        "v": "ir direto às secções"
      },
      {
        "k": "F1",
        "v": "este ecrã de ajuda"
      },
      {
        "k": "Q",
        "v": "sair para a linha de comandos"
      }
    ],
    "mouseTitle": "─ RATO / TOQUE ─────────────────────",
    "mouse": [
      {
        "k": "passar o cursor",
        "v": "destaca um item"
      },
      {
        "k": "clique / toque",
        "v": "abre-o"
      },
      {
        "k": "barra superior",
        "v": "idioma e cores como menu"
      },
      {
        "k": "[■] [↑] [×]",
        "v": "ajuda · voltar ao menu principal"
      },
      {
        "k": "barra de estado",
        "v": "as teclas em baixo são clicáveis"
      }
    ]
  },
  "exit": {
    "saved": "Configuração concluída. Guardada em CODELOT.CFG",
    "prompt": "C:\\CODELOT>",
    "cmd": "CODELOT.EXE",
    "ready": "O comando está pronto — prima ENTER para o executar."
  },
  "status": {
    "help": "F1 Ajuda",
    "move": "↑↓ Mover",
    "select": "ENTER Abrir",
    "back": "ESC Voltar",
    "item": "Item",
    "of": "de",
    "running": "CODELOT.EXE  640K livres",
    "colour": "Cores:",
    "lang": "Idioma:"
  },
  "palettes": {
    "ibm": "IBM",
    "sand": "AREIA",
    "amber": "ÂMBAR"
  },
  "dir": "ltr",
  // Readable page only (scripts/build-pages.mjs). Answers to the questions are assembled from the texts above.
  page: {
    ai: "Inteligência artificial",
    faq: "Perguntas e respostas",
    langs: "Idiomas",
    updated: "Atualizado",
    questions: [
      "O que faz a Codelot?",
      "Que serviços oferece a Codelot?",
      "Que produtos criou a Codelot?",
      "Com que tecnologias de nuvem e infraestrutura trabalha a Codelot?",
      "Que formatos de colaboração oferece a Codelot?",
      "Como começa um projeto com a Codelot?",
      "A primeira reunião é gratuita?",
      "Quanto tempo dura um piloto de IA?",
      "Onde fica o escritório da Codelot e qual é o horário?",
    ],
  },
};
