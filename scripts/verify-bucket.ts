// Verifica el bucket de Neon Object Storage: conteo de objetos,
// regla CORS y (opcional) la pone para un origen dado.
// Uso:
//   node ~/workspace/tools/run-with-env.mjs .env.local npx tsx scripts/verify-bucket.ts [origen]
// Sin origen: solo verifica (conteo + CORS actual).
import {
  S3Client,
  ListObjectsV2Command,
  GetBucketCorsCommand,
  PutBucketCorsCommand,
} from "@aws-sdk/client-s3";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";

const endpoint = process.env.AWS_ENDPOINT_URL_S3 ?? "";
const bucket = process.env.NEON_STORAGE_BUCKET ?? "uploads";
if (
  !endpoint ||
  !process.env.AWS_ACCESS_KEY_ID ||
  !process.env.AWS_SECRET_ACCESS_KEY
) {
  throw new Error("Faltan las credenciales de Neon Object Storage (AWS_*).");
}
const s3 = new S3Client({
  region: process.env.AWS_REGION ?? "us-east-2",
  endpoint,
  forcePathStyle: true,
  requestHandler: new FetchHttpHandler(),
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const origin = process.argv[2];
if (origin) {
  await s3.send(
    new PutBucketCorsCommand({
      Bucket: bucket,
      CORSConfiguration: {
        CORSRules: [
          {
            AllowedOrigins: [origin],
            AllowedMethods: ["GET", "HEAD"],
            AllowedHeaders: ["Range"],
            ExposeHeaders: ["Content-Length", "Content-Range", "Accept-Ranges"],
            MaxAgeSeconds: 86400,
          },
        ],
      },
    }),
  );
  console.log(`CORS puesto para ${origin}.`);
}

let total = 0;
let totalBytes = 0;
let token: string | undefined;
do {
  const page = await s3.send(
    new ListObjectsV2Command({ Bucket: bucket, ContinuationToken: token }),
  );
  total += page.Contents?.length ?? 0;
  totalBytes += (page.Contents ?? []).reduce((a, o) => a + (o.Size ?? 0), 0);
  token = page.IsTruncated ? page.NextContinuationToken : undefined;
} while (token);
console.log(`Bucket ${bucket}: ${total} objetos, ${(totalBytes / 1024 / 1024).toFixed(1)} MB.`);

try {
  const cors = await s3.send(new GetBucketCorsCommand({ Bucket: bucket }));
  console.log("CORS actual:", JSON.stringify(cors.CORSRules));
} catch (err) {
  console.log("Sin regla CORS:", err instanceof Error ? err.message : err);
}
