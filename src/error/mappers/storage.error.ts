import CustomError from '../custom.error';

const storageError = (error: any) => {
  if (error.__isStorageError) {
    return CustomError.create({
      name: error.name,
      httpCode: error.status || 400,
      message: error.message,
      httpStatusCode: error.statusCode,
    });
  }
  return null;
};

export default storageError;
