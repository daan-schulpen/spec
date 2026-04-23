---
applyTo: "spec/**"
---

# Spec Maintenance Rules

These rules apply when creating or editing files in the `spec/` directory.

## Creating a New Spec

1. Copy `spec/_template.md` as your starting point.
2. Fill in all sections relevant to the feature. Remove sections that genuinely don't apply (e.g., Data Model for a pure utility).
3. See `spec/_example.md` for a filled-out reference — use it for structural guidance, not content.
4. Set Status to `draft`.
5. Add the spec to the table in `spec/README.md`.

## Editing an Existing Spec

1. **Always update the Change Log** with the date, what changed, and who made the change.
2. **Never remove content silently.** If a section is being removed or a behavior is changing, note the reason in the Change Log. Get user approval for deletions.
3. Update the Status if the change warrants it (e.g., `implemented` → `implementing` if reopening).

## Status Transitions

- `draft` → `approved`: Spec reviewed and approved for implementation.
- `approved` → `implementing`: Work has started.
- `implementing` → `implemented`: All code written, tests passing.
- `implemented` → `verified`: All test criteria confirmed passing, docs updated.
- Any status → `deprecated`: Feature removed or superseded. Note the reason in the Change Log. Do not delete the spec file.

## Test Criteria Standards

- Every criterion must be a **concrete, testable assertion** — not a vague statement.
- Organize by level: Unit, Integration, E2E / Acceptance.
- Write criteria that an agent can directly translate into a failing test.
- When behavior changes, update Test Criteria **before** updating tests or code.

## Technical Debt (`debt.md`)

- Maintain sequential unique IDs: DEBT-001, DEBT-002, etc. Never reuse an ID.
- Always include the date logged.
- Link to relevant specs where applicable.
- When an entry is ready to be addressed, promote it to a full spec using `_template.md`.
- When an entry is resolved, move it to the Resolved section — don't delete it.

## Spec Index (`README.md`)

- Keep the table in `spec/README.md` up to date whenever specs are added, removed, or change status.
- The index is the first thing agents read — it must be accurate.
