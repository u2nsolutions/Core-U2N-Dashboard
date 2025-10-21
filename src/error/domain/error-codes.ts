import { StatusCodes } from 'http-status-codes';

export const ERROR_CODES = {
  SECTION_NOT_FOUND_ERROR: {
    name: 'SECTION_NOT_FOUND_ERROR',
    message: 'Section not found',
    statusCode: StatusCodes.NOT_FOUND,
    description: '',
  },
};
