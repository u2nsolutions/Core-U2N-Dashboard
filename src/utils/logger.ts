import { FastifyInstance } from 'fastify';
import pino from 'pino';

import { ENV } from '../constants/constants';

const logger = (fastify: FastifyInstance) => {
  return pino({
    level: fastify.config.LOG_LEVEL,
    ...((fastify.config.NODE_ENV === ENV.LOCAL ||
      fastify.config.NODE_ENV === ENV.DEVELOPMENT) && {
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          levelFirst: true,
        },
      },
    }),
  });
};

export default logger;
