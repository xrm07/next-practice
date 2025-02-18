import { defineBlogFactory } from '@/lib/fabbrica';
import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('when no blogs', async () => {
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.total).toBe(0);
  });

  it('when one blog', async () => {
    const blogFactory = defineBlogFactory();
    await blogFactory.create();
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.total).toBe(1);
  });
});

describe('POST /api/blogs', () => {
  it('when data is correct', async () => {
    const res = await honoTestClient.api.blogs.$post({
      json: {
        title: 'testTitle',
        content: 'testContent',
      },
    });
    expect(res.status).toBe(201);
  });

  it('when title is empty', async () => {
    const res = await honoTestClient.api.blogs.$post({
      json: {
        title: '',
        content: 'testContent',
      },
    });
    expect(res.status).toBe(400);
  });

  it('when body is empty', async () => {
    const res = await honoTestClient.api.blogs.$post({
      json: {
        title: 'testTitle',
        content: '',
      },
    });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/blogs/:id', () => {
  it('when blog does not exist', async () => {
    const res = await honoTestClient.api.blogs[':id'].$get({
      param: { id: 'nonExistentId' },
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
  });
});
