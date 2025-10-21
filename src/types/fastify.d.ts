import { MultipartFile } from '@fastify/multipart';
import { SupabaseClient } from '@supabase/supabase-js';
import { PrismaClient } from '@u2nsolutions/prisma-orm';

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
  }
  interface FastifyRequest {
    requestTime: number;
    file: () => Promise<MultipartFile>;
    logTrace?: Record<string, any>;
  }
}
