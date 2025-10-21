import { errorSchemas } from '../shared/error.schema';
import { TAGS } from '../tags';

const deleteSection = {
  tags: [TAGS.section],
  summary: 'Delete a Section by id',
  headers: { $ref: 'request-headers#' },
  params: {
    type: 'object',
    required: ['id'],
    properties: { id: { type: 'string' } },
  },

  response: {
    204: { type: 'object', properties: { success: { type: 'boolean' } } },
    ...errorSchemas,
  },
};

export default deleteSection;
