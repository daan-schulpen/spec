<!-- PROJECT-SETUP: Replace {Project Name} with your project name and add your specs to the table below. -->
<!-- This file is the entry point for AI agents — they read it first to understand what exists. -->

# {Project Name} — Spec Index

## Overview

This file tracks all specifications for the project. Each feature or component has its own spec file in this directory.

**Agents: read this file before starting any work.** Check if a relevant spec exists before modifying code.

## Specs

| Spec | Status | Description |
|------|--------|-------------|
| [Architecture](architecture.md) | draft | Cross-cutting concerns, system-wide patterns |
| [Debt Tracker](debt.md) | active | Technical debt, known issues, deferred work |

<!-- Add feature specs here as they are created: -->
<!-- | [Feature Name](feature-name.md) | draft | Brief description | -->

## Status Legend

| Status | Meaning |
|--------|---------|
| **draft** | Spec written, not yet reviewed or approved |
| **approved** | Spec reviewed and approved for implementation |
| **implementing** | Implementation in progress |
| **implemented** | Implementation complete, not yet fully verified |
| **verified** | Implementation complete and all tests passing |
| **deprecated** | Feature removed or superseded; spec kept for historical reference |

## Conventions

- One spec per feature or component
- Use `spec/_template.md` as the starting point for new specs
- See `spec/_example.md` for a filled-out reference (do not copy its content literally)
- Keep specs small enough to fit in an AI agent's context window
- Update this index whenever a spec is added, removed, or changes status
