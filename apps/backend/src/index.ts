import { buildApp } from './app.js';
import { config } from './config/env.js';
import { logger } from './config/logger.js';

async function main() {
  const app = await buildApp();

  try {
    const address = await app.listen({
      host: config.HOST,
      port: config.PORT,
    });
    logger.info(`Axiom 2.0 Backend Modular Monolith running at ${address}`);
  } catch (err) {
    logger.fatal({ err }, 'Failed to start Axiom 2.0 Backend');
    process.exit(1);
  }
}

main();
