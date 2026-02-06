# Security Audit: Sensitive Data Exposure

**Date:** 2026-02-06
**Scope:** Full repository scan for hardcoded secrets, credentials, API keys, private keys, and other sensitive data.

---

## Summary

No **real, live secrets or credentials** are leaked in the repository. However, several findings represent security risks or bad practices that should be remediated. The `.gitignore` is properly configured to exclude `.env` files (only `.env.example` is tracked), and no private keys, certificates, or actual API keys were found committed.

---

## HIGH SEVERITY

### 1. Hardcoded Admin Password in Database Seed

**File:** `src/database/seeds/main.seed.ts:8`

```typescript
const hashedPassword = await bcrypt.hash('Admin123!', 10);
```

An admin user (`admin@plane.com`) is seeded with the plaintext password `Admin123!` hardcoded in source code. Anyone with repo access can see this password and log in as admin if the seed runs outside of local development.

**Recommendation:** Read the seed password from an environment variable (e.g., `SEED_ADMIN_PASSWORD`) and fail if it is not set. Never hardcode passwords in source code, even for seeding.

### 2. Hardcoded Fallback Database Password in TypeORM CLI Config

**File:** `src/config/typeorm.config.ts:31`

```typescript
password: process.env.DATABASE_PASSWORD || 'password',
```

The TypeORM CLI data source configuration falls back to the literal string `'password'` when `DATABASE_PASSWORD` is not set. If used inadvertently in a non-local environment, the database could be accessible with a trivially guessable password.

**Recommendation:** Remove the fallback or throw an error if the environment variable is missing. Other fields in the same block also have weak defaults (`username: 'postgres'`, `database: 'plane_db'`).

---

## MEDIUM SEVERITY

### 3. Weak Default Credentials in README

**File:** `README.md:99`

```
DATABASE_PASSWORD=password
```

The README quick-start instructions show `DATABASE_PASSWORD=password` as the example value. Users may copy this verbatim into production. The `.env.example` file correctly uses `your_secure_password_here` as a placeholder, but the README contradicts it.

**Recommendation:** Update the README to use a placeholder like `your_secure_password_here` instead of an actual weak password.

### 4. Example Passwords in Documentation Files

Multiple documentation files contain example passwords that could be mistaken for or become real credentials:

| File | Line(s) | Value |
|------|---------|-------|
| `IMPLEMENTATION_GUIDE.md` | 236, 272 | `DATABASE_PASSWORD=your_password` |
| `IMPLEMENTATION_GUIDE.md` | 482 | `password: 'Password123!'` |
| `QUICK_START.md` | 104, 125 | `"password": "Test123!@#"` |
| `QUICK_START.md` | 382, 392 | `"password": "SecurePass123!"` |
| `API_ARCHITECTURE.md` | 62, 95 | `"password": "SecurePass123!"` |

**Recommendation:** Clearly mark all example passwords as placeholders (e.g., `your_password_here`) or add a warning that these are examples only.

---

## LOW SEVERITY (Informational)

### 5. Swagger API Examples Show Passwords

**File:** `src/modules/auth/dto/auth.dto.ts:9,41`

```typescript
@ApiProperty({ example: 'Password123!' })
```

The Swagger/OpenAPI documentation shows `Password123!` as the example password. This is visible in the API docs UI.

**Recommendation:** Minor risk. Consider using a clearly fake placeholder like `ExAmPlE_P@ss1`.

### 6. SQL Injection Risk in Seed File

**File:** `src/database/seeds/main.seed.ts:9-13, 30-34`

The seed file uses string interpolation (`${hashedPassword}`, `${dest.name}`) directly in SQL queries rather than parameterized queries. While the data is developer-controlled (not user input), this is a bad pattern.

**Recommendation:** Use parameterized queries to prevent accidental injection if the seed data source ever changes.

---

## POSITIVE FINDINGS (Properly Handled)

| Area | Status |
|------|--------|
| `.env` files excluded from git | `.gitignore` has `.env*` with `!.env.example` |
| `.env.example` contains only placeholders | No real secrets in tracked env files |
| Application code reads secrets from env | All services use `configService.get()` or `process.env` |
| No private keys (RSA, EC, DSA, SSH) committed | Not found |
| No AWS `AKIA*` access keys committed | Not found |
| No Stripe live keys (`sk_live_`, `pk_live_`) | Not found |
| No database connection strings hardcoded | Not found |
| No `.pem`, `.key`, or `.cert` files tracked | Not found |
| Logging interceptor sanitizes sensitive fields | `password`, `token`, `cardNumber`, `cvv`, `ssn` are redacted |
| No real IP addresses or internal URLs exposed | Not found |
| No secrets found in git history | Checked with `git log` |

---

## Remediation Checklist

- [ ] Replace hardcoded password in `src/database/seeds/main.seed.ts` with an environment variable
- [ ] Remove fallback password `'password'` in `src/config/typeorm.config.ts` CLI config
- [ ] Update `README.md` to use placeholder instead of `DATABASE_PASSWORD=password`
- [ ] Use parameterized queries in `src/database/seeds/main.seed.ts`
- [ ] Review and update example passwords in documentation files
