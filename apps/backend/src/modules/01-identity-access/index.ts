import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const identityAndAccessManifest: ModuleManifest = {
  name: 'Identity and Access',
  description: 'Authentication, identity management, role-based authorization, and session control',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder - routes and domain logic implemented in subsequent phases
  },
};
