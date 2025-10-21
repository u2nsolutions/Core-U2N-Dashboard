import { PrismaClient } from '@u2nsolutions/prisma-orm';
import { FastifyInstance } from 'fastify';
import { v5 as uuidv5 } from 'uuid';

import { SUCCESS_RESPONSE, UUID_NAMESPACE } from '../constants/constants';
import { ISectionItemResponse } from '../models/section-item.model';
import { IPaginationResult } from '../types/pagination';
import {
  ICreateSectionItemParams,
  IDeleteSectionItemParams,
  IGetSectionItemParams,
  IGetSectionItemsParams,
} from '../types/section-item';
import { logQuery } from '../utils/helper';

const sectionItemRepository = (fastify: FastifyInstance) => {
  async function upsertSectionItem(this: PrismaClient, input: ICreateSectionItemParams) {
    const { body, logTrace } = input;

    const { key, ...rest } = body;

    const section_item_uid = uuidv5(key, UUID_NAMESPACE);

    const query = this.sectionItem.upsert({
      where: { section_item_uid },
      create: { section_item_uid, ...body },
      update: { ...rest },
    });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section Item - Create or Update',
      prisma: this,
    });

    return await query;
  }

  async function getSectionItems(
    this: PrismaClient,
    input: IGetSectionItemsParams
  ): Promise<IPaginationResult<ISectionItemResponse>> {
    const { logTrace, query } = input;

    const { page = 1, limit = 10 } = query;

    const skip = (page - 1) * limit;

    const [data, total] = await this.$transaction([
      this.sectionItem.findMany({
        orderBy: { created_at: 'asc' },
        skip,
        take: limit,
        include: { section: true },
      }),
      this.sectionItem.count(),
    ]);

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section Item - Get All',
      prisma: this,
    });

    const paginatedResponse: IPaginationResult<ISectionItemResponse> = {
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

  async function getSectionItem(this: PrismaClient, input: IGetSectionItemParams) {
    const { section_item_uid, logTrace } = input;

    const query = this.sectionItem.findUnique({
      where: { section_item_uid },
      include: { section: true },
    });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section Item - Get',
      prisma: this,
    });
    return await query;
  }

  async function deleteSectionItem(this: PrismaClient, input: IDeleteSectionItemParams) {
    const { section_item_uid, logTrace } = input;

    const query = this.sectionItem.delete({ where: { section_item_uid } });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Section Item - Delete',
      prisma: this,
    });

    await query;

    return SUCCESS_RESPONSE;
  }

  return {
    upsertSectionItem,
    getSectionItems,
    getSectionItem,
    deleteSectionItem,
  };
};
export default sectionItemRepository;
