import { TLogTrace } from './log';

export interface IUserBody {
  email: string;
  name: string;
}
export interface ICreateUserParams {
  body: IUserBody;
  logTrace: TLogTrace;
}
export interface IGetUsersParams {
  logTrace: TLogTrace;
}
