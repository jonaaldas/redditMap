import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { reddit } from './routes/reddit';
import { ai } from './routes/ai';

const app = new Hono();

app.use('*', logger());
app.use(
  '/api/*',
  cors({
    origin: (origin) => origin ?? '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
    credentials: false,
  }),
);

app.get('/healthz', (c) => c.json({ ok: true }));

// Public routes used by the Nuxt webapp.
app.route('/api/reddit', reddit);
app.route('/api/ai', ai);

const port = Number(process.env.PORT ?? 8787);

export default {
  port,
  fetch: app.fetch,
};

console.log(`[api] listening on http://localhost:${port}`);
