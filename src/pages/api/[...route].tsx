// src/pages/api/hono.ts
import { Hono } from 'hono';
import { handle } from 'hono/vercel';

import { blogs } from './blogs/route';
import { swagger } from './swagger/index';

import type { NextApiRequest, NextApiResponse } from 'next';

const app = new Hono().basePath('/api');

const route = app.route('/blogs', blogs).route('/swagger', swagger);

export type AppType = typeof route;

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const honoHandler = handle(app);

  // Next.js のリクエストを Web API の Request に変換
  const request = new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers: req.headers as HeadersInit,
    body:
      req.method !== 'GET' && req.method !== 'HEAD'
        ? JSON.stringify(req.body)
        : undefined,
  });

  const response = await honoHandler(request);

  // Hono のレスポンスを Next.js のレスポンスに変換
  res.status(response.status);
  response.headers.forEach((value, key) => res.setHeader(key, value));
  res.end(await response.text());
}
