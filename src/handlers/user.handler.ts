import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';

import { userService } from '../services';
import { IUserBody } from '../types';

const userHandler = (fastify: FastifyInstance) => {
  const { createUser, getUsers } = userService(fastify);

  async function createUserHandler(request: FastifyRequest, reply: FastifyReply) {
    const { body, logTrace } = request;

    const response = await createUser({ body: body as IUserBody, logTrace });

    return reply.code(201).send(response);
  }

  async function getUsersHandler(request: FastifyRequest, reply: FastifyReply) {
    const { logTrace } = request;

    const response = await getUsers({ logTrace });

    return reply.code(200).send(response);
  }

  return { createUserHandler, getUsersHandler };
};

export default userHandler;
