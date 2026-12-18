import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { container } from "@/infrastructure/di/container";
import { env } from "@/infrastructure/config/env";

function getVideoExtension(file: File): string {
  const nameExt = file.name.split(".").pop()?.toLowerCase();
  if (nameExt && ["mp4", "webm", "mov", "m4v"].includes(nameExt)) {
    return nameExt;
  }
  if (file.type === "video/webm") return "webm";
  if (file.type === "video/quicktime") return "mov";
  return "mp4";
}

export async function POST(request: Request) {
  try {
    await container.adminAuth.requireAdmin();

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "Please select a video file to upload." },
        { status: 400 },
      );
    }

    if (!file.type.startsWith("video/")) {
      return NextResponse.json(
        { success: false, error: "Only video files (MP4, WebM, MOV) are allowed." },
        { status: 400 },
      );
    }

    const ext = getVideoExtension(file);
    const filename = `testimonial_${Date.now()}.${ext}`;
    const buffer = new Uint8Array(await file.arrayBuffer());
    const contentType = file.type || "video/mp4";

    const config = env();
    if (
      config.R2_ACCOUNT_ID &&
      config.R2_ACCESS_KEY_ID &&
      config.R2_SECRET_ACCESS_KEY &&
      config.R2_BUCKET_NAME
    ) {
      try {
        const client = new S3Client({
          region: "auto",
          endpoint: `https://${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
          credentials: {
            accessKeyId: config.R2_ACCESS_KEY_ID,
            secretAccessKey: config.R2_SECRET_ACCESS_KEY,
          },
        });
        const key = `testimonials/${filename}`;
        await client.send(
          new PutObjectCommand({
            Bucket: config.R2_BUCKET_NAME,
            Key: key,
            Body: buffer,
            ContentType: contentType,
          }),
        );
        const bucketUrl =
          config.R2_BUCKET_URL ||
          `https://${config.R2_BUCKET_NAME}.${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
        const publicUrl = `${bucketUrl.replace(/\/+$/, "")}/${key}`;
        return NextResponse.json({ success: true, data: { publicUrl } });
      } catch (r2Err) {
        console.warn("[TestimonialsUpload] R2 upload failed, falling back to local public/testimonials:", r2Err);
      }
    }

    // Fallback to local public/testimonials directory
    const localDir = path.join(process.cwd(), "public", "testimonials");
    await fs.mkdir(localDir, { recursive: true });
    await fs.writeFile(path.join(localDir, filename), buffer);

    return NextResponse.json({
      success: true,
      data: { publicUrl: `/testimonials/${filename}` },
    });
  } catch (err: unknown) {
    console.error("[TestimonialsUpload] Failed:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Failed to upload video.",
      },
      { status: 500 },
    );
  }
}
