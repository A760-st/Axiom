import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const auditAccountabilityManifest: ModuleManifest = {
  name: 'Audit and Accountability',
  description: 'Immutable audit logs, traceability, action tracking, and forensic inspection',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
