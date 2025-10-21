import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';

import { sectionItemService } from '../services';
import { IPaginationOptions } from '../types/pagination';
import { ISectionItemBody } from '../types/section-item';

const sectionItemHandler = (fastify: FastifyInstance) => {
  const {
    createOrUpdateSectionItem,
    getAllSectionItems,
    getSectionItemById,
    deleteSectionItemById,
  } = sectionItemService(fastify);

  async function upsertSectionItemHandler(request: FastifyRequest, reply: FastifyReply) {
    const { body, logTrace } = request;

    const response = await createOrUpdateSectionItem({
      body: body as ISectionItemBody,
      logTrace,
    });

    return reply.code(StatusCodes.CREATED).send(response);
  }

  async function getSectionItemsHandler(request: FastifyRequest, reply: FastifyReply) {
    const { logTrace, query } = request;

    const response = await getAllSectionItems({
      logTrace,
      query: query as IPaginationOptions,
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function getSectionItemHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, logTrace } = request;

    const { id } = params as { id: string };

    const response = await getSectionItemById({ section_item_uid: id, logTrace });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function deleteSectionItemHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, logTrace } = request;

    const { id } = params as { id: string };

    const response = await deleteSectionItemById({ section_item_uid: id, logTrace });

    return reply.code(StatusCodes.NO_CONTENT).send(response);
  }

  return {
    upsertSectionItemHandler,
    getSectionItemsHandler,
    getSectionItemHandler,
    deleteSectionItemHandler,
  };
};

export default sectionItemHandler;
