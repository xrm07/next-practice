import { Hono } from 'hono';

import { blogs } from './blogs';
import { swagger } from './swagger';

export const app = new Hono().basePath('/api').onError((error, c) => {
  return c.json({ error: error.message }, 500);
});

const route = app.route('/blogs', blogs).route('/swagger', swagger);

export type AppType = typeof route;
