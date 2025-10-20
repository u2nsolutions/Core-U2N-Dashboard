import { AuthError, AuthResponse, SignOut } from '@supabase/supabase-js';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';
import _ from 'lodash';

import {
  EmailResetPasswordResponse,
  IResetPasswordForEmailParams,
  ISignInWithEmailParams,
  ISignInWithPasswordParams,
  ISignInWithPhoneParams,
  ISignUpWithEmailParams,
  ISignUpWithParams,
  ISignUpWithPhoneParams,
} from '../../../types';

export const signUpWithPassword = async (fastify: FastifyInstance) => {
  return async ({ type, params }: ISignUpWithParams): Promise<AuthResponse> => {
    try {
      const { password, options } = params as
        | ISignUpWithEmailParams
        | ISignUpWithPhoneParams;

      const signUpData = _.isEqual(type, 'email')
        ? { email: (params as ISignUpWithEmailParams).email, password, options }
        : { phone: (params as ISignUpWithPhoneParams).phone, password, options };

      const { data, error } = await fastify.supabaseAdmin.auth.signUp(signUpData);

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in signUpWithPassword');
      throw error;
    }
  };
};

export const signInWithPassword = async (fastify: FastifyInstance) => {
  return async ({ type, params }: ISignInWithPasswordParams): Promise<AuthResponse> => {
    try {
      const { password, options } = params as
        | ISignInWithEmailParams
        | ISignInWithPhoneParams;

      const signInData = _.isEqual(type, 'email')
        ? { email: (params as ISignInWithEmailParams).email, password, options }
        : { phone: (params as ISignInWithPhoneParams).phone, password, options };

      const { data, error } = await fastify.supabase.auth.signInWithPassword(signInData);

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in signInWithPassword');
      throw error;
    }
  };
};

export const signOut = async (fastify: FastifyInstance) => {
  return async (params?: SignOut): Promise<{ error: AuthError | null }> => {
    try {
      const { error } = await fastify.supabase.auth.signOut(params || { scope: 'local' });

      if (error) throw error;

      return { error: null };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in signOut');
      throw error;
    }
  };
};

export const resetPasswordForEmail = async (fastify: FastifyInstance) => {
  return async ({
    email,
    options,
  }: IResetPasswordForEmailParams): Promise<EmailResetPasswordResponse> => {
    try {
      const { data, error } = await fastify.supabase.auth.resetPasswordForEmail(
        email,
        options
      );

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in resetPasswordForEmail');
      throw error;
    }
  };
};

export const authPlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('signOut', await signOut(fastify));
  fastify.decorate('signUpWithPassword', await signUpWithPassword(fastify));
  fastify.decorate('signInWithPassword', await signInWithPassword(fastify));
  fastify.decorate('resetPasswordForEmail', await resetPasswordForEmail(fastify));
};

export default fastifyPlugin(authPlugin);
