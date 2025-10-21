import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';

import { sectionService } from '../services';
import { IPaginationOptions } from '../types/pagination';
import { ISectionBody } from '../types/section';

const sectionHandler = (fastify: FastifyInstance) => {
  const { createOrUpdateSection, getAllSections, getSectionById, deleteSectionById } =
    sectionService(fastify);
  async function upsertSectionHandler(request: FastifyRequest, reply: FastifyReply) {
    const { body, logTrace } = request;

    const response = await createOrUpdateSection({
      body: body as ISectionBody,
      logTrace,
    });

    return reply.code(StatusCodes.CREATED).send(response);
  }

  async function getSectionsHandler(request: FastifyRequest, reply: FastifyReply) {
    const { logTrace, query } = request;

    const response = await getAllSections({
      logTrace,
      query: query as IPaginationOptions,
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function getSectionHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, logTrace } = request;

    const { id } = params as { id: string };

    const response = await getSectionById({ section_uid: id, logTrace });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function deleteSectionHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, logTrace } = request;

    const { id } = params as { id: string };

    const response = await deleteSectionById({ section_uid: id, logTrace });

    return reply.code(StatusCodes.NO_CONTENT).send(response);
  }

  return {
    upsertSectionHandler,
    getSectionsHandler,
    getSectionHandler,
    deleteSectionHandler,
  };
};

export default sectionHandler;
