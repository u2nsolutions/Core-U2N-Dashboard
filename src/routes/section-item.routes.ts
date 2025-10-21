import { FastifyInstance } from 'fastify';

import { sectionItemHandler } from '../handlers';
import { sectionItemSchemas } from '../schemas';

const sectionItemRoutes = async (fastify: FastifyInstance) => {
  const handlers = sectionItemHandler(fastify);

  fastify.route({
    method: 'POST',
    url: '/section-items',
    schema: sectionItemSchemas.upsertSectionItemSchema,
    handler: handlers.upsertSectionItemHandler,
  });

  fastify.route({
    method: 'GET',
    url: '/section-items',
    schema: sectionItemSchemas.getSectionItemsSchema,
    handler: handlers.getSectionItemsHandler,
  });

  fastify.route({
    method: 'GET',
    url: '/section-items/:id',
    schema: sectionItemSchemas.getSectionItemSchema,
    handler: handlers.getSectionItemHandler,
  });

  fastify.route({
    method: 'DELETE',
    url: '/section-items/:id',
    schema: sectionItemSchemas.deleteSectionItemSchema,
    handler: handlers.deleteSectionItemHandler,
  });
};

export default sectionItemRoutes;
