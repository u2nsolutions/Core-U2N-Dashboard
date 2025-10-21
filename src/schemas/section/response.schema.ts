const sectionResponseSchema = {
  $id: 'section-response',
  type: 'object',
  properties: {
    section_uid: { type: 'string', format: 'uuid' },
    key: { type: 'string' },
    title: { type: 'string' },
    items: { type: 'array', items: { $ref: 'section-item-response#' } },
    widget: { type: 'object', nullable: true, default: null, additionalProperties: true },
    created_at: { type: 'string', format: 'date-time' },
    updated_at: { type: 'string', format: 'date-time' },
  },
  additionalProperties: false,
} as const;

const sectionListResponseSchema = {
  $id: 'section-list-response',
  type: 'object',
  properties: {
    data: {
      type: 'array',
      items: { $ref: 'section-response#' },
    },
    meta: { $ref: 'meta-response#' },
  },
  additionalProperties: false,
} as const;

export { sectionListResponseSchema, sectionResponseSchema };
