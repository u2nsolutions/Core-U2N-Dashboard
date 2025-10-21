import deleteSectionItem from './delete.section-item.schema';
import getSectionItem from './get.section-item.schema';
import getSectionItems from './list.section-item.schema';
import {
  sectionItemListResponseSchema,
  sectionItemResponseSchema,
} from './response.schema';
import upsertSectionItem from './upsert.section-item.schema';

const sectionItemSchemas = {
  upsertSectionItemSchema: upsertSectionItem,
  getSectionItemsSchema: getSectionItems,
  getSectionItemSchema: getSectionItem,
  deleteSectionItemSchema: deleteSectionItem,
};

export { sectionItemListResponseSchema, sectionItemResponseSchema, sectionItemSchemas };
