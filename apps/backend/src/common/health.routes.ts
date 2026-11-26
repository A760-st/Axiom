import { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { config } from '../config/env.js';

export const healthRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/health', async (_request, reply) => {
    return reply.status(200).send({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.NODE_ENV,
    });
  });

  fastify.get('/ready', async (_request, reply) => {
    return reply.status(200).send({
      status: 'ready',
      timestamp: new Date().toISOString(),
      services: {
        app: 'up',
      },
    });
  });
};
