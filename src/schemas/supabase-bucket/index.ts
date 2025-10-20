import createBucket from './create-bucket.schema';
import deleteBucket from './delete-bucket.schema';
import getBucket from './get-bucket.schema';
import getBuckets from './get-buckets.schema';
import updateBucket from './update-bucket.schema';

export const supabaseBucketSchemas = {
  createBucketSchema: createBucket,
  getBucketsSchema: getBuckets,
  getBucketSchema: getBucket,
  updateBucketSchema: updateBucket,
  deleteBucketSchema: deleteBucket,
};

export default supabaseBucketSchemas;
