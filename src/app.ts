import fastifyCors from '@fastify/cors';
import fastifyEnv, { FastifyEnvOptions } from '@fastify/env';
import fastifyMultipart from '@fastify/multipart';
import fastify, { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import fastifyHealthcheck from 'fastify-healthcheck';

import { errorHandler } from './error/handler';
import { extractLogTrace, requestLogging, responseLogging } from './hooks';
import ajv from './plugins/ajv';
import prismaPlugin from './plugins/prisma';
import supabase from './plugins/supabase';
import supabaseStorageBucketPlugin from './plugins/supabase/storage-bucket';
import supabaseStoragePlugin from './plugins/supabase/storage-file';
import swagger from './plugins/swagger';
import { supabaseBucketFilesRoutes, supabaseBucketRoutes, userRoutes } from './routes';
import { schema } from './schemas';
import logger from './utils/logger';

async function buildFastify(): Promise<FastifyInstance> {
  const server: FastifyInstance = fastify({ logger: true });

  const options: FastifyEnvOptions = {
    dotenv: true,
    confKey: 'config',
    schema,
    data: process.env,
  };

  await server.register(fastifyHealthcheck);
  await server.register(fastifyEnv, options);

  // Configure CORS to allow requests from the frontend
  await server.register(fastifyCors, {
    origin: [
      'http://localhost:3000', // For local development
      'http://localhost:5173', // For Vite dev server
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  });

  await server.register(swagger);
  await server.register(ajv);
  await server.register(prismaPlugin);
  await server.register(fastifyMultipart, {
    attachFieldsToBody: true,
    limits: {
      fileSize: 1024 * 1024 * 50, // 50MB
    },
  });
  if (server.config.NODE_ENV === 'production') {
    await server.register(supabase);
    await server.register(supabaseStorageBucketPlugin);
    await server.register(supabaseStoragePlugin);
  }

  server.log = logger(server);
  server.setErrorHandler(errorHandler());

  server.addHook('onRequest', extractLogTrace);
  server.addHook('preValidation', requestLogging);
  server.addHook('onResponse', responseLogging);

  server.get('/', async (_req, reply) => {
    return reply.status(200).send({
      message: `Welcome to Core-U2N-Center API!`,
    });
  });
  server.register(userRoutes, { prefix: '/api/v1' });
  server.register(supabaseBucketRoutes, { prefix: '/api/v1' });
  server.register(supabaseBucketFilesRoutes, { prefix: '/api/v1' });

  return server;
}

// --- Singleton pattern (better than mutable let) ---
let _fastify: Promise<FastifyInstance> | null = null;
function getFastify() {
  if (!_fastify) {
    _fastify = buildFastify().then(async app => {
      await app.ready();
      return app;
    });
  }
  return _fastify;
}

export default async function handler(req: FastifyRequest, res: FastifyReply) {
  const app = await getFastify();
  app.server.emit('request', req, res);
}

if (process.env.NODE_ENV !== 'production') {
  getFastify().then(app => {
    const { PORT, HOST } = app.config;
    app.listen({ port: PORT, host: HOST }, err => {
      if (err) {
        app.log.error(err);
        throw err;
      }
    });
  });
}
