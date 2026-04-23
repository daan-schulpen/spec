---
applyTo: "{SOURCE_DIR_GLOB},**/*.env*,**/*.config.*,**/docker*,**/*Dockerfile*"
---
<!-- PROJECT-SETUP: /init-project will replace {SOURCE_DIR_GLOB} with your source directory glob. -->
<!-- The remaining globs (*.env*, *.config.*, docker*, Dockerfile*) apply universally. -->

# Security Rules

These rules apply to all source code, configuration files, and infrastructure definitions.

## Secrets

- **Never hardcode** secrets, API keys, passwords, tokens, or connection strings in source code or config files.
- Use **environment variables** or a secrets manager for all sensitive configuration.
- If a file matches `*.env*` or contains environment config, ensure:
  - It is listed in `.gitignore` (never committed).
  - A corresponding `.env.example` exists with placeholder values and comments describing each variable.

## Input Validation

- **Validate and sanitize all external inputs** at system boundaries: user input, API parameters, file uploads, query parameters, headers.
- Use allowlists over denylists where possible.
- Reject invalid input early — don't pass it deeper into the system.

## Database Access

- **Use parameterized queries** for all database access. Never construct SQL by string concatenation.
- Apply the principle of least privilege to database credentials and permissions.

## Authentication & Authorization

- Check the spec's **Security Considerations** section for auth requirements before implementing.
- Never expose internal error details to unauthenticated users.
- Return generic error messages for auth failures (prevent user enumeration).

## General Principles

- **Least privilege**: request only the permissions, file access, and network access actually needed.
- **Defense in depth**: don't rely on a single layer of security.
- **OWASP Top 10**: reference OWASP categories when making security decisions. Pay particular attention to:
  - A01: Broken Access Control
  - A02: Cryptographic Failures
  - A03: Injection
  - A07: Identification and Authentication Failures

## Dependency Security

- Prefer well-maintained dependencies with active security patches.
- Do not add dependencies with known critical vulnerabilities.
- Pin dependency versions in lock files.
