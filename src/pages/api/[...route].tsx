import { handle } from '@hono/node-server/vercel';
import { Hono } from 'hono';

import { blogs } from './blogs/route';
import { swagger } from './swagger/index';

import type { PageConfig } from 'next';

const app = new Hono().basePath('/api');

const route = app.route('/blogs', blogs).route('/swagger', swagger);

export type AppType = typeof route;

export const config: PageConfig = { api: { bodyParser: false } };

export default handle(app);
