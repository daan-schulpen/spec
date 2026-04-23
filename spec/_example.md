<!-- EXAMPLE: This is a filled-out spec demonstrating the template format. -->
<!-- It uses a Node.js/Express stack for illustration. Do NOT copy this content literally. -->
<!-- Use it as a reference for structure, level of detail, and tone when writing your own specs. -->

# User Authentication

## Purpose

Handles user registration, login, logout, and session management via JWT tokens. Provides middleware for protecting routes that require authentication.

## Status

implemented

## Dependencies

- None (foundational feature)

## Interface

### REST API

```
POST   /api/auth/register    — Create a new user account
POST   /api/auth/login        — Authenticate and receive JWT tokens
POST   /api/auth/logout       — Invalidate the current refresh token
POST   /api/auth/refresh      — Exchange a refresh token for a new access token
GET    /api/auth/me           — Get the current authenticated user's profile
```

### Middleware

```
requireAuth(req, res, next)   — Express middleware; rejects requests without a valid access token
requireRole(role)(req, res, next) — Express middleware; rejects requests from users without the specified role
```

### Request/Response Examples

**POST /api/auth/register**
```json
// Request
{ "email": "user@example.com", "password": "SecureP@ss1", "name": "Jane Doe" }

// Response 201
{ "user": { "id": "uuid", "email": "user@example.com", "name": "Jane Doe", "role": "user" } }

// Response 400
{ "error": "Email already registered" }
```

**POST /api/auth/login**
```json
// Request
{ "email": "user@example.com", "password": "SecureP@ss1" }

// Response 200
{ "accessToken": "eyJ...", "refreshToken": "eyJ...", "expiresIn": 900 }

// Response 401
{ "error": "Invalid email or password" }
```

## Data Model

### User

| Field        | Type     | Constraints                          |
|-------------|----------|--------------------------------------|
| id          | UUID     | Primary key, auto-generated          |
| email       | string   | Unique, max 254 chars, valid format  |
| passwordHash| string   | bcrypt hash, never exposed via API   |
| name        | string   | 1-100 chars                          |
| role        | enum     | "user" \| "admin", default "user"    |
| createdAt   | datetime | Auto-set on creation                 |
| updatedAt   | datetime | Auto-set on update                   |

### RefreshToken

| Field       | Type     | Constraints                          |
|------------|----------|--------------------------------------|
| id         | UUID     | Primary key                          |
| userId     | UUID     | Foreign key → User.id                |
| tokenHash  | string   | SHA-256 hash of the token            |
| expiresAt  | datetime | 7 days from creation                 |
| revokedAt  | datetime | Nullable; set on logout              |

## Behavior

1. **Registration** creates a new user if the email is not already taken. Password is hashed with bcrypt (cost factor 12) before storage. Returns the user profile (never the password hash).
2. **Login** verifies email and password. On success, issues an access token (JWT, 15 min TTL) and a refresh token (opaque, 7 day TTL). On failure, returns a generic "Invalid email or password" message (no enumeration of which field was wrong).
3. **Logout** revokes the provided refresh token by setting `revokedAt`. The access token remains valid until it expires naturally (short-lived by design).
4. **Token refresh** accepts a valid, non-revoked refresh token and returns a new access token. The refresh token itself is rotated (old one revoked, new one issued).
5. **requireAuth middleware** extracts the Bearer token from the Authorization header, verifies the JWT signature and expiration, and attaches the decoded user to `req.user`. Returns 401 if missing or invalid.
6. **requireRole middleware** checks `req.user.role` against the required role. Returns 403 if insufficient.
7. **Rate limiting**: login and registration endpoints are rate-limited to 10 requests per minute per IP.

## Constraints

- Access token TTL: 15 minutes (not configurable at runtime)
- Refresh token TTL: 7 days
- bcrypt cost factor: 12
- JWT signed with RS256 using a private key from environment variable `JWT_PRIVATE_KEY`
- All auth endpoints respond within 500ms under normal load

## Security Considerations

- **Password storage**: bcrypt with cost factor 12. Never store or log plaintext passwords. Never return `passwordHash` in any API response.
- **Input validation**: Email validated for format and length. Password requires minimum 8 characters, at least one uppercase, one lowercase, one digit, one special character. Name sanitized for XSS.
- **Token security**: Access tokens are short-lived JWTs (15 min). Refresh tokens are opaque, stored as SHA-256 hashes (not plaintext). Refresh token rotation prevents replay attacks.
- **Secrets management**: JWT signing key (`JWT_PRIVATE_KEY`) loaded from environment variable, never committed to code. Listed in `.env.example` with a placeholder value.
- **Enumeration prevention**: Login failure returns a generic message regardless of whether the email exists.
- **Rate limiting**: Prevents brute-force attacks on login and registration.
- **OWASP relevance**: A02 (Cryptographic Failures), A07 (Identification and Authentication Failures).

## Test Criteria

### Unit

- [ ] `hashPassword(plain)` returns a bcrypt hash that does not equal the plaintext
- [ ] `verifyPassword(plain, hash)` returns true for correct password, false for incorrect
- [ ] `generateAccessToken(user)` returns a valid JWT containing `user.id`, `user.email`, `user.role`, expiring in 15 minutes
- [ ] `generateRefreshToken()` returns a cryptographically random opaque string
- [ ] `requireAuth` middleware calls `next()` when a valid token is in the Authorization header
- [ ] `requireAuth` middleware returns 401 when no token is provided
- [ ] `requireAuth` middleware returns 401 when an expired token is provided
- [ ] `requireRole("admin")` returns 403 when `req.user.role` is "user"
- [ ] `requireRole("admin")` calls `next()` when `req.user.role` is "admin"
- [ ] Registration rejects passwords shorter than 8 characters
- [ ] Registration rejects passwords without required character classes
- [ ] Registration rejects emails longer than 254 characters
- [ ] Registration rejects malformed email formats

### Integration

- [ ] POST /api/auth/register with valid data creates a user in the database and returns 201
- [ ] POST /api/auth/register with a duplicate email returns 400
- [ ] POST /api/auth/login with correct credentials returns 200 with tokens
- [ ] POST /api/auth/login with wrong password returns 401
- [ ] POST /api/auth/login with non-existent email returns 401 (same message as wrong password)
- [ ] POST /api/auth/refresh with a valid refresh token returns a new access token
- [ ] POST /api/auth/refresh with a revoked refresh token returns 401
- [ ] POST /api/auth/logout revokes the refresh token; subsequent refresh attempts return 401
- [ ] GET /api/auth/me with a valid access token returns the user profile
- [ ] GET /api/auth/me without a token returns 401

### E2E / Acceptance

- [ ] A new user can register, login, access a protected resource, and logout
- [ ] After logout, the user's refresh token no longer works but the access token still works until it expires
- [ ] A user who exceeds the rate limit on login receives a 429 response

## Change Log

| Date       | Change                                  | Author |
|------------|-----------------------------------------|--------|
| 2026-04-20 | Initial draft                           | Team   |
| 2026-04-21 | Added rate limiting, refresh rotation   | Team   |
| 2026-04-22 | Added Security Considerations section   | Team   |
| 2026-04-23 | Status → implemented                    | Team   |
