import { ajvFilePlugin } from '@fastify/multipart';
import Ajv, { Options } from 'ajv';
import AjvErrors from 'ajv-errors';
import addFormats from 'ajv-formats';
import AjvKeywords from 'ajv-keywords';
import { FastifyInstance, FastifyPluginAsync } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

import { commonRequestSchemas, responseSchemas } from '../../schemas';

const defaultAjvSettings: Options = {
  removeAdditional: false, // remove additional properties
  useDefaults: true, // replace missing properties with default values
  coerceTypes: true, // change data type of data to match type keyword
  allErrors: true, // check all rules before reporting errors
};

const defaultAjvKeywords = [
  'transform',
  'uniqueItemProperties',
  'allRequired',
  'anyRequired',
  'oneRequired',
  'patternRequired',
];

const validateSchema =
  (ajv: Ajv) =>
  ({ schema, data, key }: { schema: object; data: unknown; key: string }) => {
    let validate = ajv.getSchema(key);

    if (!validate) {
      ajv.addSchema(schema, key);
      validate = ajv.getSchema(key);
    }

    if (!validate?.(data)) {
      return { success: false, errors: validate?.errors };
    }

    return { success: true };
  };

const ajvPlugin: FastifyPluginAsync = async (
  fastify: FastifyInstance,
  {
    settings = defaultAjvSettings,
    keywords = defaultAjvKeywords,
  }: { settings?: Partial<Options>; keywords?: string | string[] | undefined }
) => {
  // Adding Common Schema in fastify
  const addFastifySchema = (mod: FastifyInstance | Ajv) => {
    [...commonRequestSchemas, ...responseSchemas].forEach(schema => {
      mod.addSchema(schema);
    });
  };

  try {
    const ajv = new Ajv(settings);
    AjvKeywords(ajv, keywords);
    AjvErrors(ajv);
    addFormats(ajv);
    addFastifySchema(fastify);
    addFastifySchema(ajv);
    ajvFilePlugin(ajv);
    fastify.decorate('validateSchema', validateSchema(ajv));
    fastify.setValidatorCompiler(({ schema }) => {
      return ajv.compile(schema);
    });
    fastify.log.info('Adding AJV schemas');
  } catch (err) {
    fastify.log.error(err);
    fastify.log.error('AJV compilation failed');
    throw Error(`AJV compilation failed ${err}`);
  }
};

export default fastifyPlugin(ajvPlugin);
