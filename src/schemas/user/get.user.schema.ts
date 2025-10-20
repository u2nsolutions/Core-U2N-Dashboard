import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getUser = {
  tags: [TAGS.user],
  summary: 'This API is to get a User List',
  headers: { $ref: 'request-headers#' },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number' },
              name: { type: 'string' },
              email: { type: 'string' },
              createdAt: { type: 'string' },
              updatedAt: { type: 'string' },
            },
          },
        },
      },
    },
    ...errorSchemas,
  },
};

export default getUser;
