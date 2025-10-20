import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getBucket = {
  tags: [TAGS.supabaseBucket],
  summary: 'Get a specific Supabase storage bucket by ID',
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
        data: { $ref: 'bucket-response#' },
        error: { type: 'null' },
      },
    },
    ...errorSchemas,
  },
};

export default getBucket;
