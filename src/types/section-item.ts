import { InputJsonValue } from '@u2nsolutions/prisma-orm/generated/prisma/runtime/library';

import { TLogTrace } from './log';
import { IPaginationOptions } from './pagination';

export interface ISectionItemBody {
  section_uid: string;
  key: string;
  title: string;
  subtitle: string;
  widget?: InputJsonValue;
}

export interface ICreateSectionItemParams {
  body: ISectionItemBody;
  logTrace: TLogTrace;
}

export interface IGetSectionItemParams {
  section_item_uid: string;
  logTrace: TLogTrace;
}

export interface IGetSectionItemsParams {
  logTrace: TLogTrace;
  query: IPaginationOptions;
}

export interface IDeleteSectionItemParams {
  section_item_uid: string;
  logTrace: TLogTrace;
}
