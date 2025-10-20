import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const downloadFile = {
  tags: [TAGS.supabaseBucketFiles],
  summary: 'Download a file from a Supabase storage bucket',
  headers: { $ref: 'request-headers#' },
  params: {
    type: 'object',
    required: ['id', 'path'],
    additionalProperties: false,
    properties: {
      id: {
        type: 'string',
        description: 'Bucket ID',
      },
      path: {
        type: 'string',
        description: 'File path within the bucket',
      },
    },
  },
  querystring: {
    type: 'object',
    additionalProperties: false,
    properties: {
      transform: {
        type: 'object',
        additionalProperties: false,
        properties: {
          width: { type: 'number' },
          height: { type: 'number' },
          resize: {
            type: 'string',
            enum: ['contain', 'cover', 'fill'],
          },
          quality: { type: 'number' },
          format: {
            type: 'string',
            enum: ['origin', 'avif', 'webp', 'jpeg', 'png'],
          },
        },
      },
    },
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'string',
          description: 'File content as base64 string',
        },
        error: { type: 'null' },
      },
    },
    ...errorSchemas,
  },
};

export default downloadFile;
