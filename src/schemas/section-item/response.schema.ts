const sectionItemResponseSchema = {
  $id: 'section-item-response',
  type: 'object',
  properties: {
    section_item_uid: { type: 'string', format: 'uuid' },
    key: { type: 'string' },
    title: { type: 'string' },
    subtitle: { type: 'string' },
    widget: { type: 'object', nullable: true, default: null, additionalProperties: true },
    section_uid: { type: 'string', format: 'uuid' },
    created_at: { type: 'string', format: 'date-time' },
    updated_at: { type: 'string', format: 'date-time' },
  },
  additionalProperties: false,
} as const;

const sectionItemListResponseSchema = {
  $id: 'section-item-list-response',
  type: 'object',
  properties: {
    data: {
      type: 'array',
      items: { $ref: 'section-item-response#' },
    },
    meta: { $ref: 'meta-response#' },
  },
  required: ['data', 'meta'],
  additionalProperties: false,
} as const;

export { sectionItemListResponseSchema, sectionItemResponseSchema };
