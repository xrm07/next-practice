import { faker } from '@faker-js/faker';

import { db } from '@/lib/db';

async function fetchMarkdownContent() {
  const response = await fetch(
    'https://jaspervdj.be/lorem-markdownum/markdown.txt',
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch markdown content: ${response.statusText}`);
  }
  return response.text();
}

async function main() {
  const blogData = await Promise.all(
    Array.from({ length: 30 }).map(async () => ({
      title: faker.lorem.sentence(),
      content: await fetchMarkdownContent(),
      isPublished: faker.datatype.boolean(),
      authorName: faker.person.firstName(),
      authorImage: faker.image.avatar(),
      createdAt: faker.date.past(),
    })),
  );

  for (const data of blogData) {
    await db.blog.create({
      data,
    });
  }
}

main()
  .catch((_e) => {})
  .finally(async () => {
    await db.$disconnect();
  });
