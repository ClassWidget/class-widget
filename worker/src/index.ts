import { Hono } from 'hono';
import { cors } from 'hono/cors';

export interface Env {
  ALLOWED_ORIGINS?: string;
}

const app = new Hono<{ Bindings: Env }>();

app.use('*', async (c, next) => {
  const allowed = (c.env?.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return cors({
    origin: (origin) => (allowed.includes(origin) ? origin : null),
    allowMethods: ['GET', 'POST', 'OPTIONS'],
  })(c, next);
});

app.get('/health', (c) =>
  c.json({ ok: true, service: 'class-widget-worker', time: new Date().toISOString() }),
);

app.notFound((c) => c.json({ ok: false, error: 'not_found' }, 404));

export default app;
