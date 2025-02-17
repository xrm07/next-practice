import { honoTestClient } from '@/lib/hono-test-client';

describe('GET /api/blogs', () => {
  it('always', async () => {
    const res = await honoTestClient.api.blogs.$get();
    expect(res.status).toBe(200);
  });
});
