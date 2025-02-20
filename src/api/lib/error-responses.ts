import type { Context } from 'hono';

export const badRequestResponse = (c: Context, message?: string) => {
  return c.json({ error: message || 'Bad Request' }, 400);
};

export const unauthorizedResponse = (c: Context, message?: string) => {
  return c.json({ error: message || 'Unauthorized' }, 401);
};

export const forbiddenResponse = (c: Context, message?: string) => {
  return c.json({ error: message || 'Forbidden' }, 403);
};

export const notFoundResponse = (c: Context, message?: string) => {
  return c.json({ error: message || 'Not Found' }, 404);
};
