import { describe, it, expect, beforeAll } from 'vitest';

describe('API Integration Tests', () => {
  const API_URL = process.env.VITE_API_URL || 'http://localhost:8787';

  beforeAll(() => {
    // Setup test environment
  });

  it('should check health endpoint', async () => {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('status', 'healthy');
  });

  it('should get hello message', async () => {
    const response = await fetch(`${API_URL}/api/hello`);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('message');
  });
});
