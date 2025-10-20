import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getSignedUrlSchema = {
  tags: [TAGS.supabaseBucketFiles],
  summary: 'Get a signed URL for a file in a Supabase storage bucket',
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
      expiresIn: {
        type: 'number',
        description: 'Expiration time in seconds (default: 3600)',
        minimum: 1,
        maximum: 86400,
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
            signedUrl: { type: 'string' },
          },
        },
        error: { type: 'null' },
      },
      ...errorSchemas,
    },
  },
};

export default getSignedUrlSchema;
