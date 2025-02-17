import { zValidator } from '@hono/zod-validator';
import { Hono } from 'hono';
import { z } from 'zod';

import { DEFAULT_AUTHOR_NAME, DEFAULT_AUTHOR_IMAGE } from '@/constants/blog';
import { db } from '@/lib/db';

const schema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
});

export const blogs = new Hono()
  .get('/', async (c) => {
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
  })
  .post(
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
  )
  .get('/:id', async (c) => {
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
  });
