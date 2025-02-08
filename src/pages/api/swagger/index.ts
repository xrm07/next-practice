import { swaggerUI } from '@hono/swagger-ui';
import { Hono } from 'hono';
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API',
      version: '1.0.0',
      description: 'ブログ記事を管理するためのAPI',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'ローカル開発環境',
      },
    ],
    paths: {
      '/blogs': {
        get: {
          summary: 'すべてのブログを取得(新しい順)',
          responses: {
            200: {
              description: 'ブログの一覧',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      blogs: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            id: { example: 'id', type: 'string' },
                            title: { example: 'タイトル', type: 'string' },
                            author: {
                              type: 'object',
                              properties: {
                                name: { example: 'ユーザ名', type: 'string' },
                                image: {
                                  example: 'ユーザ画像URL',
                                  type: 'string',
                                },
                              },
                            },
                            createdAt: { type: 'string' },
                            updatedAt: { type: 'string' },
                          },
                        },
                      },
                      total: { example: 10, type: 'number' },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          summary: '新しいブログを作成',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    title: {
                      example: '記事タイトル',
                      pattern: '.*\\S.*',
                      required: true,
                      type: 'string',
                    },
                    content: {
                      example: '記事内容',
                      pattern: '.*\\S.*',
                      required: true,
                      type: 'string',
                    },
                  },
                },
              },
            },
          },
          responses: {
            201: {
              description: '新しいブログを作成',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      id: { example: 'id', type: 'string' },
                      title: { example: 'タイトル', type: 'string' },
                      content: { example: '内容', type: 'string' },
                      author: {
                        type: 'object',
                        properties: {
                          name: { example: 'ユーザ名', type: 'string' },
                          image: { example: 'ユーザ画像URL', type: 'string' },
                        },
                      },
                      createdAt: { type: 'string' },
                      updatedAt: { type: 'string' },
                    },
                  },
                },
              },
            },
            400: {
              description:
                'title, contentが空白文字の場合やパラメータが不正な場合',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string',
                        example: 'paramsが正しくありません',
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      '/blogs/{id}': {
        get: {
          summary: '指定されたIDのブログを取得',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: '取得するブログのID',
              schema: {
                type: 'string',
              },
            },
          ],
          responses: {
            200: {
              description: '指定されたIDのブログ',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      id: { example: 'id', type: 'string' },
                      title: { example: 'タイトル', type: 'string' },
                      content: { example: '内容', type: 'string' },
                      author: {
                        type: 'object',
                        properties: {
                          name: { example: 'ユーザ名', type: 'string' },
                          image: { example: 'ユーザ画像URL', type: 'string' },
                        },
                      },
                      createdAt: { type: 'string' },
                      updatedAt: { type: 'string' },
                    },
                  },
                },
              },
            },
            404: {
              description: '指定されたIDのブログが見つからない場合',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string',
                        example: 'ブログが見つかりません',
                      },
                    },
                  },
                },
              },
            },
          },
        },

        patch: {
          summary: '指定されたIDのブログを更新',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: '更新するブログのID',
              schema: {
                type: 'string',
              },
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    content: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: 'ブログの更新',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      id: { example: 'id', type: 'string' },
                      title: { example: 'タイトル', type: 'string' },
                      content: { example: '内容', type: 'string' },
                      author: {
                        type: 'object',
                        properties: {
                          name: { example: 'ユーザ名', type: 'string' },
                          image: { example: 'ユーザ画像URL', type: 'string' },
                        },
                      },
                      createdAt: { type: 'string' },
                      updatedAt: { type: 'string' },
                    },
                  },
                },
              },
            },
            404: {
              description: '指定されたIDのブログが見つからない場合',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string',
                        example: 'ブログが見つかりません',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        delete: {
          summary: '指定されたIDのブログを削除',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: '削除するブログのID',
              schema: {
                type: 'string',
              },
            },
          ],
          responses: {
            204: {
              description: 'ブログの削除',
            },
            404: {
              description: '指定されたIDのブログが見つからない場合',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      error: {
                        type: 'string',
                        example: 'ブログが見つかりません',
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: [],
});

export const swagger = new Hono()
  .get('/ui', swaggerUI({ url: '/api/swagger/doc' }))
  .get('/doc', (c) => {
    return c.json(swaggerSpec);
  });
