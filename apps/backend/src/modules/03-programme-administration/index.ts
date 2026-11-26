import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const programmeAdministrationManifest: ModuleManifest = {
  name: 'Programme Administration',
  description: 'Programme configuration, schedules, cohorts, and timeline management',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
