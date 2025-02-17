import { testClient } from 'hono/testing';

import type { AppType } from '@/api';

import { app } from '@/api';

export const honoTestClient = testClient<AppType>(app);
