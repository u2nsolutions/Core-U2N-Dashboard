import { PRISMA_DB_ERRORS } from '../constants';
import CustomError from '../custom.error';

const primsaError = (error: any) => {
  if (error.code && PRISMA_DB_ERRORS[error.code as keyof typeof PRISMA_DB_ERRORS]) {
    const { statusCode, errorCode } =
      PRISMA_DB_ERRORS[error.code as keyof typeof PRISMA_DB_ERRORS];
    const detail = error.name || error.stack;
    const fieldName = error?.meta?.target?.join(',') || error?.meta?.cause || 'unknown';
    return CustomError.create({
      httpCode: statusCode,
      message: detail,
      property: fieldName,
      httpStatusCode: errorCode,
    });
  }
  return null;
};
export default primsaError;
