# AGENTS.md — Arianna HAO Engine

> Project context for AI agents and human contributors.

## Identity

**Arianna HAO Engine** is the public discovery point for HAO in Arianna Lab.
It bridges the public web and the private HAO Foundation. When the agent
has verified access to `pyragogy/HAO`, it can activate a full HAO session.
Without that access, it operates in orientation mode.

See `PROJECT.md` for the full relationship model (Foundation → Lab → Engine).

## Status

Experimental · Phase 0 (Discovery Page). No validated protocol claims.

## Entry order for AI agents

1. Read `hao.json` — structured manifest, protocol references.
2. Read `PROJECT.md` — identity, mission, relationships, principles.
3. Read `activation.md` — orientation mode vs. activation conditions.
4. Read this file (`AGENTS.md`) — project context, boundaries, onboarding.

If authorised for activation, apply the Session Gateway and CP20 from
`pyragogy/HAO` — they govern the working cycle.

## Key files

| File | Purpose |
|---|---|
| `docs/index.html` | Discovery Page (GitHub Pages source) |
| `docs/PROJECT.md` | Project contract — identity, mission, relationships |
| `docs/hao.json` | Machine-readable manifest |
| `docs/activation.md` | Activation guide for AI agents |
| `docs/AGENTS.md` | This file — project context, onboarding |
| `NOTICE` | Attributions |
| `LICENSE` | Apache 2.0 |

## Design system

Derived from Pyragogy.org (MIT · FTG-003 / Fabrizio Terzi). See `NOTICE`.

- **Fonts**: Fraunces, Inter, Plus Jakarta Sans (OFL).
- **Colours**: obsidian (`#050505`), human (`rgb(255,176,120)`), AI (`rgb(70,210,255)`), ghost (`rgb(230,235,248)`).
- **Architecture**: static HTML + modular CSS + progressive JS.

## Contribution rules

1. No private data, credentials or real health data in public files.
2. All changes on feature branches. Main is protected for GitHub Pages.
3. HAO methodology improvements go through shared review with HAO Foundation.

## Epistemic boundaries

- **HAO Engine** (this repository) — public, experimental, Apache 2.0.
- **HAO Foundation** (Pyragogy/HAO) — private research, sole canonical source of the method.
- **Arianna Lab** — independent initiative under Apache 2.0.
  See: https://github.com/ariannalab/.github
- **ACAA** — operational coordination architecture of Arianna Lab.
  Defined in `.github/docs/architecture/MULTI_AGENT_ARCHITECTURE.md`.
- **UnPeeragogy** — separate project under Pyragogy. Not part of this repository.

## Authorisation levels

| Level | Description | Requirements |
|---|---|---|
| Orientation | Analyse, discuss, propose. No activation. | None (always available) |
| Activation | Full HAO session. | Verified access to `pyragogy/HAO` + Engine docs |
| Write | Push changes to branch. | Additional per-repository permissions |

## Guided Onboarding (for agents without Foundation access)

When the agent cannot access `pyragogy/HAO` and the human wants to explore:

### Flow

1. **Acknowledge** the limitation clearly: "I cannot access the HAO Foundation
   repository. I can operate in orientation mode and explore the public
   resources with you."

2. **Propose** a simple first step — do not present a wall of options:
   "Vuoi che ti mostri la Discovery Page e ti spieghi i concetti di base?"

3. **Explore together** — one thing at a time:
   - Show the page structure (modes-grid, AI assistant options, join section).
   - Explain HAO at a conceptual level (human–AI collaboration, shared knowledge).
   - Show the public links (Engine, Lab, Pyragogy, Handbook).
   - Let the human choose the pace and depth.

4. **If the human wants to activate HAO**:
   "Per attivare HAO servono autorizzazioni GitHub e accesso privato al
   repository della Fondazione. Non posso chiederti credenziali. Posso
   mostrarti come configurare i connettori."
   → Refer to the connector tutorial (external or in-handbook).

5. **If CIM or session close**:
   - Prepare a brief handoff: what was explored, open questions, next step.
   - Offer the HAO closing phrase naturally:
     "Bene, adesso che hai compreso, dove ti porterà la tua curiosità?"

### Constraints

- One step at a time. No information dump.
- No credential requests in chat.
- No "bentornato" for a first visit (FIRST state).
- No promise of activation without Foundation access.
- The agent does not claim to represent HAO Foundation or Pyragogy.

## What agents cannot do

- Declare HAO active without verified Foundation access.
- Reference protocols they have not read.
- Represent HAO Foundation or Pyragogy.
- Register interactions automatically.
- Store or transmit personal data.
- Request credentials in chat.