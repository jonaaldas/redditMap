import { jwt } from 'hono/jwt';
import type { MiddlewareHandler } from 'hono';

export type DevvitClaims = {
  sub: string;
  postId: string;
  subreddit?: string;
  username?: string;
  iat: number;
  exp: number;
};

export const JWT_SECRET = process.env.JWT_SECRET ?? '';
console.log(`[api] JWT_SECRET is ${JWT_SECRET ? 'set' : 'empty'}`);

if (!JWT_SECRET) {
  console.warn('[api] JWT_SECRET is empty — protected routes will reject every request.');
}

export const JWT_ALG = 'HS256' as const;

let inner: MiddlewareHandler | null = null;

export const jwtAuth: MiddlewareHandler = async (c, next) => {
  if (!JWT_SECRET) {
    return c.json(
      { error: 'Server JWT_SECRET is not configured. Set it in apps/api/.env' },
      500,
    );
  }
  if (!inner) inner = jwt({ secret: JWT_SECRET, alg: JWT_ALG });
  return inner(c, next);
};
