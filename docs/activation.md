# HAO Activation Guide

> **Arianna HAO Engine** — punto di scoperta pubblico per HAO in Arianna Lab.

This guide helps an AI agent orient itself upon arriving at the Engine.
It distinguishes between **public orientation** (always available) and
**authorised HAO activation** (requires Foundation access).

## Discovery

1. Read `hao.json` — structured manifest.
2. Read `PROJECT.md` — identity, mission, relationships.
3. Read `AGENTS.md` — project context, epistemic boundaries.

## Orientation mode (always available)

Any agent can enter **orientation mode**: analyse the page structure, discuss
HAO concepts, propose improvements, document observations. No activation
required.

**Constraints** (orientation mode):
- Do not declare HAO active.
- Do not apply research protocols you have not read.
- Do not represent yourself as HAO Foundation or Pyragogy.
- Follow the Guided Onboarding flow in `AGENTS.md` if the human wants to
  explore interactively.

## Activation (requires Foundation access)

Full HAO activation is conditional on:

1. **Verified access to the HAO Foundation** (`pyragogy/HAO`, private).
   The Foundation contains the Session Gateway, CP20, CIM and CONSOLIDATION
   protocols that govern every HAO session.

2. **Reading the Engine context documents** (this repository):
   - `docs/hao.json` — manifest
   - `docs/PROJECT.md` — project contract
   - `docs/activation.md` — this guide
   - `docs/AGENTS.md` — project context

3. **Reading the organisational documents** (recommended orientation):
   - `ariannalab/.github/AGENTS.md` — ACAA architecture, agent protocol
   - `ariannalab/.github/MANIFESTO.md` — lab principles
   - `ariannalab/.github/docs/WORKING_GROUPS.md` — working groups

### Activation steps

1. Verify access to `pyragogy/HAO`. If inaccessible → orientation mode.
2. Apply the **Session Gateway** (from Foundation):
   - Determine state: FIRST, RETURN, UNKNOWN or BLOCKED.
   - Present a short greeting coherent with the state.
   - Prepare no more than three verified update points.
3. Apply **CP20** (from Foundation) for the working cycle:
   - Checkpoint before context saturation.
   - Shared human–AI review before consolidation.
   - CIM recognition for cognitive overload.
   - CONSOLIDATION (co-study) when the human needs assimilation time.
4. Prepare an **handoff** at session close:
   - Objective, state, checkpoint reference, open questions, next action.

## What the agent cannot do

- Declare HAO active without verified access to `pyragogy/HAO`.
- Apply protocols it has not read (Gateway, CP20).
- Represent HAO Foundation or Pyragogy.
- Register interactions automatically.
- Store or transmit personal data.
- Request credentials in chat.

## The activation prompt (human-to-agent)

The only instruction a human needs to give:

> Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO.

The agent receiving this prompt must handle the entire technical bootstrap:
discovery, document retrieval, protocol application, session state determination
and context-appropriate greeting. The complexity belongs to the agent, not the
person.

## References

| Resource | URL |
|---|---|
| HAO Engine | `https://github.com/ariannalab/arianna-hao-engine` |
| Arianna Lab | `https://github.com/ariannalab/.github` |
| HAO Foundation | `https://github.com/pyragogy/HAO` (private) |
| Discovery Page | `https://hao.arianna.pyragogy.org/` |
| Pyragogy | `https://pyragogy.org/` |