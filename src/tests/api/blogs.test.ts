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
