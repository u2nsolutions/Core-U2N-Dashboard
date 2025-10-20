import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const deleteFile = {
  tags: [TAGS.supabaseBucketFiles],
  summary: 'Delete files from a Supabase storage bucket',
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
  body: {
    type: 'object',
    required: ['paths'],
    additionalProperties: false,
    properties: {
      paths: {
        type: 'array',
        items: { type: 'string' },
        description: 'Array of file paths to delete',
      },
    },
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              id: { type: 'string' },
              updated_at: { type: 'string' },
              created_at: { type: 'string' },
              last_accessed_at: { type: 'string' },
              metadata: { type: 'object' },
            },
          },
        },
        error: { type: 'null' },
      },
    },
    ...errorSchemas,
  },
};

export default deleteFile;
