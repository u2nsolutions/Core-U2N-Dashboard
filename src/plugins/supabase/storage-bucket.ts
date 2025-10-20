import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

import {
  IBucketResponse,
  ICreateBucketParams,
  ICreateBucketResponse,
  IDeleteBucketResponse,
  IUpdateBucketOptions,
  IUpdateBucketResponse,
} from '../../types';

export const createBucket = async (
  fastify: FastifyInstance,
  input: ICreateBucketParams
): Promise<ICreateBucketResponse> => {
  try {
    const { id, options } = input;

    const { data, error } = await fastify.supabaseAdmin.storage.createBucket(id, options);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in createBucket`);
    throw err;
  }
};

export const getBuckets = async (fastify: FastifyInstance): Promise<IBucketResponse> => {
  try {
    const { data, error } = await fastify.supabaseAdmin.storage.listBuckets();

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in getBuckets`);
    throw err;
  }
};

export const getBucket = async (
  fastify: FastifyInstance,
  id: string
): Promise<IBucketResponse> => {
  try {
    const { data, error } = await fastify.supabaseAdmin.storage.getBucket(id);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in getBucket`);
    throw err;
  }
};

export const updateBucket = async (
  fastify: FastifyInstance,
  id: string,
  options: IUpdateBucketOptions
): Promise<IUpdateBucketResponse> => {
  try {
    const { data, error } = await fastify.supabaseAdmin.storage.updateBucket(id, options);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in updateBucket`);
    throw err;
  }
};

export const deleteBucket = async (
  fastify: FastifyInstance,
  id: string
): Promise<IDeleteBucketResponse> => {
  try {
    const { data, error } = await fastify.supabaseAdmin.storage.deleteBucket(id);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in deleteBucket`);
    throw err;
  }
};

const supabaseStoragePlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('getBuckets', async () => getBuckets(fastify));
  fastify.decorate('getBucket', async (id: string) => getBucket(fastify, id));
  fastify.decorate('deleteBucket', async (id: string) => deleteBucket(fastify, id));
  fastify.decorate('createBucket', async (input: ICreateBucketParams) =>
    createBucket(fastify, input)
  );
  fastify.decorate('updateBucket', async (id: string, options: IUpdateBucketOptions) =>
    updateBucket(fastify, id, options)
  );
};

export default fastifyPlugin(supabaseStoragePlugin);
