---
applyTo: "{TEST_DIR_GLOB}"
---
<!-- PROJECT-SETUP: The applyTo glob above should match your project's test file conventions. -->
<!-- Default: **/*.test.*,**/*.spec.*,**/test_*,**/tests/** -->
<!-- /init-project will adjust this for your stack (e.g., add **/__tests__/** for React, **/*_test.go for Go). -->

# Test Sync Rules

These rules apply when creating or editing test files.

## Traceability

- Every test must trace back to a specific criterion in the relevant spec's **Test Criteria** section.
- Include a comment or description citing which criterion the test covers: e.g., `// Spec: user-auth.md > Unit > "requireAuth returns 401 when no token is provided"`

## Test Levels

Organize tests by abstraction level, matching the spec's Test Criteria structure:

- **Unit tests**: Isolated behavior of individual functions/modules. No external dependencies (database, network, filesystem). Use mocks/stubs for collaborators.
- **Integration tests**: Interactions between components, services, or layers. May use real or test-doubled collaborators (test databases, HTTP mocks).
- **E2E / Acceptance tests**: Full-stack scenarios that validate user-facing behavior. Exercise the actual system.

## Red-Green-Refactor

1. **RED**: Write a failing test derived from the spec's Test Criteria. Run it — confirm it fails.
2. **GREEN**: Write the minimum implementation to make the test pass. Run it — confirm it passes.
3. **REFACTOR**: Clean up the implementation while keeping the test green.

Never skip the red step. If a test passes immediately, either the test is wrong or the behavior already exists — investigate which.

## Updating Tests for Changed Behavior

When behavior changes:

1. Update the spec's Test Criteria **first** to reflect the new expected behavior.
2. Update or write a new test matching the new criteria — confirm it **fails** against the current code.
3. Update the implementation to make the test pass.

Do not update tests and code simultaneously without going through the red step.

## Coverage Expectations

- Every criterion in the spec's Test Criteria section should have at least one corresponding test.
- Security-relevant assertions (input validation, auth checks, error handling) should be tested at the appropriate level.
- Prefer unit tests for logic-heavy code; prefer integration tests for boundary code.
