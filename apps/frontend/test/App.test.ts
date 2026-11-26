import { describe, it, expect } from 'vitest';
import { App } from '../src/App';

describe('Frontend Baseline', () => {
  it('App component is defined and exports a function', () => {
    expect(App).toBeDefined();
    expect(typeof App).toBe('function');
  });
});
