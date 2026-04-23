# Technical Debt Tracker

This file tracks known issues, deferred work, and potential future risks. Each entry has a unique ID for reference from specs and code comments.

When an entry is ready to be addressed, promote it to a full spec in `spec/` and update the spec index.

---

## Known Issues

<!-- Bugs or limitations in the current implementation. -->

| ID | Severity | Affected Spec | Description | Date Logged |
|----|----------|---------------|-------------|-------------|
<!-- | DEBT-001 | high | [feature](feature.md) | Description of the issue | 2026-04-23 | -->

## Deferred Work

<!-- Planned improvements or features not yet specced. -->

| ID | Priority | Description | Reason Deferred | Date Logged |
|----|----------|-------------|-----------------|-------------|
<!-- | DEBT-002 | medium | Description of the work | Why it was deferred | 2026-04-23 | -->

## Potential Future Issues

<!-- Risks or design decisions that may cause problems later. -->

| ID | Likelihood | Impact | Description | Mitigation Notes | Date Logged |
|----|------------|--------|-------------|------------------|-------------|
<!-- | DEBT-003 | medium | high | Description of the risk | How to mitigate | 2026-04-23 | -->

---

## Conventions

- IDs are sequential: DEBT-001, DEBT-002, etc. Never reuse an ID.
- When resolving an entry, don't delete it — move it to a "Resolved" section at the bottom with the resolution date and link to the relevant PR/commit/spec.
- Reference debt IDs in code comments: `// See DEBT-001`
- Reference debt IDs in specs when relevant: `See [DEBT-001](debt.md)`
- To promote a deferred work item to a full spec, create the spec file using `_template.md`, add it to `spec/README.md`, and note the promotion in this file.

## Resolved

<!-- Move resolved entries here with the resolution date. -->

| ID | Resolution | Date Resolved |
|----|-----------|---------------|
<!-- | DEBT-001 | Fixed in feature-x spec implementation | 2026-05-01 | -->
