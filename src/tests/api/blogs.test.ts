import { db } from '@/lib/db';
import { defineBlogFactory } from '@/lib/fabbrica';
import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('when no blogs', async () => {
    const res = await honoTestClient.api.blogs.$get();

    expect(res.status).toBe(200);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.total).toBe(0);
  });

  it('when many blogs', async () => {
    const BLOG_COUNT = 10;
    const blogFactory = defineBlogFactory();
    await blogFactory.createList(BLOG_COUNT);
    const res = await honoTestClient.api.blogs.$get();

    expect(res.status).toBe(200);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.total).toBe(BLOG_COUNT);
  });
});

describe('POST /api/blogs', () => {
  it('when params is correct', async () => {
    const PARAMS = {
      title: 'testTitle',
      content: 'testContent',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: PARAMS,
    });

    const count = await db.blog.count();
    expect(count).toBe(1);

    expect(res.status).toBe(201);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.title).toBe(PARAMS.title);
  });

  it('when title is empty', async () => {
    const PARAMS = {
      title: '',
      content: 'testContent',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: PARAMS,
    });

    const count = await db.blog.count();
    expect(count).toBe(0);

    expect(res.status).toBe(400);
  });

  it('when body is empty', async () => {
    const PARAMS = {
      title: 'testTitle',
      content: '',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: PARAMS,
    });

    const count = await db.blog.count();
    expect(count).toBe(0);

    expect(res.status).toBe(400);
  });
});

describe('GET /api/blogs/:id', () => {
  it('when blog does not exist', async () => {
    const ID = 'nonExistentId';
    const res = await honoTestClient.api.blogs[':id'].$get({
      param: { id: ID },
    });

    expect(res.status).toBe(404);
  });

  it('when blog exists', async () => {
    const blogFactory = defineBlogFactory();
    const blog = await blogFactory.create();
    const res = await honoTestClient.api.blogs[':id'].$get({
      param: { id: blog.id },
    });

    expect(res.status).toBe(200);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.title).toBe(blog.title);
  });
});
