import { PrismaClient } from '@prisma/client';
import { DefaultArgs } from '@prisma/client/runtime/library';
import { FastifyBaseLogger } from 'fastify';

export interface ILogQuery {
  prisma: PrismaClient<
    {
      log: {
        emit: 'event';
        level: 'query';
      }[];
    },
    'query',
    DefaultArgs
  >;
  logger: FastifyBaseLogger;
  context: string;
  logTrace: TLogTrace;
}

export type TLogTrace = Record<string, string> | undefined;
