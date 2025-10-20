import { PrismaClient } from '@prisma/client';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

const prismaPlugin = async (fastify: FastifyInstance) => {
  try {
    // Initialize Prisma client
    const prisma = new PrismaClient({ log: ['query'] });

    // Test the connection
    await prisma.$connect();

    const environment = fastify.config.NODE_ENV;

    const dbUrl = fastify.config.DATABASE_URL;

    if (environment === 'development') {
      fastify.log.info(`Connected to Local PostgreSQL database: ${dbUrl}`);
    } else {
      fastify.log.info(`Connected to ${environment} database successfully`);
    }

    // Graceful shutdown
    fastify.addHook('onClose', async () => {
      fastify.log.info('Disconnecting Prisma client...');
      await prisma.$disconnect();
    });

    // Decorate fastify instance with prisma client
    fastify.decorate('prisma', prisma);
  } catch (error: any) {
    fastify.log.error('Failed to initialize Prisma client:', error);
    throw error;
  }
};

export default fastifyPlugin(prismaPlugin);
