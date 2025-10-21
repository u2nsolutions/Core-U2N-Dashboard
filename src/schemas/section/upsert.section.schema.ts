import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const upsertSection = {
  tags: [TAGS.section],
  summary: 'Create or update a Section',
  headers: { $ref: 'request-headers#' },
  body: {
    type: 'object',
    required: ['key'],
    additionalProperties: false,
    properties: {
      key: { type: 'string' },
      title: { type: 'string' },
      widget: { type: 'object', nullable: true, default: null },
    },
  },
  response: {
    201: { $ref: 'section-response#' },
    ...errorSchemas,
  },
};

export default upsertSection;
