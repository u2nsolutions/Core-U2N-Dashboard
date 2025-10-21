import { PrismaClient } from '@u2nsolutions/prisma-orm';
import { FastifyInstance } from 'fastify';
import { v5 as uuidv5 } from 'uuid';

import { SUCCESS_RESPONSE, UUID_NAMESPACE } from '../constants/constants';
import { ISectionResponse } from '../models/section.model';
import { IPaginationResult } from '../types/pagination';
import {
  ICreateSectionParams,
  IDeleteSectionParams,
  IGetSectionParams,
  IGetSectionsParams,
} from '../types/section';
import { logQuery } from '../utils/helper';

const sectionRepository = (fastify: FastifyInstance) => {
  async function upsertSection(this: PrismaClient, input: ICreateSectionParams) {
    const { body, logTrace } = input;

    const { key, ...rest } = body;

    const section_uid = uuidv5(key, UUID_NAMESPACE);

    const query = this.section.upsert({
      where: { section_uid },
      create: { section_uid, ...body },
      update: { ...rest },
    });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section - Create or Update',
      prisma: this,
    });

    return await query;
  }

  async function getSections(
    this: PrismaClient,
    input: IGetSectionsParams
  ): Promise<IPaginationResult<ISectionResponse>> {
    const { logTrace, query } = input;

    const { page = 1, limit = 10 } = query;

    const skip = (page - 1) * limit;

    const [data, total] = await this.$transaction([
      this.section.findMany({
        orderBy: { created_at: 'asc' },
        skip,
        take: limit,
        include: { items: true },
      }),
      this.section.count(),
    ]);

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section - Get All',
      prisma: this,
    });

    const paginatedResponse: IPaginationResult<ISectionResponse> = {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };

    return paginatedResponse;
  }

  async function getSection(this: PrismaClient, input: IGetSectionParams) {
    const { section_uid, logTrace } = input;

    const query = this.section.findUnique({
      where: { section_uid },
      include: { items: true },
    });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section - Get',
      prisma: this,
    });

    return await query;
  }

  async function deleteSection(this: PrismaClient, input: IDeleteSectionParams) {
    const { section_uid, logTrace } = input;

    const query = this.section.delete({ where: { section_uid } });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section - Delete',
      prisma: this,
    });

    await query;

    return SUCCESS_RESPONSE;
  }

  return { upsertSection, getSections, getSection, deleteSection };
};

export default sectionRepository;
