# Arianna HAO Engine

[![Prova HAO](.assets/badges/esplora.svg)](https://hao.arianna.pyragogy.org/) [![Porta un’idea](.assets/badges/partecipa.svg)](https://arianna.pyragogy.org/partecipa/)

Con **HAO** (*Human–Agentic Orchestration*) studiamo come persone e assistenti di IA possano imparare insieme lavorando su una domanda di [AriannaLab](https://github.com/ariannalab). È un metodo sperimentale di [Pyragogy](https://pyragogy.org/).

[Esplora il Second Brain pubblico](Second-Brain/README.md) · [Come collegare il tuo assistente](Second-Brain/HOW-TO.md)

## Inizia con il tuo assistente

Copia questo messaggio nella chat che usi di solito. Bastano poche righe per fare la prima prova.

```text
Ciao! È la prima volta che esploro AriannaLab. Dammi il benvenuto e guidami con questo caso inventato. Maria sta preparando una visita. Nella scheda c’è scritto che il medico ha richiesto tre esami del sangue. Maria non trova i risultati. Un riepilogo dice «Maria ha fatto tre esami». Chiedimi che cosa cambierei in quella frase e aspetta la mia risposta. Poi aiutami a ragionare sulla differenza.

Inizia direttamente in chat usando il caso qui sopra, anche senza accesso a GitHub o al web. Se ti faccio una domanda diversa, parti da quella. Se voglio vedere il prototipo di ricerca, indicami https://arianna.pyragogy.org/. Se voglio condividere una riflessione, aiutami a scrivere poche righe per https://arianna.pyragogy.org/partecipa/. Usiamo solo esempi inventati.
```

Dopo la prova puoi partire da una tua domanda. Se hai ricevuto un invito alla memoria riservata di AriannaLab, apri prima la repository con il tuo account GitHub e autorizza la lettura nel tuo assistente. [Come collegare GitHub a ChatGPT](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)

<details>
<summary>Avvio completo di HAO per chi ha accesso alla Foundation</summary>

**Per avviare HAO completo**, l’assistente deve avere accesso autorizzato alla Foundation privata e completare la procedura di avvio. Collegare GitHub, da solo, non basta. Se l’accesso manca, puoi continuare dal percorso pubblico.

> Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO.

</details>

<details>
<summary>Documentazione tecnica e licenza</summary>

- **Engine (questa repository):** pagina pubblica e istruzioni di ingresso. Nel ramo [`sviluppo`](https://github.com/ariannalab/arianna-hao-engine/tree/sviluppo), il sito statico è in [`docs/`](https://github.com/ariannalab/arianna-hao-engine/tree/sviluppo/docs). Per integrare un assistente, parti dalla [guida di avvio](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/activation.md), dalle [istruzioni per gli agenti](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/AGENTS.md) e dalla [scheda pubblica `llms.txt`](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/llms.txt), consultate alla stessa revisione.
- **HAO Foundation (accesso riservato):** [avvio canonico](https://github.com/pyragogy/HAO/blob/main/AGENTS.md), [protocollo applicativo v0.2 per Arianna Lab](https://github.com/pyragogy/HAO/blob/main/docs/ARIANNA-HAO-v0.2.md) e [skill pilota in sola lettura](https://github.com/pyragogy/HAO/blob/main/skills/hao-arianna/SKILL.md). Il metodo non è duplicato nell’Engine.

Il codice della demo è privato. I materiali originali di questa repository sono distribuiti con licenza [Apache 2.0](LICENSE).

</details>

Prima di pubblicare una sintesi concordiamo testo e attribuzione con gli autori. [Come collaboriamo](https://github.com/ariannalab/.github/blob/main/CONTRIBUTING.md)
