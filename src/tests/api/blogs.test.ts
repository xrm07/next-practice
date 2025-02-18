import { db } from '@/lib/db';
import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('when no blogs', async () => {
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.total).toBe(0);
  });

  it('when one blog', async () => {
    await db.blog.create({
      data: {
        title: 'testTitle',
        content: 'testContent',
        authorName: 'testAuthorName',
        authorImage: 'testAuthorImage',
      },
    });
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.total).toBe(1);
  });
});
