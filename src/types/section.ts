import { InputJsonValue } from '@u2nsolutions/prisma-orm/generated/prisma/runtime/library';

import { TLogTrace } from './log';
import { IPaginationOptions } from './pagination';

export interface ISectionBody {
  key: string;
  title: string;
  widget?: InputJsonValue;
}

export interface ICreateSectionParams {
  body: ISectionBody;
  logTrace: TLogTrace;
}

export interface IGetSectionParams {
  section_uid: string;
  logTrace: TLogTrace;
}

export interface IGetSectionsParams {
  logTrace: TLogTrace;
  query: IPaginationOptions;
}

export interface IDeleteSectionParams {
  section_uid: string;
  logTrace: TLogTrace;
}
