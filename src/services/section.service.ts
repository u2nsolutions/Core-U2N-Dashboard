import { FastifyInstance } from 'fastify';

import { sectionRepository } from '../repository';
import {
  ICreateSectionParams,
  IDeleteSectionParams,
  IGetSectionParams,
  IGetSectionsParams,
} from '../types/section';

const sectionService = (fastify: FastifyInstance) => {
  const { upsertSection, getSections, getSection, deleteSection } =
    sectionRepository(fastify);

  async function createOrUpdateSection(input: ICreateSectionParams) {
    try {
      const { body, logTrace } = input;

      const { prisma } = fastify;

      return upsertSection.call(prisma, { body, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function getAllSections(input: IGetSectionsParams) {
    try {
      const { logTrace, query } = input;

      const { prisma } = fastify;

      return getSections.call(prisma, { logTrace, query });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function getSectionById(input: IGetSectionParams) {
    try {
      const { section_uid, logTrace } = input;

      const { prisma } = fastify;

      return getSection.call(prisma, { section_uid, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  async function deleteSectionById(input: IDeleteSectionParams) {
    try {
      const { section_uid, logTrace } = input;

      const { prisma } = fastify;

      return deleteSection.call(prisma, { section_uid, logTrace });
    } catch (error) {
      fastify.log.error(error);
      throw error;
    }
  }

  return { createOrUpdateSection, getAllSections, getSectionById, deleteSectionById };
};

export default sectionService;
