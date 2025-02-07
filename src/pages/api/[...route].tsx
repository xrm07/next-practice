import { handle } from '@hono/node-server/vercel';
import { Hono } from 'hono';
import type { PageConfig } from 'next';
import { blogs } from './blogs/route';
import { swagger } from './swagger/index';

const app = new Hono().basePath('/api');

const route = app.route('/blogs', blogs).route('/swagger', swagger);

export type AppType = typeof route;

export const config: PageConfig = { api: { bodyParser: false } };

export default handle(app);
