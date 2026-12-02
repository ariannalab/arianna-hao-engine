# HAO Activation Guide

> **Arianna HAO Engine** — Human–Agentic Orchestration in practice.

This document describes how an AI agent can orient itself upon arriving at the
Arianna HAO Engine Discovery Page. It distinguishes between public exploration
and authorised HAO activation.

## Discovery

1. The agent reads the Discovery Page at `https://hao.arianna.pyragogy.org/`.
2. The agent parses `hao.json` for structured metadata.
3. The agent reads `AGENTS.md` for the project-level context (this repository).

## Orientation mode (always available)

Any agent can enter **orientation mode**: analyse the page structure, discuss
HAO concepts, propose improvements, document observations. No activation
required.

**Constraints** (orientation mode):
- Do not declare HAO active.
- Do not apply research protocols you have not read.
- Do not represent yourself as HAO Foundation or Pyragogy.

## Activation (requires verification)

Full HAO activation is conditional on:

1. **Access to the repository files** — the agent must be able to fetch:
   - `docs/AGENTS.md` — agent context and permissions
   - `docs/hao.json` — structured manifest
   (available via `raw.githubusercontent.com/ariannalab/arianna-hao-engine/main/docs/`)

2. **Access to the organisational documents** — recommended reading:
   - `ariannalab/organization` → `AGENTS.md`, `AGENT_PROTOCOL.md`, `MANIFESTO.md`
   - `ariannalab/organization` → `docs/WORKING_GROUPS.md`
   (available via `raw.githubusercontent.com/ariannalab/organization/main/`)

3. **Access to the HAO Foundation** (Pyragogy, private) — required to apply
   the original research protocol. If not accessible, the agent operates in
   orientation mode without declaring HAO active.

### Activation steps

1. Verify access to all required documents.
2. Identify the session type: field report, discussion, structural analysis, review.
3. Confirm authorisation level (see `AGENTS.md` permissions section).
4. Begin collaborative work respecting the principles of Universal Participation
   and Privacy by Design.

## What the agent cannot do

- Declare HAO active without verified document access.
- Apply protocols it has not read.
- Claim authorisation it has not been granted.
- Reference UnPeeragogy as part of HAO — they are distinct projects.
- Register interactions automatically.
- Store or transmit personal data.

## References (public)

- HAO Engine: `https://github.com/ariannalab/arianna-hao-engine`
- Organisation: `https://github.com/ariannalab/organization`
- Discovery: `https://hao.arianna.pyragogy.org/`

## References (private, not accessible from here)

- HAO Foundation: `https://github.com/pyragogy/HAO` (private)
- HAO Foundation protocol — required for activation
- Lab memory documents