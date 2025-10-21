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

export const commonResponseSchemas = [metaResponse];
