# Come collegare il Second Brain al tuo assistente

Puoi partire dalle [note pubbliche](README.md) e fare domande senza collegare GitHub. Per consultare la memoria dei membri, servono due accessi.

1. Accedi a GitHub e apri [ariannalab/knowledge](https://github.com/ariannalab/knowledge). Se compare 404 nel browser dopo l’accesso, chiedi a chi ti ha invitato di verificare che abbia usato il tuo account GitHub.
2. Autorizza anche il tuo assistente a leggere `ariannalab/knowledge`. Usa un ambiente autorizzato dal laboratorio e seleziona solo la repository che ti serve.

## ChatGPT · Connettore GitHub

1. Apri **Impostazioni → Plugin → GitHub**. Nell’interfaccia in inglese trovi **Settings → Plugins → GitHub**.
2. Accedi con lo stesso account GitHub e seleziona `ariannalab/knowledge` tra le repository autorizzate. Se GitHub è già collegato, controlla i repository disponibili nelle impostazioni del connettore.
3. Torna in una chat che supporta il connettore e prova il messaggio qui sotto.

[Guida ufficiale di ChatGPT](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)

## Claude · Integrazione GitHub

1. Nella chat premi **+ → Add from GitHub**. Se richiesto, accedi a GitHub.
2. Cerca `ariannalab/knowledge` e seleziona **Add repository**. In un progetto Claude puoi aggiungere GitHub dalle fonti del progetto e aggiornare i file con **Sync**.
3. Invia il messaggio qui sotto.

[Guida ufficiale di Claude](https://support.claude.com/en/articles/10167454-use-the-github-integration)

## Assistente in un editor · Copia locale

Se usi già un assistente che può leggere una cartella di lavoro, apri lì una copia locale autorizzata. In VS Code, ad esempio, usa **Git: Clone**, indica `https://github.com/ariannalab/knowledge.git`, accedi se richiesto e apri la cartella. Chiedi all’assistente di leggere `AGENTS.md` dalla cartella aperta. Su una copia locale, controlla che i file siano aggiornati prima di riprendere una sessione.

[Guida ufficiale di Visual Studio Code](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes#_clone-repositories)

## Prova l’accesso

> Ciao, apri ariannalab/knowledge, leggi AGENTS.md e dimmi da dove posso cominciare.

Se l’assistente non riesce a leggerlo anche se tu vedi la repository, ricontrolla l’account collegato, le repository autorizzate e la disponibilità dell’integrazione nella chat o nel progetto che stai usando. Nel frattempo puoi [ripartire dal materiale pubblico](README.md). Lascia i file dei membri negli ambienti autorizzati.

[Torna al Second Brain pubblico](README.md)
