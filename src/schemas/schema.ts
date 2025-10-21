import {
  sectionItemListResponseSchema,
  sectionItemResponseSchema,
} from './section-item/response.schema';
// eslint-disable-next-line import/order
import {
  sectionListResponseSchema,
  sectionResponseSchema,
} from './section/response.schema';
import { commonRequestSchemas } from './shared/request.schema';
import { commonResponseSchemas } from './shared/response.schema';

export const responseSchemas = [
  ...commonResponseSchemas,
  sectionResponseSchema,
  sectionListResponseSchema,
  sectionItemResponseSchema,
  sectionItemListResponseSchema,
];

export const requestSchemas = [...commonRequestSchemas];
