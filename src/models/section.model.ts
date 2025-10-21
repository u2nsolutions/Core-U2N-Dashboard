import { JsonValue } from '@u2nsolutions/prisma-orm/generated/prisma/runtime/library';

export interface ISectionResponse {
  section_uid: string;
  key: string;
  title: string;
  widget: JsonValue | null;
  created_at: Date;
  updated_at: Date;
}
