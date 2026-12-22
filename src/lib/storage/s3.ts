import { S3Client } from "@aws-sdk/client-s3";

const required = ["STORAGE_ENDPOINT", "STORAGE_REGION", "STORAGE_BUCKET", "STORAGE_ACCESS_KEY", "STORAGE_SECRET_KEY"] as const;

export function getStorageConfig() {
  const values = Object.fromEntries(required.map((key) => [key, process.env[key]?.trim()]));
  const missing = required.filter((key) => !values[key]);
  if (missing.length) throw new Error(`Private CV storage is not configured. Missing: ${missing.join(", ")}`);
  return {
    endpoint: values.STORAGE_ENDPOINT!,
    region: values.STORAGE_REGION!,
    bucket: values.STORAGE_BUCKET!,
    accessKeyId: values.STORAGE_ACCESS_KEY!,
    secretAccessKey: values.STORAGE_SECRET_KEY!,
  };
}

let client: S3Client | undefined;
export function getStorageClient() {
  if (client) return client;
  const config = getStorageConfig();
  client = new S3Client({
    endpoint: config.endpoint,
    region: config.region,
    forcePathStyle: true,
    credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey },
  });
  return client;
}
