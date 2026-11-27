/**
 * Minimal identity context propagated across module boundaries.
 * Roles, capabilities, and OIDC claims remain deferred to Phase 2.5.
 */
export interface IdentityContext {
  readonly actorId: string;
  readonly programmeId?: string;
}
