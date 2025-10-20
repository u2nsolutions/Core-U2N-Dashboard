import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getPublicUrlSchema = {
  tags: [TAGS.supabaseBucketFiles],
  summary: 'Get a public URL for a file in a Supabase storage bucket (no expiration)',
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'string', description: 'Bucket name (Supabase Storage bucket)' },
    },
  },
  querystring: {
    type: 'object',
    required: ['path'],
    properties: {
      path: {
        type: 'string',
        description: 'File path',
      },
    },
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            publicUrl: { type: 'string' },
          },
        },
      },
      ...errorSchemas,
    },
  },
};

export default getPublicUrlSchema;
