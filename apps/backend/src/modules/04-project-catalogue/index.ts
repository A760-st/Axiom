import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const projectCatalogueManifest: ModuleManifest = {
  name: 'Project Catalogue and Lifecycle',
  description: 'Project listings, project submissions, state transitions, and lifecycle',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
