import { UserAttributes, UserResponse } from '@supabase/supabase-js';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

export const userAuthDetails = async (fastify: FastifyInstance) => {
  return async ({ jwt }: { jwt?: string }): Promise<UserResponse> => {
    try {
      const { data, error } = await fastify.supabase.auth.getUser(jwt);

      if (error) throw error;

      return { data, error } as UserResponse;
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in userAuthDetails');
      throw error;
    }
  };
};

export const updateUserDetails = async (fastify: FastifyInstance) => {
  return async ({
    attributes,
    options,
  }: {
    attributes: UserAttributes;
    options: {
      emailRedirectTo?: string | undefined;
    };
  }): Promise<UserResponse> => {
    try {
      const { data, error } = await fastify.supabase.auth.updateUser(attributes, options);

      if (error) throw error;

      return { data, error } as UserResponse;
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in updateUserDetails');
      throw error;
    }
  };
};

export const userAuthDetailsPlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('userAuthDetails', await userAuthDetails(fastify));
  fastify.decorate('updateUserDetails', await updateUserDetails(fastify));
};

export default fastifyPlugin(userAuthDetailsPlugin);
