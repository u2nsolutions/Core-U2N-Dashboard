import { FastifyInstance } from 'fastify';

import { SectionNotFoundError } from '../error/domain/errors';
import { sectionItemRepository, sectionRepository } from '../repository';
import {
  ICreateSectionItemParams,
  IDeleteSectionItemParams,
  IGetSectionItemParams,
  IGetSectionItemsParams,
} from '../types/section-item';

const sectionItemService = (fastify: FastifyInstance) => {
  const { upsertSectionItem, getSectionItems, getSectionItem, deleteSectionItem } =
    sectionItemRepository(fastify);

  const { getSection } = sectionRepository(fastify);

  async function createOrUpdateSectionItem(input: ICreateSectionItemParams) {
    try {
      const { body, logTrace } = input;

      const { prisma } = fastify;

      const section = await getSection.call(prisma, {
        section_uid: body.section_uid,
        logTrace,
      });

      if (!section) throw SectionNotFoundError();

      return upsertSectionItem.call(prisma, { body, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function getAllSectionItems(input: IGetSectionItemsParams) {
    try {
      const { logTrace, query } = input;

      const { prisma } = fastify;

      return getSectionItems.call(prisma, { logTrace, query });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function getSectionItemById(input: IGetSectionItemParams) {
    try {
      const { section_item_uid, logTrace } = input;

      const { prisma } = fastify;

      return getSectionItem.call(prisma, { section_item_uid, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function deleteSectionItemById(input: IDeleteSectionItemParams) {
    try {
      const { section_item_uid, logTrace } = input;

      const { prisma } = fastify;

      return deleteSectionItem.call(prisma, { section_item_uid, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  return {
    createOrUpdateSectionItem,
    getAllSectionItems,
    getSectionItemById,
    deleteSectionItemById,
  };
};

export default sectionItemService;
