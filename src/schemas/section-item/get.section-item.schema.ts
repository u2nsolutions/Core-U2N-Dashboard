import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getSectionItem = {
  tags: [TAGS.sectionItem],
  summary: 'Get a Section Item by id',
  headers: { $ref: 'request-headers#' },
  params: {
    type: 'object',
    required: ['id'],
    properties: { id: { type: 'string' } },
  },
  response: { 200: { $ref: 'section-item-response#' }, ...errorSchemas },
};

export default getSectionItem;
