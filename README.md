# Arianna HAO Engine

**Hai una domanda su Arianna.ai o un’idea per migliorarla? Puoi lavorarci con il tuo assistente AI, anche se non hai mai usato GitHub.**

Questa è la porta d’ingresso pubblica di **Arianna Lab**, un laboratorio che studia come aiutare le persone a non perdere il filo della propria storia di salute tra una visita e l’altra. **HAO** (*Human–Agentic Orchestration*) è il metodo sperimentale di [Pyragogy](https://pyragogy.org/) per imparare insieme mentre si lavora su un progetto reale.

[Apri la pagina di ingresso](https://hao.arianna.pyragogy.org/) · [Prova la demo di Arianna.ai](https://arianna.pyragogy.org/) · [Come contribuire al Lab](https://github.com/ariannalab/.github/blob/main/CONTRIBUTING.md)

## Inizia con il tuo assistente

Incolla questo messaggio nella chat che usi di solito:

```text
Vorrei capire che cos’è Arianna.ai, che cosa posso provare oggi o come posso dare una mano. So usare questa chat e vorrei partire da qui, senza collegare GitHub.

Usa questo contesto: Arianna.ai è un prototipo pensato per aiutare le persone a ritrovare le informazioni sulla propria salute che servono alla visita successiva. Arianna Lab lo usa per studiare come evitare che ogni visita richieda di ricostruire tutto da capo. La demo usa dati inventati.

Se ti faccio una domanda, rispondimi direttamente e in parole semplici. Se arrivo senza una domanda precisa, presentami il progetto in due frasi e chiedimi se voglio capire meglio, provare la demo o ragionare su un’idea. Aspetta la mia scelta.

Quando scrivi il nome del progetto, usa testo semplice oppure il link Markdown [Arianna.ai](https://arianna.pyragogy.org/). Non usare https://arianna.ai/ come destinazione e non ricavare l’indirizzo dal nome del progetto.

Se voglio provare la demo, indicami [Demo di Arianna.ai](https://arianna.pyragogy.org/). Posso aprirla senza registrarmi. Se preferisco restare in chat, fammi un esempio breve.

Se voglio dare una mano, parti da una mia domanda o da qualcosa che ho notato. Aiutami a mettere a fuoco un solo punto, senza chiedermi dati sanitari personali. Se voglio condividerlo, aiutami a scrivere poche righe per https://arianna.pyragogy.org/partecipa/. Posso inviarle senza login e il contributo è soggetto a moderazione.

Usa il contesto qui sopra anche se non puoi navigare. Se ti chiedo novità del Lab, dimmi quali fonti pubbliche hai potuto leggere e quali informazioni hai verificato.
```

Puoi anche partire direttamente da una tua domanda:

- **«Che c’è di nuovo?»** Chiedi all’assistente di indicarti le fonti e spiegarti perché le novità contano.
- **«Mi spieghi questo punto?»** Parti da un esempio. Se una spiegazione non ti convince, chiedi di tornare alla fonte.
- **«Vorrei provare una strada diversa.»** Sviluppa la tua idea, anche fuori dalle linee già aperte. Se vuoi, torna al gruppo con una proposta, un dubbio o una prova che non ha funzionato.

Puoi iniziare anche senza connettore e senza aprire altri siti. Se l’assistente non le può aprire, incollagli un estratto pubblico. Per esempio, puoi chiedergli di aiutarti a capire **come accorgersi se un cambio di appuntamento è arrivato al professionista ma non alla persona interessata**. Tu porti un punto di vista, l’assistente propone una lettura, e insieme controllate che cosa regge. Non serve arrivare subito alla stessa conclusione.

## Esplorare il Lab o avviare HAO?

**Per esplorare e iniziare a contribuire**, bastano le fonti pubbliche e la conversazione. L’assistente può aiutarti a preparare una bozza; decidi tu se condividerla. Non inserire referti, credenziali o dati sanitari reali.

**Per avviare HAO completo**, l’assistente deve avere accesso autorizzato alla Foundation privata e completare la procedura di avvio. Collegare GitHub, da solo, non basta. Se l’accesso manca, puoi continuare dal percorso pubblico.

> Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO.

## Per chi lavora al progetto

- **Engine (questa repository):** pagina pubblica e istruzioni di ingresso. Nel ramo [`sviluppo`](https://github.com/ariannalab/arianna-hao-engine/tree/sviluppo), il sito statico è in [`docs/`](https://github.com/ariannalab/arianna-hao-engine/tree/sviluppo/docs). Per integrare un assistente, parti dalla [guida di avvio](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/activation.md), dalle [istruzioni per gli agenti](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/AGENTS.md) e dalla [scheda pubblica `llms.txt`](https://github.com/ariannalab/arianna-hao-engine/blob/sviluppo/docs/llms.txt), consultate alla stessa revisione.
- **HAO Foundation (accesso riservato):** [avvio canonico](https://github.com/pyragogy/HAO/blob/main/AGENTS.md), [protocollo applicativo v0.2 per Arianna Lab](https://github.com/pyragogy/HAO/blob/main/docs/ARIANNA-HAO-v0.2.md) e [skill pilota in sola lettura](https://github.com/pyragogy/HAO/blob/main/skills/hao-arianna/SKILL.md). Il metodo non è duplicato nell’Engine.
- **Arianna Lab:** [regole e modi per partecipare](https://github.com/ariannalab/.github/blob/main/CONTRIBUTING.md) e [attività di ricerca](https://github.com/ariannalab/arianna-research). Una proposta condivisa non è una decisione: il gruppo la rivede prima di integrarla.

Questa repository non contiene il codice della demo Arianna.ai. L’Engine è sperimentale; Arianna.ai è un prototipo con dati inventati, non un servizio sanitario. I materiali originali della repository sono distribuiti con licenza [Apache 2.0](LICENSE).

### Come condividiamo il lavoro

Il materiale pubblico permette di esplorare il metodo. Il codice di Arianna e gli appunti interni restano riservati. Prima di pubblicare una sintesi concordiamo testo e attribuzione con gli autori.

[Regole di collaborazione](https://github.com/ariannalab/.github/blob/main/CONTRIBUTING.md)
