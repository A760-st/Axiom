import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const applicationSelectionManifest: ModuleManifest = {
  name: 'Application and Selection',
  description: 'Applications, applicant screening, scoring, and selection decisions',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
