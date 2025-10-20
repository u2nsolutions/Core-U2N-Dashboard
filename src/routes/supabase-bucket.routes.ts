import { FastifyInstance } from 'fastify';

import { supabaseBucketHandler } from '../handlers';
import { supabaseBucketSchemas } from '../schemas';

const supabaseBucketRoutes = async (fastify: FastifyInstance) => {
  const bucketHandlers = supabaseBucketHandler(fastify);

  // Create bucket
  fastify.route({
    method: 'POST',
    url: '/buckets',
    schema: supabaseBucketSchemas.createBucketSchema,
    handler: bucketHandlers.createBucketHandler,
  });

  // Get all buckets
  fastify.route({
    method: 'GET',
    url: '/buckets',
    schema: supabaseBucketSchemas.getBucketsSchema,
    handler: bucketHandlers.getBucketsHandler,
  });

  // Get specific bucket
  fastify.route({
    method: 'GET',
    url: '/buckets/:id',
    schema: supabaseBucketSchemas.getBucketSchema,
    handler: bucketHandlers.getBucketHandler,
  });

  // Update bucket
  fastify.route({
    method: 'PUT',
    url: '/buckets/:id',
    schema: supabaseBucketSchemas.updateBucketSchema,
    handler: bucketHandlers.updateBucketHandler,
  });

  // Delete bucket
  fastify.route({
    method: 'DELETE',
    url: '/buckets/:id',
    schema: supabaseBucketSchemas.deleteBucketSchema,
    handler: bucketHandlers.deleteBucketHandler,
  });
};

export default supabaseBucketRoutes;
