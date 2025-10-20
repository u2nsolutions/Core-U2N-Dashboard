import { ILogQuery } from '../types';

export const logQuery = ({ prisma, logger, context, logTrace }: ILogQuery) => {
  prisma.$on('query', (event: { query: any; params: any }) => {
    logger.debug({
      message: 'SQL Query',
      context,
      logTrace,
      query: event.query,
      params: event.params,
    });
  });
};
