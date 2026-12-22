import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import type { TestimonialVideo } from "@/core/domain/entities/testimonial";

const TESTIMONIALS_FILE = path.join(process.cwd(), "data", "testimonials.json");

/** Hosting platforms keep the project files read-only, so the list also lives in R2 where admin changes persist. */
const R2_KEY = "settings/testimonials.json";

function r2Client(): { client: S3Client; bucketName: string } | null {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET_NAME) return null;
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  });
  return { client, bucketName: R2_BUCKET_NAME };
}

export class TestimonialRepository {
  private async readAll(): Promise<TestimonialVideo[]> {
    const r2 = r2Client();
    if (r2) {
      try {
        const res = await r2.client.send(new GetObjectCommand({ Bucket: r2.bucketName, Key: R2_KEY }));
        const text = await res.Body?.transformToString();
        if (text) {
          const parsed = JSON.parse(text);
          return Array.isArray(parsed) ? parsed : [];
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name !== "NoSuchKey") {
          console.warn("[TestimonialRepository] R2 read failed, using project file:", err);
        }
      }
    }
    try {
      const content = await fs.readFile(TESTIMONIALS_FILE, "utf-8");
      const parsed = JSON.parse(content);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private async writeAll(items: TestimonialVideo[]): Promise<void> {
    const json = JSON.stringify(items, null, 2);
    const r2 = r2Client();
    if (r2) {
      await r2.client.send(
        new PutObjectCommand({ Bucket: r2.bucketName, Key: R2_KEY, Body: json, ContentType: "application/json" }),
      );
    }
    try {
      await fs.mkdir(path.dirname(TESTIMONIALS_FILE), { recursive: true });
      await fs.writeFile(TESTIMONIALS_FILE, json, "utf-8");
    } catch {
      // read-only file system on the hosting platform: R2 above is the stored copy
    }
  }

  async list(): Promise<TestimonialVideo[]> {
    const items = await this.readAll();
    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async listActive(): Promise<TestimonialVideo[]> {
    const items = await this.list();
    return items.filter((item) => item.active && item.videoUrl);
  }

  async create(input: {
    caption?: string | null;
    videoUrl: string;
    active?: boolean;
  }): Promise<TestimonialVideo> {
    const items = await this.readAll();
    const record: TestimonialVideo = {
      id: `test_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      caption: input.caption?.trim() || null,
      videoUrl: input.videoUrl.trim(),
      active: input.active !== false,
      createdAt: new Date().toISOString(),
    };
    items.unshift(record);
    await this.writeAll(items);
    return record;
  }

  async toggleActive(id: string, active: boolean): Promise<TestimonialVideo | null> {
    const items = await this.readAll();
    const idx = items.findIndex((item) => item.id === id);
    if (idx < 0) return null;
    items[idx] = { ...items[idx], active };
    await this.writeAll(items);
    return items[idx];
  }

  async delete(id: string): Promise<void> {
    const items = await this.readAll();
    const next = items.filter((item) => item.id !== id);
    await this.writeAll(next);
  }
}

export const testimonialRepository = new TestimonialRepository();
