import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getSectionItems = {
  tags: [TAGS.sectionItem],
  summary: 'Get all Section Items with pagination',
  headers: { $ref: 'request-headers#' },
  querystring: {
    type: 'object',
    properties: {
      page: { type: 'integer', minimum: 1, default: 1 },
      limit: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
    },
    additionalProperties: false,
  },
  response: { 200: { $ref: 'section-item-list-response#' }, ...errorSchemas },
};

export default getSectionItems;
