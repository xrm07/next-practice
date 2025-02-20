import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

import { notFoundResponse } from './error-responses';

import type { Context } from 'hono';

export const handleError = (c: Context, error: unknown) => {
  if (
    error instanceof PrismaClientKnownRequestError &&
    error.code === 'P2025'
  ) {
    return notFoundResponse(c);
  }
  throw new Error('internal server error');
};
