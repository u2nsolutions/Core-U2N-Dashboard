import { MultipartFile } from '@fastify/multipart';
import { PrismaClient } from '@prisma/client';
import {
  AuthError,
  AuthResponse,
  OAuthResponse,
  SignInWithOAuthCredentials,
  SignOut,
  SupabaseClient,
  UserAttributes,
  UserResponse,
} from '@supabase/supabase-js';

import {
  EmailResetPasswordResponse,
  IBucketResponse,
  ICreateBucketParams,
  ICreateBucketResponse,
  IDeleteBucketResponse,
  IDeleteFileParams,
  IDeleteFileResponse,
  IFileDownloadParams,
  IFileDownloadResponse,
  IFileUploadParams,
  IFileUploadResponse,
  IGetPublicUrlParams,
  IGetPublicUrlResponse,
  IGetSignedUrlParams,
  IGetSignedUrlResponse,
  IResendOtpParams,
  IResetPasswordForEmailParams,
  ISignInWithOtpParams,
  ISignInWithPasswordParams,
  ISignUpWithParams,
  IUpdateBucketOptions,
  IUpdateBucketResponse,
  IVerifyOtpParams,
} from './supabase';

import 'fastify';

declare module 'fastify' {
  interface FastifyInstance {
    config: {
      PORT: number;
      HOST: string;
      NODE_ENV: string;
      LOG_LEVEL: string;
      DATABASE_URL: string;
      SUPABASE_URL: string;
      SUPABASE_ANON_KEY: string;
      SUPABASE_SERVICE_ROLE_KEY: string;
    };
    prisma: PrismaClient;
    supabase: SupabaseClient;
    supabaseAdmin: SupabaseClient;
    uploadFile: (input: IFileUploadParams) => Promise<IFileUploadResponse>;
    downloadFile: (input: IFileDownloadParams) => Promise<IFileDownloadResponse>;
    deleteFile: (input: IDeleteFileParams) => Promise<IDeleteFileResponse>;
    createBucket: (input: ICreateBucketParams) => Promise<ICreateBucketResponse>;
    getBuckets: () => Promise<IBucketResponse>;
    getBucket: (id: string) => Promise<IBucketResponse>;
    updateBucket: (
      id: string,
      body: IUpdateBucketOptions
    ) => Promise<IUpdateBucketResponse>;
    deleteBucket: (id: string) => Promise<IDeleteBucketResponse>;
    getSignedUrl: (input: IGetSignedUrlParams) => Promise<IGetSignedUrlResponse>;
    getPublicUrl: (input: IGetPublicUrlParams) => Promise<IGetPublicUrlResponse>;

    /* User Auth Details */
    userAuthDetails: ({ jwt }: { jwt?: string }) => Promise<UserResponse>;
    updateUserDetails: ({
      attributes,
      options,
    }: {
      attributes: UserAttributes;
      options: {
        emailRedirectTo?: string | undefined;
      };
    }) => Promise<UserResponse>;

    /* Auth Plugin Methods */
    signUpWithPassword: (params: ISignUpWithParams) => Promise<AuthResponse>;
    signInWithPassword: (params: ISignInWithPasswordParams) => Promise<AuthResponse>;
    signOut: (params?: SignOut) => Promise<{ error: AuthError | null }>;
    resetPasswordForEmail: (
      params: IResetPasswordForEmailParams
    ) => Promise<EmailResetPasswordResponse>;

    /* Auth Verify Plugin Methods */
    signInWithOtp: (params: ISignInWithOtpParams) => Promise<AuthResponse>;
    verifyOtp: (params: IVerifyOtpParams) => Promise<AuthResponse>;
    resendOtp: (params: IResendOtpParams) => Promise<AuthResponse>;

    /* OAuth Plugin Methods */
    signInWithOAuth: (params: SignInWithOAuthCredentials) => Promise<OAuthResponse>;
  }
  interface FastifyRequest {
    requestTime: number;
    file: () => Promise<MultipartFile>;
    logTrace?: Record<string, any>;
  }
}
