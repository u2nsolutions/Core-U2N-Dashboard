import {
  AuthResponse,
  VerifyEmailOtpParams,
  VerifyMobileOtpParams,
} from '@supabase/supabase-js';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';
import _ from 'lodash';

import {
  IResendEmailOtpParams,
  IResendOtpParams,
  IResendPhoneOtpParams,
  ISignInWithEmailOtpParams,
  ISignInWithOtpParams,
  ISignInWithPhoneOtpParams,
  IVerifyOtpParams,
} from '../../../types';

export const signInWithOtp = async (fastify: FastifyInstance) => {
  return async ({
    params,
    verifyType = 'email',
  }: ISignInWithOtpParams): Promise<AuthResponse> => {
    try {
      const { options } = params as ISignInWithEmailOtpParams | ISignInWithPhoneOtpParams;

      const signInData = _.isEqual(verifyType, 'email')
        ? { email: (params as ISignInWithEmailOtpParams).email, options }
        : { phone: (params as ISignInWithPhoneOtpParams).phone, options };

      const { data, error } = await fastify.supabase.auth.signInWithOtp(signInData);

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in signInWithOtp');
      throw error;
    }
  };
};

export const verifyOtp = async (fastify: FastifyInstance) => {
  return async ({
    params,
    verifyType = 'email',
  }: IVerifyOtpParams): Promise<AuthResponse> => {
    try {
      const verifyData = _.isEqual(verifyType, 'phone')
        ? (params as VerifyMobileOtpParams)
        : (params as VerifyEmailOtpParams);

      const { data, error } = await fastify.supabase.auth.verifyOtp(verifyData);

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in verifyOtp');
      throw error;
    }
  };
};

export const resendOtp = async (fastify: FastifyInstance) => {
  return async ({
    params,
    verifyType = 'email',
  }: IResendOtpParams): Promise<AuthResponse> => {
    try {
      const resendData = _.isEqual(verifyType, 'email')
        ? (params as IResendEmailOtpParams)
        : (params as IResendPhoneOtpParams);

      const { data, error } = await fastify.supabase.auth.resend(resendData);

      if (error) throw error;

      return { data, error };
    } catch (error) {
      fastify.log.error({ error }, 'Unexpected error in resendOtp');
      throw error;
    }
  };
};

export const authVerifyPlugin = async (fastify: FastifyInstance) => {
  fastify.decorate('signInWithOtp', await signInWithOtp(fastify));
  fastify.decorate('verifyOtp', await verifyOtp(fastify));
  fastify.decorate('resendOtp', await resendOtp(fastify));
};

export default fastifyPlugin(authVerifyPlugin);
