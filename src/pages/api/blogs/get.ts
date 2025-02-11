import { Hono } from 'hono';

import { db } from '@/lib/db';

export const getBlog = new Hono().get('/', async (c) => {
  try {
    const id = c.req.param('id');
    const blog = await db.blog.findUnique({
      where: { id },
    });
    if (!blog) {
      return c.json({ error: 'ブログが見つかりません' }, 404);
    }

    const { authorName, authorImage, ...rest } = blog;
    const shapedBlog = {
      ...rest,
      author: {
        name: authorName,
        image: authorImage,
      },
    };

    return c.json(shapedBlog, 200);
  } catch (_error) {
    return c.json({ error: 'ブログの取得中にエラーが発生しました' }, 500);
  }
});
