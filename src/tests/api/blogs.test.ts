import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('when no blogs', async () => {
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.total).toBe(0);
  });
});
