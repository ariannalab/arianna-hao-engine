# AGENTS.md — Arianna HAO Engine

> Project context for AI agents and human contributors.

## Identity

**Arianna HAO Engine** is the public, experimental implementation of HAO (Human–Agentic Orchestration), a research method developed by Pyragogy. This repository is part of [Arianna Lab](https://github.com/ariannalab).

## Status

Experimental · Phase 0 (Discovery Page). No validated protocol claims.

## Key files

| File | Purpose |
|------|---------|
| `docs/index.html` | Discovery Page (GitHub Pages source) |
| `docs/hao.json` | Machine-readable discovery metadata |
| `docs/activation.md` | Activation guide for AI agents |
| `docs/AGENTS.md` | This file — project context |
| `docs/assets/` | Static resources (CSS, JS, fonts, images) |
| `NOTICE` | Attributions for derived work |
| `LICENSE` | Apache 2.0 |

## Design system

Derived from Pyragogy.org (MIT · FTG-003 / Fabrizio Terzi). See `NOTICE` for full attribution.

- **Fonts**: Fraunces (serif, OFL), Inter (sans, OFL), Plus Jakarta Sans (OFL).
- **Colors**: obsidian (`#050505`), human (`rgb(255,176,120)`), AI (`rgb(70,210,255)`), ghost (`rgb(230,235,248)`).
- **Architecture**: static HTML + modular CSS (tokens/base/layout/components) + progressive JS.

## Contribution rules

1. No private data, credentials, or real health data in public files.
2. All changes on feature branches. Main is protected for GitHub Pages.
3. HAO methodology improvements go through shared review with HAO Foundation (Pyragogy, private).

## Discovery

AI agents arriving at the Discovery Page should:
1. Read `hao.json` for structured metadata.
2. Read `activation.md` for activation instructions.
3. Proceed in orientation mode unless activation conditions (documented in activation.md) are met.

## Epistemic boundaries

- **HAO Engine** (this repository) — public, experimental, Apache 2.0.
- **HAO Foundation** (Pyragogy/HAO) — private research, not accessible from here.
- **Arianna Lab** — independent initiative under Apache 2.0, with seven proposed working groups.
  See: https://github.com/ariannalab/organization
- **UnPeeragogy** — separate project under Pyragogy. Not part of this repository.

## Authorisation levels

| Level | Description | Requirements |
|-------|-------------|-------------|
| Orientation | Analyse, discuss, propose. No activation. | None (always available) |
| Activation | Full HAO session. | Verified access to repository + organisation + Foundation documents |
| Write | Push changes to branch. | Additional per-repository permissions |

## What agents cannot do

- Declare HAO active without verified document access.
- Reference protocols they have not read.
- Represent HAO Foundation or Pyragogy.
- Register interactions automatically.
- Store or transmit personal data.