import CustomError from '../custom.error';

export const basic = (error: any) => {
  if (error instanceof CustomError) {
    return error;
  }
  return undefined;
};
