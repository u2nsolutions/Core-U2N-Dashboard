import { FastifyInstance } from 'fastify';

import { sectionHandler } from '../handlers';
import { sectionSchemas } from '../schemas';

const sectionRoutes = async (fastify: FastifyInstance) => {
  const handlers = sectionHandler(fastify);

  fastify.route({
    method: 'POST',
    url: '/sections',
    schema: sectionSchemas.upsertSectionSchema,
    handler: handlers.upsertSectionHandler,
  });

  fastify.route({
    method: 'GET',
    url: '/sections',
    schema: sectionSchemas.getSectionsSchema,
    handler: handlers.getSectionsHandler,
  });

  fastify.route({
    method: 'GET',
    url: '/sections/:id',
    schema: sectionSchemas.getSectionSchema,
    handler: handlers.getSectionHandler,
  });

  fastify.route({
    method: 'DELETE',
    url: '/sections/:id',
    schema: sectionSchemas.deleteSectionSchema,
    handler: handlers.deleteSectionHandler,
  });
};

export default sectionRoutes;
