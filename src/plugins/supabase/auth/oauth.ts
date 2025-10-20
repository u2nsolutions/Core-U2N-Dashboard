import { OAuthResponse, SignInWithOAuthCredentials } from '@supabase/supabase-js';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

export const signInWithOAuth = async (fastify: FastifyInstance) => {
  return async ({
    provider,
    options,
  }: SignInWithOAuthCredentials): Promise<OAuthResponse> => {
    try {
      const { data, error } = await fastify.supabase.auth.signInWithOAuth({
        provider,
        options: options ?? {},
      });

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in signInWithOAuth');
      throw error;
    }
  };
};

export const oauthPlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('signInWithOAuth', await signInWithOAuth(fastify));
};

export default fastifyPlugin(oauthPlugin);
