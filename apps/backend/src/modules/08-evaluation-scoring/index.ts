import { FastifyInstance } from 'fastify';
import { ModuleManifest } from '../contracts.js';

export const evaluationScoringManifest: ModuleManifest = {
  name: 'Evaluation and Scoring',
  description: 'Evaluator assignments, rubric management, and scoring workflows',
  registerRoutes: async (_app: FastifyInstance) => {
    // Phase 0 placeholder
  },
};
