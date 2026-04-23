---
applyTo: "docs/**"
---

# Documentation Sync Rules

These rules apply when creating or editing files in the `docs/` directory.

## When to Create a Doc

- Every user-facing feature must have a corresponding doc in `docs/`.
- If you're implementing or modifying a feature that changes user-facing behavior, check if a doc exists. If not, create one.

## Doc Standards

- Describe behavior from the **user's perspective**, not internal implementation details.
- API docs must include request/response examples (with realistic sample data).
- Keep docs focused — one doc per feature. Split into separate files if a doc grows too large.
- File names should match their corresponding spec: `spec/user-auth.md` → `docs/user-auth.md`.

## Keeping Docs in Sync

- Docs must stay in sync with both the spec's Behavior section and the actual implementation.
- When updating a doc, **always update the Last Updated date** in `docs/README.md`.
- If a feature is deprecated (spec status = `deprecated`), mark the doc accordingly — don't silently delete it.

## Index Maintenance

- `docs/README.md` contains the table of contents for all documentation.
- Add new docs to the table when created.
- Update the Last Updated column whenever a doc is modified.
- Remove entries only when the corresponding feature is fully removed (not just deprecated).
