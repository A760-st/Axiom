# 01 — Identity and Access

## Current Implementation Boundary

This module is the **technical foundation** for `01-identity-access` (`Identity and Access`), established in alignment with Phase 2.1–2.4 architecture specifications.

### Implemented

- `ModuleManifest` registration in `index.ts` (`identityAndAccessManifest`).
- Minimal `IdentityContext` type in `types.ts` (opaque `actorId` and optional `programmeId` scope).
- Module-level Vitest unit tests in `index.test.ts`.

### Explicitly Unimplemented (Pending Phase 2.5 & Organizer Decisions)

- OIDC provider integration and token verification (`DP-01`, Phase 2.5).
- Application roles, capability matrices, and authorization policies (`DP-01`, `DP-02`, Phase 2.5).
- Session lifetime, refresh-token rotation, and revocation policies (Phase 2.5).
- Database entities, Prisma models, and migrations.
