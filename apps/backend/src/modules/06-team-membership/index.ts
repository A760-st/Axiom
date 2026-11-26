import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const teamMembershipManifest: ModuleManifest = {
  name: 'Team and Membership',
  description: 'Team formation, member roles, team invitations, and team management',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
