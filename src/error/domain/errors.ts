import CustomError from '../custom.error';

import { ERROR_CODES } from './error-codes';

export const SectionNotFoundError = () =>
  CustomError.create({
    httpCode: ERROR_CODES.SECTION_NOT_FOUND_ERROR.statusCode,
    message: ERROR_CODES.SECTION_NOT_FOUND_ERROR.message,
    httpStatusCode: ERROR_CODES.SECTION_NOT_FOUND_ERROR.name,
    description: ERROR_CODES.SECTION_NOT_FOUND_ERROR.description,
  });
