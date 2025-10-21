import { PrismaClient } from '@u2nsolutions/prisma-orm';
import { DefaultArgs } from '@u2nsolutions/prisma-orm/generated/prisma/runtime/library';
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
