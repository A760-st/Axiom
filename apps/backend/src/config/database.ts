import { PrismaClient } from '@prisma/client';
import { logger } from './logger.js';
import { config } from './env.js';

let prismaInstance: PrismaClient | null = null;

export function getPrismaClient(): PrismaClient {
  if (!prismaInstance) {
    if (!config.DATABASE_URL) {
      logger.warn('DATABASE_URL is not configured. Database operations will not be available.');
    }
    prismaInstance = new PrismaClient({
      log: config.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
    });
  }
  return prismaInstance;
}
