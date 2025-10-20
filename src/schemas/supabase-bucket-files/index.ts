import deleteFile from './delete-file.schema';
import downloadFile from './download-file.schema';
import getPublicUrl from './get-public-url.schema';
import getSignedUrl from './get-signed-url.schema';
import uploadFile from './upload-file.schema';

export const supabaseBucketFilesSchemas = {
  uploadFileSchema: uploadFile,
  downloadFileSchema: downloadFile,
  deleteFileSchema: deleteFile,
  getSignedUrlSchema: getSignedUrl,
  getPublicUrlSchema: getPublicUrl,
};

export default supabaseBucketFilesSchemas;
