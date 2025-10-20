import { StatusCodes } from 'http-status-codes';

export const ERROR_CODES = {
  SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR: {
    name: 'SOCIAL_MEDIA_PLATFORM_NOT_FOUND_ERROR',
    message: 'Social media platform id not found',
    statusCode: StatusCodes.NOT_FOUND,
    description: '',
  },
};
