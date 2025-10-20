import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const deleteBucket = {
  tags: [TAGS.supabaseBucket],
  summary: 'Delete a Supabase storage bucket',
  headers: { $ref: 'request-headers#' },
  params: {
    type: 'object',
    required: ['id'],
    additionalProperties: false,
    properties: {
      id: {
        type: 'string',
        description: 'Bucket ID',
      },
    },
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          anyOf: [
            { type: 'null' },
            { type: 'object', properties: { message: { type: 'string' } } },
          ],
        },
        error: { type: 'null' },
      },
    },
    ...errorSchemas,
  },
};

export default deleteBucket;
