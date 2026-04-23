# Spec-Driven Development Framework

A file-based framework that keeps AI coding agents consistent across sessions. Uses modular spec files as the source of truth, VS Code Copilot instructions for automatic context injection, and hooks for enforcement.

## Prerequisites

- **[Node.js](https://nodejs.org/)** (required for enforcement hooks)
- **VS Code** with **GitHub Copilot** (Chat / Agent mode)

## Quick Start

### 1. Copy the framework

Copy this entire directory structure into your project's root.

### 2. Plan your project (optional but recommended)

Use the `/plan-project` prompt in Copilot Chat to explore your ideas:

```
/plan-project
```

This starts an exploratory dialogue where the agent helps you make architectural decisions, choose a tech stack, and identify features. Decisions are captured into `spec/architecture.md` and draft feature specs as you go.

### 3. Initialize your project

Use the `/init-project` prompt to configure the framework for your stack:

```
/init-project
```

This fills in all customizable files (`.spec-config.json`, code standards, test globs, etc.) based on your tech stack. If you ran `/plan-project` first, it pre-fills answers from your planning session.

### 4. Build your first feature

Use the `/new-feature` prompt to implement a feature with the full spec-driven TDD workflow:

```
/new-feature
```

This guides the agent through: write spec → get approval → write failing tests → implement → refactor → update docs → track debt.

## How It Works

### Layers

The framework uses Copilot's layered instruction system:

| Layer | Files | When Active |
|-------|-------|-------------|
| **Always-loaded rules** | `.github/copilot-instructions.md` | Every agent session |
| **Scoped instructions** | `.github/instructions/*.instructions.md` | When editing files matching `applyTo` globs |
| **Workflow prompts** | `.github/prompts/*.prompt.md` | When invoked via `/promptName` |
| **Enforcement hooks** | `.github/hooks/` | Automatically on file edits (PostToolUse) and session end (Stop) |

### Spec Files

Each feature gets its own spec in `spec/`. Specs follow a standard format (see `spec/_template.md`) with sections for Interface, Behavior, Security Considerations, and Test Criteria at multiple abstraction levels.

The spec index (`spec/README.md`) is the entry point — agents read it first to understand what exists.

### Workflow Prompts

| Prompt | Purpose |
|--------|---------|
| `/plan-project` | Exploratory dialogue — ideas → architecture → draft specs |
| `/init-project` | Configure framework for your stack (fills in customizable files) |
| `/new-feature` | Spec → RED → GREEN → REFACTOR → docs → verify |
| `/iterate` | Modify feature or fix bug with TDD (also covers bug fixes) |
| `/review` | Check for drift between specs, code, tests, docs, and debt |

### Enforcement Hooks

- **PostToolUse** (`post-edit.js`): After every file edit, scans for accidentally committed secrets and runs lint/format if configured.
- **Stop** (`stop-check.js`): Before the agent finishes, runs the test suite and blocks if tests fail.

Both hooks are cross-platform Node.js scripts configured via `.spec-config.json`.

## File Structure

```
.github/
  copilot-instructions.md              # Always-loaded meta-rules
  instructions/
    code-standards.instructions.md     # CUSTOMIZE — coding conventions
    test-sync.instructions.md          # CUSTOMIZE — test rules + TDD enforcement
    spec-sync.instructions.md          # Spec editing rules
    doc-sync.instructions.md           # Documentation rules
    security.instructions.md           # Secure coding rules
  prompts/
    plan-project.prompt.md             # Exploratory planning dialogue
    init-project.prompt.md             # Project initialization
    new-feature.prompt.md              # New feature (TDD workflow)
    iterate.prompt.md                  # Modify / fix (TDD workflow)
    review.prompt.md                   # Consistency review
  hooks/
    hooks.json                         # Hook definitions
    scripts/
      post-edit.js                     # Lint/format + secret scan
      stop-check.js                    # Test gate
.spec-config.json                      # CUSTOMIZE — toolchain commands
spec/
  README.md                            # CUSTOMIZE — spec index
  _template.md                         # Spec template
  _example.md                          # Example spec (reference only)
  architecture.md                      # CUSTOMIZE — cross-cutting concerns
  debt.md                              # Technical debt tracker
docs/
  README.md                            # CUSTOMIZE — documentation index
```

Files marked **CUSTOMIZE** have `<!-- PROJECT-SETUP -->` markers that guide you (or the `/init-project` agent) through what to fill in.

## Customizable vs. Generic Files

| Customizable (per-project) | Generic (use as-is) |
|---|---|
| `.spec-config.json` | `.github/copilot-instructions.md` |
| `code-standards.instructions.md` | `spec-sync.instructions.md` |
| `test-sync.instructions.md` (glob only) | `doc-sync.instructions.md` |
| `security.instructions.md` (glob only) | All prompt files |
| `spec/README.md` | `spec/_template.md`, `spec/_example.md` |
| `spec/architecture.md` | `spec/debt.md` |
| `docs/README.md` | All hook scripts |

## Security

Security is built into every layer:

- **Specs**: Each feature spec has a Security Considerations section.
- **Instructions**: The `security.instructions.md` file applies to all source and config files.
- **Hooks**: The PostToolUse hook scans every edited file for accidental secret patterns.
- **Workflow**: Prompts include security-relevant test steps and security review in `/review`.
- **Always-on rules**: `copilot-instructions.md` requires checking Security Considerations before implementing.

## Technical Debt

Debt is tracked centrally in `spec/debt.md` with unique IDs (DEBT-NNN):

- **Known Issues**: Bugs or limitations in current code.
- **Deferred Work**: Planned improvements not yet specced.
- **Potential Future Issues**: Risks from current design decisions.

Debt IDs can be referenced in code comments (`// See DEBT-001`) and in specs. When a debt entry is ready to be addressed, promote it to a full spec.

## Adoption Checklist

- [ ] Copy framework into your project
- [ ] Run `/plan-project` (if starting from scratch)
- [ ] Run `/init-project` to configure for your stack
- [ ] Verify `.spec-config.json` has correct commands
- [ ] Write your first feature spec using `/new-feature`
- [ ] Confirm hooks work: make a small edit and check for PostToolUse output; finish a session and check for Stop output
