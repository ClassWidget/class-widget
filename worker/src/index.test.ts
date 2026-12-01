import { describe, expect, it } from 'vitest';
import app from './index';

describe('worker', () => {
  it('GET /health returns ok', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { ok: boolean; service: string };
    expect(body.ok).toBe(true);
    expect(body.service).toBe('class-widget-worker');
  });

  it('returns 404 JSON for unknown routes', async () => {
    const res = await app.request('/nope');
    expect(res.status).toBe(404);
    const body = (await res.json()) as { ok: boolean };
    expect(body.ok).toBe(false);
  });

  it('allows only configured origins', async () => {
    const env = { ALLOWED_ORIGINS: 'http://localhost:5173' };
    const ok = await app.request('/health', { headers: { Origin: 'http://localhost:5173' } }, env);
    expect(ok.headers.get('access-control-allow-origin')).toBe('http://localhost:5173');
    const bad = await app.request('/health', { headers: { Origin: 'https://evil.example' } }, env);
    expect(bad.headers.get('access-control-allow-origin')).toBeNull();
  });
});
