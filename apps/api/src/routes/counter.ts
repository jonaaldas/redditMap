import { Hono } from 'hono';
import type { DevvitClaims } from '../lib/jwt';
import { counterStore } from '../lib/store';

type Vars = { jwtPayload: DevvitClaims };

export const counter = new Hono<{ Variables: Vars }>();

counter.get('/', (c) => {
  const { postId, username } = c.get('jwtPayload');
  return c.json({
    type: 'init' as const,
    postId,
    count: counterStore.get(postId),
    username: username ?? 'anonymous',
  });
});

counter.post('/inc', (c) => {
  const { postId } = c.get('jwtPayload');
  console.log("HERE")
  return c.json({
    type: 'increment' as const,
    postId,
    count: counterStore.incr(postId, 1),
  });
});

counter.post('/dec', (c) => {
  const { postId } = c.get('jwtPayload');
  return c.json({
    type: 'decrement' as const,
    postId,
    count: counterStore.incr(postId, -1),
  });
});
