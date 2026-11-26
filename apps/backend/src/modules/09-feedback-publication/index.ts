import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const feedbackPublicationManifest: ModuleManifest = {
  name: 'Feedback and Publication',
  description: 'Feedback moderation, anonymization, and publication of outcomes',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
