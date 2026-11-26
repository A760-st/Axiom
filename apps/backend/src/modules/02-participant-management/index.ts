import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const participantManagementManifest: ModuleManifest = {
  name: 'Participant Management',
  description: 'Participant profiles, registration, onboarding, and participant lifecycle',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
