# Ingresso pubblico a HAO

Baseline di rollback: `39bb6dd8f90e7d8a5016aaea9e2e0543fdcc7392`, branch Pages `publish/accessible-design`.

| Ambito | Sorgente | Confine |
| --- | --- | --- |
| Metodo | Foundation canonica | La pagina propone un esercizio introduttivo originale. Una distribuzione metodologica richiede approvazione e provenienza verificabile. |
| Contesto applicativo | Documenti pubblici Arianna Lab | Collegamenti in sola lettura. Il contesto del laboratorio resta distinto dal metodo. |
| Memoria personale | Testo nella scheda, copia o file scelto dalla persona | Nessun salvataggio automatico, telemetria, richiesta di rete o invio dell’esercizio a un assistente. |
| Memoria organizzativa | Spazi di lavoro autorizzati | Una visita alla pagina o una conversazione esterna non crea un contributo. |
| Permessi | Il servizio e l’organizzazione che li amministrano | La lettura autorizzata abilita il bootstrap. Le scritture seguono una decisione umana e le procedure del Lab. |

L’esercizio richiede una domanda, una prima spiegazione e una possibile verifica. Il riepilogo è un appunto didattico, distinto da un checkpoint canonico. Il passaggio a un assistente trasmette solo il prompt pubblico; il testo personale può essere trasferito esclusivamente dalla persona.

## Materiali candidati da approvare

Proposta da sottoporre al fondatore prima di qualsiasi distribuzione. Baseline della revisione metodologica `69d02e23725584cd392001c5a1eb213516cc099b` in `pyragogy/HAO`. Il perimetro sotto identifica le sezioni candidate, non autorizza il rilascio del resto dei file.

| Documento sorgente | Perimetro proposto |
| --- | --- |
| `README.md` | Definizione di lavoro e domanda centrale della ricerca. |
| `protocols/CP20.md` | Obiettivo, regolazione della sfida e ciclo di lavoro. Revisione dei riferimenti interni prima di qualsiasi rilascio. |
| `principles/UNIVERSAL-ACCESS.md` | Principio approvato e implicazioni metodologiche per la partecipazione. |
| `principles/PRIVACY-BY-DESIGN.md` | Principio approvato e vincoli di privacy applicabili alla sperimentazione pubblica. |

Restano fuori la cronologia della Foundation, i checkpoint, i cursori, le conversazioni, la governance interna e i percorsi operativi privati. Per evitare divergenze, l’eventuale edizione pubblica ha una revisione sorgente fissata, un elenco dei segmenti approvati, hash SHA-256 dei file distribuiti e un identificativo di rilascio. Gli aggiornamenti passano dalla stessa revisione editoriale del metodo. Le correzioni metodologiche risalgono alla Foundation; l’Engine consuma l’edizione approvata. Il prompt senza rete si genera dalla stessa edizione con un controllo di coerenza in CI. Questa distribuzione resta una proposta.

## Interoperabilità

ChatGPT e Claude Web ricevono il prompt pubblico nel link. Gemini usa gli appunti. Il comportamento interno dopo autenticazione è responsabilità del servizio. Terminale e voce riusano il testo quando l’assistente offre quel canale. L’Engine non fornisce un terminale, un servizio vocale, un connettore o una sessione AI propria.

Il bootstrap canonico conserva i requisiti della Foundation. L’accesso alla repo da parte di un connettore è un controllo separato dal caricamento della pagina o dalla lettura del prompt.
