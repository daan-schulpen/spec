---
description: "Implement a new feature using the spec-driven TDD workflow"
agent: agent
---

# New Feature

Implement a new feature following the spec-driven, test-first workflow.

## Workflow

### 1. Spec

- Ask the user what they want to build, or check if a draft spec already exists in `spec/` (from a `/plan-project` session).
- Write or update the spec using `spec/_template.md`. Include:
  - Purpose, Interface, Data Model, Behavior
  - Security Considerations (what's relevant for this feature)
  - Test Criteria at all applicable levels (Unit, Integration, E2E)
- Add the spec to `spec/README.md` if it's new.
- **Get user approval on the spec before proceeding.** Present the spec and ask if it looks correct.

### 2. RED — Write Failing Tests

- Derive tests directly from the spec's Test Criteria section.
- Start with **unit tests**, then add **integration tests**.
- Include security-relevant tests (input validation, auth checks) at the appropriate level.
- Run the test suite — **confirm the new tests fail**. If any test passes immediately, investigate (the test may be wrong, or the behavior may already exist).

### 3. GREEN — Minimum Implementation

- Write the **minimum code** to make the failing tests pass.
- Follow the security rules from the spec's Security Considerations section.
- Follow the coding conventions from the project's code-standards instructions.
- Run tests after each significant change — iterate until all new tests pass.

### 4. REFACTOR

- Clean up the implementation while keeping all tests green.
- Look for duplication, unclear names, overly complex logic.
- Run the full test suite after refactoring to confirm nothing broke.

### 5. E2E Tests (if applicable)

- If the spec includes E2E / Acceptance test criteria, add those tests now.
- Run and confirm they pass.

### 6. DOCS

- Create or update documentation in `docs/` for any user-facing behavior.
- Update the `docs/README.md` index with the new or updated entry and the current date.

### 7. DEBT

- Review your implementation for shortcuts, known limitations, or deferred improvements.
- Log any technical debt in `spec/debt.md` with a unique DEBT-NNN ID.
- Add `// See DEBT-NNN` comments in the code where relevant.

### 8. Finalize

- Update the spec's Status to `implemented`.
- Add a Change Log entry with today's date.
- Run the **full test suite** one final time to confirm everything passes.
- Confirm: implementation matches spec, tests cover all criteria, docs are current.
