export const metaResponse = {
  $id: 'meta-response',
  type: 'object',
  properties: {
    total: { type: 'integer' },
    page: { type: 'integer' },
    limit: { type: 'integer' },
    totalPages: { type: 'integer' },
  },
  required: ['total', 'page', 'limit', 'totalPages'],
  additionalProperties: false,
} as const;

export const bucketResponseSchema = {
  $id: 'bucket-response',
  type: 'object',
  properties: {
    id: { type: 'string' },
    type: { type: 'string', enum: ['STANDARD', 'ANALYTICS'], nullable: true },
    name: { type: 'string' },
    owner: { type: 'string' },
    public: { type: 'boolean' },
    file_size_limit: { type: 'number', nullable: true },
    allowed_mime_types: {
      type: 'array',
      items: { type: 'string' },
      nullable: true,
    },
    created_at: { type: 'string' },
    updated_at: { type: 'string' },
  },
  additionalProperties: false,
} as const;

export const commonResponseSchemas = [metaResponse, bucketResponseSchema];
