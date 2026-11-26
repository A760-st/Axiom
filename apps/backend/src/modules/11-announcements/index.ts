import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const announcementsManifest: ModuleManifest = {
  name: 'Announcements',
  description: 'System-wide and cohort announcements, broadcasts, and noticeboards',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
