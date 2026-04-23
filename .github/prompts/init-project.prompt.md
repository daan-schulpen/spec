---
description: "Configure the project's development environment and fill in customizable files"
agent: agent
---

# Initialize Project

This prompt configures the spec-driven development framework for a specific project. It fills in all files marked with `<!-- PROJECT-SETUP -->` markers and configures tooling.

## Workflow

### 1. Read Existing Decisions

Read `spec/architecture.md` first. If it contains decisions from a `/plan-project` session (Tech Stack, System Overview, etc.), use those to pre-fill answers below. **Do not re-ask questions that are already answered.**

### 2. Gather Missing Information

For anything not already decided, ask the user:

- **Project name**: Used in README files and spec index.
- **Programming language(s)**: e.g., TypeScript, Python, Go, Rust.
- **Framework(s)**: e.g., Express, FastAPI, Gin, Actix.
- **Source directory layout**: Where does source code live? (e.g., `src/`, `app/`, `lib/`, project root)
- **Test runner**: e.g., Vitest, Jest, pytest, go test.
- **Test file conventions**: e.g., `*.test.ts`, `__tests__/`, `*_test.go`, `test_*.py`.
- **Linter**: e.g., ESLint, ruff, golangci-lint. (Or "none")
- **Formatter**: e.g., Prettier, black, gofmt. (Or "none")

### 3. Fill in Configuration Files

Using the gathered information:

#### `.spec-config.json`
Fill in `testCommand`, `lintCommand`, `formatCommand`, and `testFilePattern` with the correct commands for the chosen toolchain. Set any unused commands to `null`.

#### `.github/instructions/code-standards.instructions.md`
- Replace `{SOURCE_DIR_GLOB}` in the `applyTo` frontmatter with the actual source directory glob (e.g., `src/**`).
- Replace all `{PLACEHOLDER}` markers with the project's actual conventions.

#### `.github/instructions/test-sync.instructions.md`
- Replace `{TEST_DIR_GLOB}` in the `applyTo` frontmatter with globs matching the project's test conventions. Start with the defaults and add project-specific patterns (e.g., `**/__tests__/**` for React, `**/*_test.go` for Go).

#### `.github/instructions/security.instructions.md`
- Replace `{SOURCE_DIR_GLOB}` in the `applyTo` frontmatter with the same source directory glob used in code-standards.

#### `spec/README.md`
- Replace `{Project Name}` with the actual project name.
- Preserve any draft specs already listed from `/plan-project`.

#### `spec/architecture.md`
- Fill in any sections not already populated during planning (Tech Stack, Error Handling Strategy, etc.).
- Remove `<!-- PROJECT-SETUP -->` markers.

#### `docs/README.md`
- Replace `{Project Name}` with the actual project name.
- Adjust documentation conventions for the chosen stack if needed.

### 4. Set Up .gitignore

If a `.gitignore` doesn't exist, create one appropriate for the project's stack. Always include:
- `.env` and `.env.*` (except `.env.example`)
- OS files (`.DS_Store`, `Thumbs.db`)
- IDE files (`.vscode/settings.json`, `.idea/`)

If a `.gitignore` already exists, ensure `.env` patterns are present.

### 5. Clean Up Markers

Remove all `<!-- PROJECT-SETUP: ... -->` comments from the files that were customized.

### 6. Summary

Tell the user:
1. What was configured and which files were updated.
2. Recommend running `/new-feature` to start building the first feature.
3. If there are draft specs from `/plan-project`, suggest which one to implement first.
