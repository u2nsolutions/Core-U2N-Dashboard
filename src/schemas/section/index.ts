import deleteSection from './delete.section.schema';
import getSection from './get.section.schema';
import getSections from './list.section.schema';
import { sectionListResponseSchema, sectionResponseSchema } from './response.schema';
import upsertSection from './upsert.section.schema';

const sectionSchemas = {
  upsertSectionSchema: upsertSection,
  getSectionsSchema: getSections,
  getSectionSchema: getSection,
  deleteSectionSchema: deleteSection,
};

export { sectionListResponseSchema, sectionResponseSchema, sectionSchemas };
