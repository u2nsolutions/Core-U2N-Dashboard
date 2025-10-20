import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const createBucket = {
  tags: [TAGS.supabaseBucket],
  summary: 'Create a new Supabase storage bucket',
  headers: { $ref: 'request-headers#' },
  body: {
    type: 'object',
    required: ['id', 'options'],
    additionalProperties: false,
    properties: {
      id: {
        type: 'string',
        description: 'Unique identifier for the bucket',
      },
      options: {
        type: 'object',
        required: ['public'],
        additionalProperties: false,
        properties: {
          public: {
            type: 'boolean',
            description: 'Whether the bucket is public or private',
          },
          fileSizeLimit: {
            anyOf: [{ type: 'number' }, { type: 'string' }, { type: 'null' }],
            description: 'Maximum file size limit for the bucket',
          },
          allowedMimeTypes: {
            anyOf: [
              {
                type: 'array',
                items: { type: 'string' },
              },
              { type: 'null' },
            ],
            description: 'Array of allowed MIME types',
          },
          type: {
            type: 'string',
            enum: ['STANDARD', 'ANALYTICS'],
            description: 'Bucket type',
          },
        },
      },
    },
  },
  response: {
    201: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            name: { type: 'string' },
          },
        },
        error: {
          anyOf: [{ type: 'null' }],
        },
      },
    },
    ...errorSchemas,
  },
};

export default createBucket;
