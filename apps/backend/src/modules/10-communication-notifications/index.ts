import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const communicationNotificationsManifest: ModuleManifest = {
  name: 'Communication and Notifications',
  description: 'Internal messaging, automated alerts, email dispatch, and delivery channels',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
