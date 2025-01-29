import { Hono } from 'hono';

import { deleteBlog } from './delete';
import { getBlog } from './get';
import { getBlogs } from './gets';
import { postBlog } from './post';
import { putBlog } from './put';

export const blogs = new Hono()
  .route('/', getBlogs)
  .route('/:id', getBlog)
  .route('/:id', deleteBlog)
  .route('/:id', putBlog)
  .route('/', postBlog);
