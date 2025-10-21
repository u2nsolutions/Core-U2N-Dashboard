export interface IError {
  name?: string;
  httpCode: number;
  message: string;
  property?: string;
  httpStatusCode?: string;
  description?: string;
}

export type IErrorParse = IError;
