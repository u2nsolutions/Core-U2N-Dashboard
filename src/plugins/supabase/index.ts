import { createClient } from '@supabase/supabase-js';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

const supabasePlugin = async (fastify: FastifyInstance) => {
  try {
    const supabase = createClient(
      fastify.config.SUPABASE_URL,
      fastify.config.SUPABASE_ANON_KEY
    );

    const supabaseAdmin = createClient(
      fastify.config.SUPABASE_URL,
      fastify.config.SUPABASE_SERVICE_ROLE_KEY
    );

    fastify.decorate('supabase', supabase);
    fastify.decorate('supabaseAdmin', supabaseAdmin);

    fastify.log.info('Supabase Client Initialized');
  } catch (err) {
    fastify.log.error(err, 'Error Creating Supabase Client');
  }
};

export default fastifyPlugin(supabasePlugin);
