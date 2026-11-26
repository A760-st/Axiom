/**
 * Axiom 2.0 Module Architecture Contract
 *
 * Each module in the Axiom 2.0 modular monolith conforms to this interface.
 * Modules register their API routes, define their public service contracts,
 * and maintain clear ownership over their domain logic and data models.
 */
import { FastifyInstance } from 'fastify';

export interface ModuleManifest {
  name: string;
  description: string;
  registerRoutes: (app: FastifyInstance) => Promise<void>;
}
