import { Hono } from 'hono';

import { db } from '@/lib/db';

export const getBlogs = new Hono().get('/', async (c) => {
  try {
    const [blogs, total] = await Promise.all([
      db.blog.findMany({
        select: {
          id: true,
          title: true,
          authorName: true,
          authorImage: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      db.blog.count(),
    ]);

    const shapedBlogs = blogs.map(({ authorName, authorImage, ...blog }) => ({
      ...blog,
      author: {
        name: authorName,
        image: authorImage,
      },
    }));

    return c.json({ blogs: shapedBlogs, total }, 200);
  } catch (_error) {
    return c.json({ error: 'ブログの取得中にエラーが発生しました' }, 500);
  }
});
