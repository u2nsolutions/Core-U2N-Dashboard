import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const uploadFileSchema = {
  tags: [TAGS.supabaseBucketFiles],
  summary: 'Upload a file to a Supabase storage bucket',
  consumes: ['multipart/form-data'],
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
  body: {
    type: 'object',
    required: ['file'],
    properties: {
      file: { isFile: true },
    },
  },
  response: {
    201: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            path: { type: 'string' },
            fullPath: { type: 'string' },
          },
        },
        error: { type: 'null' },
      },
      ...errorSchemas,
    },
  },
};

export default uploadFileSchema;
