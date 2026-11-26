import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const privacyRetentionManifest: ModuleManifest = {
  name: 'Privacy and Retention',
  description: 'Data retention policies, redaction, GDPR/privacy subject requests, and purging',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
