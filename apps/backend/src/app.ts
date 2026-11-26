import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { errorHandler } from './common/error-handler.js';
import { healthRoutes } from './common/health.routes.js';
import { allModules } from './modules/index.js';
import { config } from './config/env.js';

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: config.LOG_LEVEL,
      transport:
        config.NODE_ENV === 'development'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
    },
  });

  // Centralized security & CORS
  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(cors, { origin: true });

  // Centralized error handling
  app.setErrorHandler(errorHandler);

  // Common infrastructure routes (Health, Readiness)
  await app.register(healthRoutes, { prefix: '/api' });

  // Register all 14 logical modules
  for (const mod of allModules) {
    await mod.registerRoutes(app);
  }

  return app;
}
