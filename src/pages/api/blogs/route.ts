import { Hono } from 'hono';

import { deleteBlog } from './delete';
import { getBlog } from './get';
import { getBlogs } from './gets';
import { patchBlog } from './patch';
import { postBlog } from './post';

export const blogs = new Hono()
  .route('/', getBlogs)
  .route('/', postBlog)
  .route('/:id', deleteBlog)
  .route('/:id', getBlog)
  .route('/:id', patchBlog);
