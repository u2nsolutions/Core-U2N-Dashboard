import { TAGS } from '../tags';

const updateBucket = {
  tags: [TAGS.supabaseBucket],
  summary: 'Update a Supabase storage bucket',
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
    },
  },
  // response: {
  //   200: {
  //     type: 'object',
  //     properties: {
  //       data: {
  //         type: 'object',
  //         properties: {
  //           message: { type: 'string' },
  //         },
  //       },
  //       error: { type: 'null' },
  //     },
  //   },
  //   ...errorSchemas,
  // },
};

export default updateBucket;
