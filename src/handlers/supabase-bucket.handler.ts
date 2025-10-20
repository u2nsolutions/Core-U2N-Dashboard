import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';

import { supabaseBucketService } from '../services';
import { ICreateBucketParams } from '../types';

const supabaseBucketHandler = (fastify: FastifyInstance) => {
  const { createBucket, getBuckets, getBucket, updateBucket, deleteBucket } =
    supabaseBucketService(fastify);

  async function createBucketHandler(request: FastifyRequest, reply: FastifyReply) {
    const { body } = request;

    const response = await createBucket({
      ...(body as ICreateBucketParams),
    });

    return reply.code(StatusCodes.CREATED).send(response);
  }

  async function getBucketsHandler(request: FastifyRequest, reply: FastifyReply) {
    const response = await getBuckets();

    return reply.code(StatusCodes.OK).send(response);
  }

  async function getBucketHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params } = request;
    const { id } = params as { id: string };

    const response = await getBucket(id);

    return reply.code(StatusCodes.OK).send(response);
  }

  async function updateBucketHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, body } = request;
    const { id } = params as { id: string };

    const response = await updateBucket(id, body as any);

    return reply.code(StatusCodes.OK).send(response);
  }

  async function deleteBucketHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params } = request;
    const { id } = params as { id: string };

    const response = await deleteBucket(id);

    return reply.code(StatusCodes.OK).send(response);
  }

  return {
    createBucketHandler,
    getBucketsHandler,
    getBucketHandler,
    updateBucketHandler,
    deleteBucketHandler,
  };
};

export default supabaseBucketHandler;
