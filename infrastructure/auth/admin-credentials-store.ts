import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

/**
 * Stores admin passwords changed through "Forgot password" (bcrypt hashes only).
 * A stored hash takes priority over the ADMIN_/MANAGER_ password env vars.
 * Uses Cloudflare R2 when configured (works on Vercel) and a local file otherwise.
 */
const R2_KEY = "settings/admin-credentials.json";
const LOCAL_FILE = path.join(process.cwd(), "data", "admin-credentials.json");

type CredentialMap = Record<string, { hash: string; updatedAt: string }>;

let r2Client: S3Client | null = null;

function getR2(): { client: S3Client; bucket: string } | null {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET_NAME;
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) return null;
  if (!r2Client) {
    r2Client = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId, secretAccessKey },
    });
  }
  return { client: r2Client, bucket };
}

async function readAll(): Promise<CredentialMap> {
  const r2 = getR2();
  if (r2) {
    try {
      const res = await r2.client.send(new GetObjectCommand({ Bucket: r2.bucket, Key: R2_KEY }));
      const text = await res.Body?.transformToString();
      return text ? (JSON.parse(text) as CredentialMap) : {};
    } catch (err) {
      if ((err as { name?: string })?.name !== "NoSuchKey") {
        console.warn("[AdminCredentialsStore] R2 read failed:", err);
      }
      return {};
    }
  }
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf-8")) as CredentialMap;
  } catch {
    return {};
  }
}

export const adminCredentialsStore = {
  /** Returns the stored bcrypt hash for this email, or null if never reset. */
  async getHash(email: string): Promise<string | null> {
    const all = await readAll();
    return all[email.trim().toLowerCase()]?.hash ?? null;
  },

  async setHash(email: string, hash: string): Promise<void> {
    const all = await readAll();
    all[email.trim().toLowerCase()] = { hash, updatedAt: new Date().toISOString() };
    const body = JSON.stringify(all, null, 2);

    const r2 = getR2();
    if (r2) {
      await r2.client.send(
        new PutObjectCommand({
          Bucket: r2.bucket,
          Key: R2_KEY,
          Body: Buffer.from(body),
          ContentType: "application/json",
        }),
      );
      return;
    }
    if (process.env.VERCEL) {
      throw new Error("Password reset storage (Cloudflare R2) is not configured.");
    }
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, body, "utf-8");
  },
};
