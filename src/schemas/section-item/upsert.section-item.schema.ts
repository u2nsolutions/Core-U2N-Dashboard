import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const upsertSectionItem = {
  tags: [TAGS.sectionItem],
  summary: 'Create or update a Section Item',
  headers: { $ref: 'request-headers#' },
  body: {
    type: 'object',
    required: ['key'],
    additionalProperties: false,
    properties: {
      section_uid: { type: 'string', format: 'uuid' },
      key: { type: 'string' },
      title: { type: 'string' },
      subtitle: { type: 'string', nullable: true, default: null },
      widget: { type: 'object', nullable: true, default: null },
    },
  },
  response: { 201: { $ref: 'section-item-response#' }, ...errorSchemas },
};

export default upsertSectionItem;
