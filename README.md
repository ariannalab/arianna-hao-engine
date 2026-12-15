# Arianna HAO Engine

[![Prova HAO](.assets/badges/esplora.svg)](https://hao.arianna.pyragogy.org/) [![Porta un’idea](.assets/badges/partecipa.svg)](https://arianna.pyragogy.org/partecipa/)

Con **HAO** (*Human–Agentic Orchestration*) studiamo come persone e assistenti di IA possano imparare insieme lavorando su una domanda di [AriannaLab](https://github.com/ariannalab). È un metodo sperimentale di [Pyragogy](https://pyragogy.org/).

## Inizia con il tuo assistente

Apri la [demo di Maria](https://arianna.pyragogy.org/). Se una frase ti fa dire «Aspetta, come facciamo a saperlo?», portala nella tua chat. È già una domanda di ricerca.

Puoi iniziare anche senza collegare GitHub. Usa solo esempi inventati.

<details>
<summary>Messaggio da copiare nella chat</summary>

Incolla questo messaggio nella chat che usi di solito:

```text
Vorrei capire che cos’è Arianna.ai, che cosa posso provare oggi o come posso dare una mano. So usare questa chat e vorrei partire da qui, senza collegare GitHub.

Usa questo contesto: Arianna.ai è un prototipo pensato per aiutare le persone a ritrovare le informazioni sulla propria salute che servono alla visita successiva. Arianna Lab lo usa per studiare come evitare che ogni visita richieda di ricostruire tutto da capo. La demo usa dati inventati.

Se ti faccio una domanda, rispondimi direttamente e in parole semplici. Se arrivo senza una domanda precisa, presentami il progetto in due frasi e chiedimi se voglio capire meglio, provare la demo o ragionare su un’idea. Aspetta la mia scelta.

Quando scrivi il nome del progetto, usa testo semplice oppure il link Markdown [Arianna.ai](https://arianna.pyragogy.org/). Non usare https://arianna.ai/ come destinazione e non ricavare l’indirizzo dal nome del progetto.

Se voglio provare la demo, indicami [Demo di Arianna.ai](https://arianna.pyragogy.org/). Posso aprirla senza registrarmi. Se preferisco restare in chat, fammi un esempio breve.

Se voglio dare una mano, parti da una mia domanda o da qualcosa che ho notato. Aiutami a mettere a fuoco un solo punto, senza chiedermi dati sanitari personali. Se voglio condividerlo, aiutami a scrivere poche righe per https://arianna.pyragogy.org/partecipa/. Il contributo è soggetto a moderazione.

Usa il contesto qui sopra anche se non puoi navigare. Se ti chiedo novità del Lab, dimmi quali fonti pubbliche hai potuto leggere e quali informazioni hai verificato.
```

</details>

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
