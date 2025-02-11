import { zValidator } from '@hono/zod-validator';
import { Hono } from 'hono';
import { z } from 'zod';

import { DEFAULT_AUTHOR_NAME, DEFAULT_AUTHOR_IMAGE } from '@/constants/blog';
import { db } from '@/lib/db';

const schema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
});

export const postBlog = new Hono().post(
  '/',
  zValidator('json', schema, (result, c) => {
    if (!result.success) {
      return c.json({ error: 'paramsが正しくありません' }, 400);
    }
  }),
  async (c) => {
    try {
      const { title, content } = c.req.valid('json');
      const blog = await db.blog.create({
        data: {
          title,
          content,
          authorName: DEFAULT_AUTHOR_NAME,
          authorImage: DEFAULT_AUTHOR_IMAGE,
        },
      });
      return c.json(blog, 201);
    } catch (_error) {
      return c.json({ error: 'ブログ作成中にエラーが発生しました' }, 500);
    }
  },
);
