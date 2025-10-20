import { PrismaClient } from '@prisma/client';
import { FastifyInstance } from 'fastify';

import { ICreateUserParams, IGetUsersParams } from '../types';
import { logQuery } from '../utils/helper';

const userRepository = (fastify: FastifyInstance) => {
  async function createUser(this: PrismaClient, { body, logTrace }: ICreateUserParams) {
    const query = this.user.create({ data: body, omit: { id: true } });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Users - Create User',
      prisma: this,
    });

    return await query;
  }

  async function getUsers(this: PrismaClient, { logTrace }: IGetUsersParams) {
    const query = this.user.findMany({ omit: { id: true } });

    logQuery({
      logger: fastify.log,
      logTrace,
      context: 'Users - Get Users',
      prisma: this,
    });

    return await query;
  }

  return { createUser, getUsers };
};

export default userRepository;
