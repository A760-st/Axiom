import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const milestonesDeliverablesManifest: ModuleManifest = {
  name: 'Milestones and Deliverables',
  description: 'Milestone tracking, deliverable submissions, and deadline management',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
