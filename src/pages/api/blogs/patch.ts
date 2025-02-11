import { Hono } from 'hono';

import type { Context } from 'hono';

import { db } from '@/lib/db';

export const patchBlog = new Hono().patch('/', async (c: Context) => {
  try {
    const id = c.req.param('id');
    const { title, content } = await c.req.json();
    const blog = await db.blog.update({
      where: { id },
      data: { title, content },
    });

    const { authorName, authorImage, ...rest } = blog;
    const shapedBlog = {
      ...rest,
      author: {
        name: authorName,
        image: authorImage,
      },
    };

    return c.json(shapedBlog, 200);
  } catch (error) {
    if ((error as { code: string }).code === 'P2025') {
      return c.json({ error: 'ブログが見つかりません' }, 404);
    }
    return c.json({ error: 'ブログ更新中にエラーが発生しました' }, 500);
  }
});
