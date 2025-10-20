import authError from './auth.error';
import { basic } from './basic';
import paramsValidation from './params.validation';
import primsaError from './prisma.error';
import storageError from './storage.error';
import unstructuredError from './unstructured.error';

export const DEFAULT_MAPPERS = [
  basic,
  paramsValidation,
  primsaError,
  unstructuredError,
  storageError,
  authError,
];
