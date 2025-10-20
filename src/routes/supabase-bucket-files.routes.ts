import { FastifyInstance } from 'fastify';

import { supabaseBucketFilesHandler } from '../handlers';
import { supabaseBucketFilesSchemas } from '../schemas';

const supabaseBucketFilesRoutes = async (fastify: FastifyInstance) => {
  const bucketFilesHandlers = supabaseBucketFilesHandler(fastify);

  // Upload file to bucket
  fastify.route({
    method: 'POST',
    url: '/buckets/:id/files',
    schema: supabaseBucketFilesSchemas.uploadFileSchema,
    handler: bucketFilesHandlers.uploadFileHandler,
  });

  // Download file from bucket
  fastify.route({
    method: 'GET',
    url: '/buckets/:id/files/:path',
    schema: supabaseBucketFilesSchemas.downloadFileSchema,
    handler: bucketFilesHandlers.downloadFileHandler,
  });

  // Delete files from bucket
  fastify.route({
    method: 'DELETE',
    url: '/buckets/:id/files',
    schema: supabaseBucketFilesSchemas.deleteFileSchema,
    handler: bucketFilesHandlers.deleteFileHandler,
  });

  // Get signed URL for file
  fastify.route({
    method: 'GET',
    url: '/buckets/:id/files/signed-url',
    schema: supabaseBucketFilesSchemas.getSignedUrlSchema,
    handler: bucketFilesHandlers.getSignedUrlHandler,
  });

  // Get public URL for file (no expiration)
  fastify.route({
    method: 'GET',
    url: '/buckets/:id/files/public-url',
    schema: supabaseBucketFilesSchemas.getPublicUrlSchema,
    handler: bucketFilesHandlers.getPublicUrlHandler,
  });
};

export default supabaseBucketFilesRoutes;
