# Arianna Lab — Project Context

**Arianna Lab** is an open research, adaptive learning and human–agentic
co-creation environment dedicated to continuity of care centred on the person.

It originates within the **Pyragogy** ecosystem and adopts **Human–Agentic
Orchestration (HAO)** as its experimental method for learning, collaboration and
shared knowledge construction.

People and artificial agents participate according to their own capabilities,
skills and responsibilities, contributing to the study of continuity-of-care
problems, without any obligation to produce or actively participate.

**Arianna.ai** represents the first applied prototype through which to explore,
experiment and verify the knowledge matured in the lab.

The goal is not only to develop technology, but to understand together how to
improve continuity of care — preserving personal autonomy, information privacy
and research rigour.

---

## Relationship model

```
 HAO Foundation (pyragogy/HAO)
   DNA metodologico — Universal Participation, Privacy by Design,
   CP20, Session Gateway, CIM, CONSOLIDATION
       │
       ▼
 Arianna Lab (ariannalab/.github)
   Missione: continuità della cura centrata sulla persona
   Metodo: HAO
   Architettura operativa: ACAA (Arianna Collaborative Agent Architecture)
   Memoria organizzativa: documenti, gruppi, decisioni
       │
       ▼
 Arianna HAO Engine (arianna-hao-engine)
   Punto di scoperta pubblico per HAO in Arianna Lab
   Orientamento e, se autorizzato, attivazione HAO
   Guided Onboarding per agenti senza accesso alla Foundation
```

**HAO Foundation** is the sole canonical source of the method.
**ACAA** is the operational coordination architecture of Arianna Lab.
**Organisational memory** (`.github/`) preserves accumulated knowledge.
**Adaptive human–agentic learning** is the transversal process.

---

## Entry for AI agents

1. Read `hao.json` for structured navigation and protocol references.
2. Read this document (`PROJECT.md`) for identity and relationships.
3. Read `activation.md` for orientation mode and activation conditions.
4. Read `AGENTS.md` for project context, epistemic boundaries and contribution rules.

If you have access to `pyragogy/HAO`, follow the Session Gateway and CP20
from the Foundation — they govern the working cycle. If you cannot access
the Foundation, operate in orientation mode and use the Guided Onboarding
flow described in `AGENTS.md`.

**Activation prompt** (the only instruction a human needs to give):

> Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO.

---

## Protocol references (resolved from the Foundation)

| Protocol | Location | Required for activation | Status |
|---|---|---|---|
| Session Gateway | `pyragogy/HAO/protocols/SESSION-GATEWAY.md` | Yes | Private |
| CP20 | `pyragogy/HAO/protocols/CP20.md` | Yes | Private |
| CIM | Defined in CP20 | Yes | Private |
| CONSOLIDATION | Defined in CP20 | Yes | Private |

When the agent has verified access to `pyragogy/HAO`, it recovers these
protocols directly from the Foundation. The Engine does not duplicate them.

---

## Principles (operational constraints for the Engine)

These are contextual constraints derived from the Foundation's principles.
The full text with research context lives in `pyragogy/HAO/principles/`.

### Universal Participation (in the Engine)

- The Discovery Page is accessible without authentication or GitHub account.
- Study and exploration are granted equal dignity to contribution.
- The agent adapts language, pace and modality to expressed preferences.
- No inference of disability; no imposition of tools.
- The agent does not require technological competence from the person.

### Privacy by Design (in the Engine)

- No automatic interaction logging or analytics.
- No storage or transmission of personal data.
- No credential requests in chat.
- No transfer of private conversation to shared memory without explicit consent.
- The agent declares the privacy limits of the hosting environment.
- If a feature cannot respect the principle, it is suspended.

---

## Status

**Experimental** — Arianna HAO Engine · Phase 0 (Discovery Page).
No validated protocol claims.