---
description: "Review implementation against specs — check for drift, security issues, missing tests, stale docs, and debt"
agent: agent
---

# Review

Perform a comprehensive review of the project's consistency. Check for drift between specs, code, tests, and docs.

## What to Review

You can review the entire project or a specific feature. Ask the user which scope they want.

## Review Checklist

### 1. Spec Drift

For each spec with status `implemented` or `verified`:

- Read the spec's **Behavior** section.
- Read the actual implementation code.
- Flag any discrepancies: behavior that's in the spec but not implemented, or implemented behavior that's not in the spec.
- Check that the spec's **Interface** matches the actual public API/endpoints/exports.

### 2. Test Coverage

For each spec's **Test Criteria**:

- Verify every criterion has at least one corresponding test.
- Flag criteria with no test.
- Check that test abstraction levels are appropriate:
  - Pure logic should be unit tested (not only E2E).
  - Boundary/integration behavior should have integration tests.
  - Not everything should be E2E — flag over-reliance on E2E tests.

### 3. Security Review

- **Secrets**: Search for hardcoded API keys, passwords, tokens, or connection strings in source and config files.
- **Input validation**: Check that all external inputs are validated at system boundaries.
- **SQL injection**: Check for string-concatenated SQL queries.
- **Auth**: Verify that protected routes/endpoints actually check authentication and authorization.
- **Error messages**: Ensure auth failures return generic messages (no user enumeration).
- Cross-reference with the spec's **Security Considerations** section.

### 4. Documentation Review

- For each feature with status `implemented` or `verified`, check if a doc exists in `docs/`.
- If a doc exists, verify it matches the current behavior (not stale).
- Check that `docs/README.md` index is up to date.

### 5. Debt Review

- Read `spec/debt.md`.
- Flag entries that can now be resolved (the underlying issue has been fixed or the feature has been implemented).
- Flag new potential debt noticed during this review.
- Ensure all debt entries have valid IDs and dates.

## Output

Present findings organized by category (Spec Drift, Test Coverage, Security, Docs, Debt). For each finding:

- **Severity**: high / medium / low
- **Description**: What's wrong.
- **Suggestion**: How to fix it (update spec, update code, add test, update doc, etc.).

End with a summary: how many issues found per category, and a recommended priority order for addressing them.
