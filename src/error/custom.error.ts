import { STATUS_CODES } from 'http';

import { IError, IErrorParse } from '../types';

import { STATUS_TEXTS } from './constants';

class CustomError extends Error {
  constructor(httpCode: number, errors: any) {
    super();
    this._code = httpCode;
    this._errors = this.getErrorArr(errors);
  }
  getErrorArr(errors: any) {
    if (!(errors || errors?.length)) {
      return [
        {
          message: STATUS_TEXTS[this._code as keyof typeof STATUS_TEXTS],
          code: STATUS_CODES[this._code as keyof typeof STATUS_CODES],
        },
      ];
    }
    return errors;
  }

  get code() {
    return this._code;
  }

  get response() {
    return { errors: this._errors };
  }

  static create({
    httpCode,
    message,
    property,
    httpStatusCode,
    description,
    name,
  }: IError) {
    const parseData: IErrorParse = {
      httpCode,
      message,
      ...(property && { property }),
      ...(httpStatusCode && { httpStatusCode }),
      ...(description && { description }),
      ...(name && { name }),
    };
    const errors = [this.parse(parseData)];
    return new CustomError(httpCode, errors);
  }

  static parse({
    name,
    httpCode,
    message,
    property,
    httpStatusCode,
    description,
  }: IErrorParse) {
    return {
      httpCode,
      message,
      ...(name && { name }),
      ...(property && { property }),
      ...(httpStatusCode && { httpStatusCode }),
      ...(description && { description }),
    };
  }
}

export default CustomError;
