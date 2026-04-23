---
description: "Modify an existing feature or fix a bug using the spec-driven TDD workflow"
agent: agent
---

# Iterate on Feature

Modify an existing feature or fix a bug following the spec-driven, test-first workflow.

This prompt covers both **feature changes** and **bug fixes**. For bug fixes: start from the bug report, identify the relevant spec, write a failing test that reproduces the issue, then fix.

## Workflow

### 1. Understand the Change

- Ask the user what needs to change, or what bug needs fixing.
- Read the existing spec for the affected feature.
- For bug fixes: identify which spec the bug relates to and which Behavior rule is violated.

### 2. Update the Spec

- Update the spec **first** to reflect the desired new behavior.
- Update Test Criteria for any changed behavior.
- Update Security Considerations if the change affects security.
- Add a Change Log entry describing what's changing and why.
- Set Status to `implementing` if it was `implemented` or `verified`.

### 3. RED — Write Failing Tests

- For feature changes: update or write new tests matching the updated Test Criteria. Confirm they **fail** against the current code.
- For bug fixes: write a test that **reproduces the bug** (demonstrates the incorrect behavior). Confirm it fails.
- Do not update implementation code yet.

### 4. GREEN — Minimum Implementation

- Make the **minimum change** to the code to pass the new/updated tests.
- For bug fixes: fix only the bug — don't refactor or add features.
- Run the full test suite — ensure **all** tests pass (existing + new).

### 5. REFACTOR

- Clean up the implementation while keeping all tests green.
- If the change touched multiple files, check for inconsistencies.

### 6. DOCS

- If the change affects user-facing behavior, update the corresponding doc in `docs/`.
- Update the `docs/README.md` index with the current date.

### 7. DEBT

- **Resolve**: Check `spec/debt.md` for entries that are addressed by this change. Move resolved entries to the Resolved section.
- **Log new**: If this change introduced new shortcuts or known limitations, log them in `spec/debt.md`.

### 8. Finalize

- Update the spec's Status (back to `implemented` if it was `implementing`).
- Add a Change Log entry with today's date.
- Run the **full test suite** one final time to confirm everything passes.
