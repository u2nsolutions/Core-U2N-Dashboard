import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getBuckets = {
  tags: [TAGS.supabaseBucket],
  summary: 'Get all Supabase storage buckets',
  headers: { $ref: 'request-headers#' },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: 'bucket-response#' },
        },
        error: { type: 'null' },
      },
    },
    ...errorSchemas,
  },
};

export default getBuckets;
