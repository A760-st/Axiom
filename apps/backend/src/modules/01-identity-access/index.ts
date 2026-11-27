import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export type { IdentityContext } from './types.js';

export const identityAndAccessManifest: ModuleManifest = {
  name: 'Identity and Access',
  description: 'Authentication, identity management, role-based authorization, and session control',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 2.5 pending: routes, OIDC adapter, and authorization policies
  },
};
