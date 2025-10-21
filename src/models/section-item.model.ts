import { JsonValue } from '@u2nsolutions/prisma-orm/generated/prisma/runtime/library';

export interface ISectionItemResponse {
  key: string;
  title: string;
  subtitle?: string | null;
  widget?: JsonValue | null;
  created_at: Date;
  updated_at: Date;
}
