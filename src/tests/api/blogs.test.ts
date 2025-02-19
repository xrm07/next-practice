import { db } from '@/lib/db';
import { defineBlogFactory } from '@/lib/fabbrica';
import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('should return an empty list when there are no blogs', async () => {
    const res = await honoTestClient.api.blogs.$get();

    expect(res.status).toBe(200);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.total).toBe(0);
  });

  it('should return all blogs when multiple blogs exist', async () => {
    const blogCount = 10;
    const blogFactory = defineBlogFactory();
    await blogFactory.createList(blogCount);
    const res = await honoTestClient.api.blogs.$get();

    expect(res.status).toBe(200);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.total).toBe(blogCount);
  });
});

describe('POST /api/blogs', () => {
  it('should create a blog when valid params are provided', async () => {
    const params = {
      title: 'testTitle',
      content: 'testContent',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: params,
    });

    expect(res.status).toBe(201);
    if (!res.ok) return;

    const data = await res.json();
    expect(data.title).toBe(params.title);

    const foundBlog = await db.blog.findFirst({
      where: { title: params.title },
    });
    expect(foundBlog).not.toBeNull();
  });

  it('should not create a blog when the title is empty', async () => {
    const params = {
      title: '',
      content: 'testContent',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: params,
    });

    expect(res.status).toBe(400);

    const foundBlog = await db.blog.findFirst({
      where: { title: params.title },
    });
    expect(foundBlog).toBeNull();
  });

  it('should not create a blog when the body is empty', async () => {
    const params = {
      title: 'testTitle',
      content: '',
    };
    const res = await honoTestClient.api.blogs.$post({
      json: params,
    });

    expect(res.status).toBe(400);

    const foundBlog = await db.blog.findFirst({
      where: { title: params.title },
    });
    expect(foundBlog).toBeNull();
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
