import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

import {
  IDeleteFileParams,
  IFileDownloadParams,
  IFileUploadParams,
  IGetPublicUrlParams,
  IGetSignedUrlParams,
} from '../../types';

export const uploadFile = async (fastify: FastifyInstance, input: IFileUploadParams) => {
  try {
    const { path, fileBody, id, fileOptions } = input;

    const { data, error } = await fastify.supabaseAdmin.storage
      .from(id)
      .upload(path, fileBody, fileOptions);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in uploadFile`);
    throw err;
  }
};

export const downloadFile = async (
  fastify: FastifyInstance,
  input: IFileDownloadParams
) => {
  try {
    const { path, options, id } = input;

    const { data, error } = await fastify.supabaseAdmin.storage
      .from(id)
      .download(path, options);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in downloadFile`);
    throw err;
  }
};

const deleteFile = async (fastify: FastifyInstance, input: IDeleteFileParams) => {
  try {
    const { paths, id } = input;

    const { data, error } = await fastify.supabaseAdmin.storage.from(id).remove(paths);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in deleteFile`);
    throw err;
  }
};

export const getSignedUrl = async (
  fastify: FastifyInstance,
  input: IGetSignedUrlParams
) => {
  try {
    const { path, id, expiresIn = 3600 } = input; // Default to 1 hour

    const { data, error } = await fastify.supabaseAdmin.storage
      .from(id)
      .createSignedUrl(path, expiresIn);

    if (error) throw error;

    return { data, error };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in getSignedUrl`);
    throw err;
  }
};

export const getPublicUrl = async (
  fastify: FastifyInstance,
  input: IGetPublicUrlParams
) => {
  try {
    const { path, id } = input;

    const { data } = fastify.supabaseAdmin.storage.from(id).getPublicUrl(path, {
      download: false,
    });

    return { data };
  } catch (err) {
    fastify.log.error({ error: err }, `Unexpected error in getPublicUrl`);
    throw err;
  }
};

const supabaseStorageFilePlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('uploadFile', async (input: IFileUploadParams) =>
    uploadFile(fastify, input)
  );
  fastify.decorate('downloadFile', async (input: IFileDownloadParams) =>
    downloadFile(fastify, input)
  );
  fastify.decorate('deleteFile', async (input: IDeleteFileParams) =>
    deleteFile(fastify, input)
  );
  fastify.decorate('getSignedUrl', async (input: IGetSignedUrlParams) =>
    getSignedUrl(fastify, input)
  );
  fastify.decorate('getPublicUrl', async (input: IGetPublicUrlParams) =>
    getPublicUrl(fastify, input)
  );
};

export default fastifyPlugin(supabaseStorageFilePlugin);
