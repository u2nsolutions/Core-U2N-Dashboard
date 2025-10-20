import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const createUser = {
  tags: [TAGS.user],
  summary: 'This API is to create a user',
  headers: { $ref: 'request-headers#' },
  body: {
    type: 'object',
    required: ['name', 'email'],
    additionalProperties: false,
    properties: {
      name: { type: 'string' },
      email: { type: 'string' },
    },
  },
  response: {
    // 201: { $ref: 'get-user-info#' },
    ...errorSchemas,
  },
};

export default createUser;
