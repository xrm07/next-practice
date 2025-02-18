jest.mock('./src/lib/db', () => {
  return {
    __esModule: true,
    db: jestPrisma.client,
  };
});
