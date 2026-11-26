import { describe, it, expect } from 'vitest';
import { buildApp } from '../src/app.js';
import { allModules } from '../src/modules/index.js';

describe('Axiom 2.0 Modular Monolith Baseline', () => {
  it('registers all 14 logical modules in the architecture', () => {
    expect(allModules).toHaveLength(14);

    const moduleNames = allModules.map((m) => m.name);
    expect(moduleNames).toEqual([
      'Identity and Access',
      'Participant Management',
      'Programme Administration',
      'Project Catalogue and Lifecycle',
      'Application and Selection',
      'Team and Membership',
      'Milestones and Deliverables',
      'Evaluation and Scoring',
      'Feedback and Publication',
      'Communication and Notifications',
      'Announcements',
      'Administration and Oversight',
      'Audit and Accountability',
      'Privacy and Retention',
    ]);
  });

  it('responds with 200 on /api/health', async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: 'GET',
      url: '/api/health',
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.payload);
    expect(body.status).toBe('healthy');
    expect(body).toHaveProperty('timestamp');
    expect(body).toHaveProperty('uptime');
  });

  it('responds with 200 on /api/ready', async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: 'GET',
      url: '/api/ready',
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.payload);
    expect(body.status).toBe('ready');
  });

  it('handles not found routes consistently', async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: 'GET',
      url: '/api/non-existent-endpoint',
    });

    expect(response.statusCode).toBe(404);
  });
});
