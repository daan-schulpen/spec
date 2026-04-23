# Spec-Driven Development — Copilot Instructions

These rules apply to **every** agent session in this project. They define how to work with the spec-driven workflow.

## Before Starting Work

1. Read `spec/README.md` to understand what specs exist and their current status.
2. Check if a relevant spec exists before modifying any code.
3. If no spec exists for the work you're about to do, create or update one first.

## Spec Workflow

- **Spec first**: when creating new functionality, write or update the spec before writing code.
- **Update together**: when modifying existing functionality, update the spec, tests, and code together in the same session.
- **Never silently delete**: never remove spec content without explicit user approval. If a feature is being removed, set its status to `deprecated` and note the reason in the Change Log.
- **Use the template**: new specs should follow the format in `spec/_template.md`. See `spec/_example.md` for a filled-out reference — use it for structural guidance, but do not copy its content literally.

## Test-Driven Development (Red-Green-Refactor)

- **Always write failing tests first.** Derive them directly from the spec's Test Criteria section before writing implementation code. Never skip the red step.
- **Make the minimum change to pass.** Write only enough implementation to make the failing tests pass.
- **Then refactor.** Clean up while keeping all tests green.
- **Test at the right abstraction level.** Use the spec's Unit/Integration/E2E test criteria to determine which tests to write. Start with unit tests, add integration and E2E tests as the feature takes shape.

## Security

- **Never commit secrets.** No API keys, passwords, tokens, or connection strings in code or config files. Use environment variables or a secrets manager.
- **Validate inputs at system boundaries.** Sanitize all external inputs: user input, API parameters, file uploads, query parameters.
- **Follow least privilege.** Request only the permissions, file access, and network access that are actually needed.
- **Check the spec.** Read the Security Considerations section of the relevant spec before implementing.

## Documentation

- **Keep docs in sync.** When adding or changing user-facing behavior, update the corresponding doc in `docs/`. If no doc exists yet, create one.
- **Update the index.** After creating or updating a doc, update the Last Updated date in `docs/README.md`.

## Technical Debt

- **Track it.** When you notice shortcuts, known limitations, or future risks during implementation, log them in `spec/debt.md` with a unique ID (DEBT-NNN).
- **Reference it.** Use debt IDs in code comments where relevant: `// See DEBT-001`
- **Resolve it.** When addressing a debt entry, move it to the Resolved section in `spec/debt.md`.
