import { FastifyInstance, FastifyRequest } from 'fastify';

import {
  IDeleteFileParams,
  IDeleteFileResponse,
  IFileDownloadParams,
  IFileDownloadResponse,
  IFileUploadParams,
  IFileUploadResponse,
  IGetPublicUrlParams,
  IGetPublicUrlResponse,
  IGetSignedUrlParams,
  IGetSignedUrlResponse,
} from '../types';

const supabaseBucketFilesService = (fastify: FastifyInstance) => {
  async function uploadFileService(
    request: FastifyRequest,
    input: { id: string; path: string }
  ): Promise<IFileUploadResponse> {
    try {
      const body = (await request.body) as any;

      const buffer = body.file._buf;

      const uploadParams: IFileUploadParams = {
        id: input.id,
        path: `${input.path}/${body.file.filename}`,
        fileBody: buffer,
        fileOptions: {
          contentType: body.file.mimetype,
          upsert: true,
        },
      };

      const result = await fastify.uploadFile(uploadParams);

      return result;
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to upload file');
      throw error;
    }
  }

  async function downloadFileService(
    input: IFileDownloadParams
  ): Promise<IFileDownloadResponse> {
    try {
      const result = await fastify.downloadFile(input);
      return result;
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to download file');
      throw error;
    }
  }

  async function deleteFileService(
    input: IDeleteFileParams
  ): Promise<IDeleteFileResponse> {
    try {
      const result = await fastify.deleteFile(input);
      return result;
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to delete file');
      throw error;
    }
  }

  async function getSignedUrlService(
    input: IGetSignedUrlParams
  ): Promise<IGetSignedUrlResponse> {
    try {
      const result = await fastify.getSignedUrl(input);
      return result;
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to get signed URL');
      throw error;
    }
  }

  async function getPublicUrlService(
    input: IGetPublicUrlParams
  ): Promise<IGetPublicUrlResponse> {
    try {
      const result = await fastify.getPublicUrl(input);
      return result;
    } catch (error: any) {
      fastify.log.error({ error }, 'Failed to get public URL');
      throw error;
    }
  }

  return {
    uploadFile: uploadFileService,
    downloadFile: downloadFileService,
    deleteFile: deleteFileService,
    getSignedUrl: getSignedUrlService,
    getPublicUrl: getPublicUrlService,
  };
};

export default supabaseBucketFilesService;
