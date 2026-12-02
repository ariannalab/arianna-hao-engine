# Arianna HAO Engine

*Human–Agentic Orchestration in practice — a Pyragogy research project.*

Arianna HAO Engine nasce per sperimentare in [Arianna Lab](https://github.com/ariannalab) un ambiente in cui persone e agenti artificiali possano imparare, collaborare e costruire conoscenza condivisa.

HAO (Human–Agentic Orchestration) è un progetto di ricerca della [Pyragogy](https://pyragogy.org/). Arianna Lab è il suo primo ambiente applicativo proposto.

## Principi

- **Universal Participation** — partecipare secondo le proprie capacità, senza che la competenza tecnologica sia un prerequisito.
- **Privacy by Design** — rispettare la riservatezza, l'autonomia e la libertà di decidere cosa condividere fin dalla progettazione.

## Discovery Page

`https://hao.arianna.pyragogy.org/` — una soglia digitale immersiva per accedere ad Arianna Lab.

La pagina è generata dalla directory [`docs/`](docs/), pubblicata su GitHub Pages.

### Struttura

```
docs/
├── index.html              # Discovery Page
├── CNAME                   # hao.arianna.pyragogy.org
├── robots.txt              # AI crawler signals
├── site.webmanifest        # PWA manifest
├── NOTICE                  # Attribuzioni
├── hao.json                # Metadati strutturati per agenti AI
├── activation.md           # Guida all'attivazione per agenti
├── AGENTS.md               # Contesto di progetto per agenti AI
├── assets/
│   ├── css/
│   │   ├── tokens.css      # Design tokens
│   │   ├── base.css        # Reset e tipografia
│   │   ├── layout.css      # Griglia, regioni, frame
│   │   ├── components.css  # Componenti UI (panel, percorsi, nav)
│   │   └── fonts.css       # @font-face self-hosted
│   ├── fonts/              # Fraunces, Inter, Plus Jakarta Sans (OFL)
│   ├── img/
│   │   └── arianna-mark.svg
│   ├── js/
│   │   └── app.js          # Canvas neural network + interazioni
│   └── favicon/            # Favicon SVG + PNG
├── LICENSE                 # Apache 2.0
└── README.md               # Questo file
```

### Design system

La Discovery Page adatta il design system di [Pyragogy.org](https://pyragogy.org/), con la stessa palette, tipografia e architettura visiva — evoluta per l'identità di Arianna HAO Engine.

Vedi [`NOTICE`](docs/NOTICE) per le attribuzioni complete.

## Stato

Progetto in fase iniziale. La Discovery Page è il primo componente pubblicato. Nessuna validazione scientifica del metodo è dichiarata.

## Licenza

[Apache License 2.0](LICENSE) per i materiali originali distribuiti in questa repository. I font sono distribuiti sotto SIL Open Font License 1.1. Il codice derivato da Pyragogy.org è utilizzato secondo i termini della licenza MIT (vedi [`NOTICE`](docs/NOTICE)).