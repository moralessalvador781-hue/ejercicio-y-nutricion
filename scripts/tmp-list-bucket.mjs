import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";
const s3 = new S3Client({
  region: process.env.AWS_REGION ?? "us-east-2",
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  forcePathStyle: true,
  requestHandler: new FetchHttpHandler(),
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});
const bucket = process.env.NEON_STORAGE_BUCKET ?? "uploads";
let token;
const all = [];
do {
  const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, ContinuationToken: token }));
  for (const o of page.Contents ?? []) all.push({ k: o.Key, s: o.Size });
  token = page.NextContinuationToken;
} while (token);
console.log("TOTAL:", all.length, "bytes:", all.reduce((a, o) => a + (o.s || 0), 0));
for (const o of all.filter((o) => /\.mp4$/i.test(o.k))) console.log(o.s, o.k);
console.log("--- non-mp4 sample:", all.filter((o) => !/\.mp4$/i.test(o.k)).slice(0, 5).map((o) => o.k).join(" | "));
