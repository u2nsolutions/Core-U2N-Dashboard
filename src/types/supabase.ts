import { URLSearchParams } from 'url';

import {
  Bucket,
  BucketType,
  FileObject,
  FileOptions,
  StorageError,
  TransformOptions,
} from '@supabase/storage-js';
import {
  AuthError,
  EmailOtpType,
  MobileOtpType,
  VerifyOtpParams,
} from '@supabase/supabase-js';

/* Bucket Params */

export interface ICreateBucketParams {
  id: string;
  options: ICreateBucketOptions;
}

export interface ICreateBucketOptions {
  public: boolean;
  fileSizeLimit?: number | string | null;
  allowedMimeTypes?: string[] | null;
  type?: BucketType;
}

export interface ICreateBucketResponse {
  data: Pick<Bucket, 'name'> | null;
  error: null | StorageError;
}

export interface IBucketResponse {
  data: Bucket | Bucket[] | null;
  error: null | StorageError;
}

export interface IUpdateBucketOptions extends Omit<ICreateBucketOptions, 'type'> {}

export interface IUpdateBucketResponse {
  data: { message: string } | null;
  error: null | StorageError;
}

export interface IDeleteBucketResponse extends IUpdateBucketResponse {}

type FileBody =
  | ArrayBuffer
  | ArrayBufferView
  | Blob
  | Buffer
  | File
  | FormData
  | NodeJS.ReadableStream
  | ReadableStream<Uint8Array>
  | URLSearchParams
  | string;

/* File Upload Params */

export interface IFileUploadParams {
  id: string;
  path: string;
  fileBody: FileBody;
  fileOptions?: FileOptions;
}

export interface IFileUploadResponse {
  data: { id: string; path: string; fullPath: string } | null;
  error: null | StorageError;
}

export interface IFileDownloadParams {
  id: string;
  path: string;
  options?: { transform?: TransformOptions };
}

export interface IFileDownloadResponse {
  data: Blob | null;
  error: null | StorageError;
}

export interface IDeleteFileParams {
  id: string;
  paths: string[];
}

export interface IDeleteFileResponse {
  data: FileObject[] | null;
  error: null | StorageError;
}

export interface IGetSignedUrlParams {
  id: string;
  path: string;
  expiresIn?: number;
}

export interface IGetSignedUrlResponse {
  data: { signedUrl: string } | null;
  error: null | StorageError;
}

export interface IGetPublicUrlParams {
  id: string;
  path: string;
}

export interface IGetPublicUrlResponse {
  data: { publicUrl: string };
}

export type TVerifyType = 'email' | 'phone';

/* Sign Up With Password Params */

export interface ISignUpParams {
  password: string;
  options: {
    emailRedirectTo?: string;
    data?: object;
    captchaToken?: string;
  };
}

export interface ISignUpWithEmailParams extends ISignUpParams {
  email: string;
}

export interface ISignUpWithPhoneParams extends ISignUpParams {
  phone: string;
}

export interface ISignUpWithParams {
  type: TVerifyType;
  params: ISignUpWithEmailParams | ISignUpWithPhoneParams;
}

/* Sign In  With Password Params */

export interface ISignInWithEmailParams extends ISignUpWithEmailParams {}

export interface ISignInWithPhoneParams extends ISignUpWithPhoneParams {}

export interface ISignInWithPasswordParams {
  type: TVerifyType;
  params: ISignInWithEmailParams | ISignInWithPhoneParams;
}

/* Reset Password For Email Params */
export interface IResetPasswordForEmailParams {
  email: string;
  options: {
    redirectTo?: string;
    captchaToken?: string;
  };
}

export type EmailResetPasswordResponse =
  | {
      data: object;
      error: null;
    }
  | {
      data: null;
      error: AuthError;
    };

/* Sign In With Otp ( Email or Phone ) Passwordless Params */

export interface ISignInWithParams {
  options: {
    emailRedirectTo?: string;
    shouldCreateUser?: boolean;
    data?: object;
    captchaToken?: string;
    channel?: 'sms' | 'whatsapp';
  };
}

export interface ISignInWithEmailOtpParams extends ISignInWithParams {
  email: string;
}

export interface ISignInWithPhoneOtpParams extends ISignInWithParams {
  phone: string;
}

export interface IVerifyOtpParams {
  verifyType: TVerifyType;
  params: VerifyOtpParams;
}

export interface ISignInWithOtpParams {
  verifyType: TVerifyType;
  params: ISignInWithEmailOtpParams | ISignInWithPhoneOtpParams;
}

export interface IResendEmailOtpParams extends ISignInWithEmailOtpParams {
  type: Extract<EmailOtpType, 'signup' | 'email_change'>;
}

export interface IResendPhoneOtpParams extends ISignInWithPhoneOtpParams {
  type: Extract<MobileOtpType, 'sms' | 'phone_change'>;
}
export interface IResendOtpParams {
  verifyType: TVerifyType;
  params: IResendEmailOtpParams | IResendPhoneOtpParams;
}
