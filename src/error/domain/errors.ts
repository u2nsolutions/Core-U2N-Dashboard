import CustomError from '../custom.error';

import { ERROR_CODES } from './error-codes';

export const SocialMediaPlatformIdNotFoundError = () =>
  CustomError.create({
    httpCode: ERROR_CODES.SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR.statusCode,
    message: ERROR_CODES.SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR.message,
    httpStatusCode: ERROR_CODES.SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR.name,
    description: ERROR_CODES.SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR.description,
  });
