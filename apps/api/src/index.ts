import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { reddit } from './routes/reddit';
import { ai } from './routes/ai';
import { counter } from './routes/counter';
import { jwtAuth } from './lib/jwt';

const app = new Hono();

app.use('*', logger());
app.use(
  '/api/*',
  cors({
    origin: (origin) => origin ?? '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    credentials: false,
  }),
);

app.get('/healthz', (c) => c.json({ ok: true }));

// Public — used by the Nuxt webapp
app.route('/api/reddit', reddit);
app.route('/api/ai', ai);

// JWT-protected — used by the Devvit proxy
app.use('/api/counter/*', jwtAuth);
app.route('/api/counter', counter);

const port = Number(process.env.PORT ?? 8787);

export default {
  port,
  fetch: app.fetch,
};

console.log(`[api] listening on http://localhost:${port}`);
