import CustomError from '../custom.error';

const authError = (error: any) => {
  if (error.__isAuthError) {
    return CustomError.create({
      name: error.name,
      httpCode: error.status || 500,
      message: error.message,
      httpStatusCode: error.code,
    });
  }
  return null;
};

export default authError;
