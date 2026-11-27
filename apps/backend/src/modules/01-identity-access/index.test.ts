import { describe, expect, it } from 'vitest';
import { FastifyInstance } from 'fastify';
import { identityAndAccessManifest } from './index.js';

describe('01-identity-access module foundation', () => {
  it('exports a valid ModuleManifest', () => {
    expect(identityAndAccessManifest.name).toBe('Identity and Access');
    expect(identityAndAccessManifest.description).toBeTruthy();
    expect(typeof identityAndAccessManifest.registerRoutes).toBe('function');
  });

  it('registers routes without side effects or errors', async () => {
    const mockApp = {} as FastifyInstance;
    await expect(identityAndAccessManifest.registerRoutes(mockApp)).resolves.toBeUndefined();
  });
});
