import { FastifyReply, FastifyRequest } from 'fastify';

import { INCOMING_REQUEST, OUTGOING_RESPONSE } from '../constants/constants';

export const request = (req: FastifyRequest) => {
  return {
    url: req.url,
    method: req.method,
    body: req.body,
    query_params: req.query,
    raw_headers: req.headers,
  };
};

export const requestLogging = (req: FastifyRequest, _rep: FastifyReply, done: any) => {
  req.log.info({
    message: INCOMING_REQUEST,
    log_trace: (req as any).logTrace,
    request: request(req),
  });
  done();
};

export const responseLogging = (req: FastifyRequest, rep: FastifyReply, done: any) => {
  req.log.info({
    message: OUTGOING_RESPONSE,
    log_trace: (req as any).logTrace,
    request: request(req),
    response: {
      status_code: rep.statusCode,
      response_time: rep.elapsedTime,
    },
  });
  done();
};

export const buildLogTrace = (
  req: FastifyRequest,
  ...headers: string[]
): Record<string, unknown> => {
  return headers.reduce<Record<string, unknown>>((acc, header) => {
    if (req.headers[header]) acc[header] = req.headers[header];
    return acc;
  }, {});
};

export const extractLogTrace = (req: FastifyRequest, _rep: FastifyReply, done: any) => {
  const logTrace = buildLogTrace(
    req,
    'x-request-id',
    'x-channel-id',
    'x-device-id',
    'x-app-version',
    'x-user-journey-id'
  );
  (req as any).logTrace = logTrace;
  done();
};
