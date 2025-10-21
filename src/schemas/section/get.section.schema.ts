import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const getSection = {
  tags: [TAGS.section],
  summary: 'Get a Section by id',
  headers: { $ref: 'request-headers#' },
  params: {
    type: 'object',
    required: ['id'],
    properties: { id: { type: 'string' } },
  },
  response: {
    200: { $ref: 'section-response#' },
    ...errorSchemas,
  },
};

export default getSection;
