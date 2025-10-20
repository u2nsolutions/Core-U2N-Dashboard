import { FastifyInstance } from 'fastify';

import {
  IBucketResponse,
  ICreateBucketParams,
  ICreateBucketResponse,
  IDeleteBucketResponse,
  IUpdateBucketOptions,
  IUpdateBucketResponse,
} from '../types';

const supabaseBucketService = (fastify: FastifyInstance) => {
  async function createBucketService(
    input: ICreateBucketParams
  ): Promise<ICreateBucketResponse> {
    try {
      return await fastify.createBucket(input);
    } catch (error: any) {
      fastify.log.error({ bucketId: input.id, error }, 'Failed to create bucket');
      throw error;
    }
  }

  async function getBucketsService(): Promise<IBucketResponse> {
    try {
      return await fastify.getBuckets();
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to fetch buckets');
      throw error;
    }
  }

  async function getBucketService(id: string): Promise<IBucketResponse> {
    try {
      return await fastify.getBucket(id);
    } catch (error: any) {
      fastify.log.error({ bucketId: id, error }, 'Failed to fetch bucket');
      throw error;
    }
  }

  async function updateBucketService(
    id: string,
    options: IUpdateBucketOptions
  ): Promise<IUpdateBucketResponse> {
    try {
      return await fastify.updateBucket(id, options);
    } catch (error: any) {
      fastify.log.error({ bucketId: id, error }, 'Failed to update bucket');
      throw error;
    }
  }

  async function deleteBucketService(id: string): Promise<IDeleteBucketResponse> {
    try {
      return await fastify.deleteBucket(id);
    } catch (error: any) {
      fastify.log.error({ bucketId: id, error }, 'Failed to delete bucket');
      throw error;
    }
  }

  return {
    createBucket: createBucketService,
    getBuckets: getBucketsService,
    getBucket: getBucketService,
    updateBucket: updateBucketService,
    deleteBucket: deleteBucketService,
  };
};

export default supabaseBucketService;
