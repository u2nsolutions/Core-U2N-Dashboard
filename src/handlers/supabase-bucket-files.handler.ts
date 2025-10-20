import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';

import { supabaseBucketFilesService } from '../services';
import { IDeleteFileParams } from '../types';

const supabaseBucketFilesHandler = (fastify: FastifyInstance) => {
  const { uploadFile, downloadFile, deleteFile, getSignedUrl, getPublicUrl } =
    supabaseBucketFilesService(fastify);

  async function uploadFileHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, query } = request;

    const { id } = params as { id: string };
    const { path } = query as { path: string };

    const response = await uploadFile(request, { id, path });

    return reply.code(StatusCodes.CREATED).send(response);
  }

  async function downloadFileHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, query } = request;
    const { id, path } = params as { id: string; path: string };

    const response = await downloadFile({
      id,
      path,
      options: query as any,
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function deleteFileHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, body } = request;
    const { id } = params as { id: string };

    const response = await deleteFile({
      id,
      ...(body as Omit<IDeleteFileParams, 'id'>),
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function getSignedUrlHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, query } = request;

    const { id } = params as { id: string };
    const { path, expiresIn } = query as { path: string; expiresIn?: number };

    const response = await getSignedUrl({
      id,
      path,
      ...(expiresIn && { expiresIn }),
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  async function getPublicUrlHandler(request: FastifyRequest, reply: FastifyReply) {
    const { params, query } = request;

    const { id } = params as { id: string };
    const { path } = query as { path: string };

    const response = await getPublicUrl({
      id,
      path,
    });

    return reply.code(StatusCodes.OK).send(response);
  }

  return {
    uploadFileHandler,
    downloadFileHandler,
    deleteFileHandler,
    getSignedUrlHandler,
    getPublicUrlHandler,
  };
};

export default supabaseBucketFilesHandler;
