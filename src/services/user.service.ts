import { FastifyInstance } from 'fastify';

import { userRepository } from '../repository';
import { ICreateUserParams, IGetUsersParams } from '../types';

const userService = (fastify: FastifyInstance) => {
  const { createUser, getUsers } = userRepository(fastify);

  async function createUserService(input: ICreateUserParams) {
    const { body, logTrace } = input;

    const { prisma } = fastify;

    return createUser.call(prisma, { body, logTrace });
  }

  async function getUsersService(input: IGetUsersParams) {
    const { logTrace } = input;

    const { prisma } = fastify;

    return getUsers.call(prisma, { logTrace });
  }

  return { createUser: createUserService, getUsers: getUsersService };
};

export default userService;
