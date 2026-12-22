import "server-only";
import fs from "node:fs/promises";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import path from "node:path";
import type { Category } from "@/core/domain/entities/category";
import { container } from "@/infrastructure/di/container";

const IMAGES_FILE = path.join(process.cwd(), "data", "category-images.json");
/** Hosting platforms keep the project files read-only, so the image list also lives in R2 where admin changes persist. */
const R2_IMAGES_KEY = "settings/category-images.json";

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

interface ZohoCategoryRaw {
  category_id: string;
  name: string;
  description?: string;
  url?: string;
  parent_category_id?: string;
  visibility?: boolean;
}

interface ZohoCategoriesResponse {
  code: number;
  message: string;
  categories: ZohoCategoryRaw[];
}

export class CategoryRepository {
  private async getImageMap(): Promise<Record<string, string>> {
    const r2 = r2Client();
    if (r2) {
      try {
        const res = await r2.client.send(new GetObjectCommand({ Bucket: r2.bucketName, Key: R2_IMAGES_KEY }));
        const text = await res.Body?.transformToString();
        if (text) return JSON.parse(text);
      } catch (err: unknown) {
        if ((err as { name?: string })?.name !== "NoSuchKey") {
          console.warn("[CategoryRepository] R2 read failed, using project file:", err);
        }
      }
    }
    try {
      const content = await fs.readFile(IMAGES_FILE, "utf-8");
      return JSON.parse(content);
    } catch {
      return {};
    }
  }

  private async saveImageMap(map: Record<string, string>): Promise<void> {
    const json = JSON.stringify(map, null, 2);
    const r2 = r2Client();
    if (r2) {
      try {
        await r2.client.send(
          new PutObjectCommand({ Bucket: r2.bucketName, Key: R2_IMAGES_KEY, Body: json, ContentType: "application/json" }),
        );
      } catch (err) {
        console.error("[CategoryRepository] Failed saving category images to R2:", err);
      }
    }
    try {
      await fs.mkdir(path.dirname(IMAGES_FILE), { recursive: true });
      await fs.writeFile(IMAGES_FILE, json, "utf-8");
    } catch {
      // read-only file system on the hosting platform: R2 above is the stored copy
    }
  }

  async list(): Promise<Category[]> {
    try {
      const http = container.getZohoHttp();
      const res = await http.get<ZohoCategoriesResponse>("categories");
      const rawCategories = res.categories || [];
      const imageMap = await this.getImageMap();

      // Filter out ROOT or invalid categories
      const validRaw = rawCategories.filter(
        (c) => c.category_id !== "-1" && c.name?.toUpperCase() !== "ROOT",
      );
      const nameById = new Map(validRaw.map((c) => [c.category_id, c.name]));

      const validZohoCategories: Category[] = validRaw.map((c, index) => {
        const slug = (c.url || c.name || "")
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "-");
        const parentId =
          c.parent_category_id && c.parent_category_id !== "-1"
            ? c.parent_category_id
            : null;
        return {
          id: c.category_id,
          name: c.name,
          slug,
          description: c.description || null,
          imageUrl: imageMap[slug] || imageMap[c.category_id] || null,
          parentId,
          parentName: parentId ? nameById.get(parentId) || null : null,
          displayOrder: index + 1,
        };
      });

      return validZohoCategories;
    } catch (err) {
      console.error("[CategoryRepository] Failed fetching categories from Zoho Books:", err);
      return [];
    }
  }

  async getBySlug(slug: string): Promise<Category | null> {
    const all = await this.list();
    const clean = slug.toLowerCase().trim();
    const exact = all.find((c) => c.slug.toLowerCase() === clean);
    if (exact) return exact;

    const cleanCompact = clean.replace(/[^a-z0-9]/g, "");
    const compactMatch = all.find(
      (c) =>
        c.slug.replace(/[^a-z0-9]/g, "") === cleanCompact ||
        c.name.toLowerCase().replace(/[^a-z0-9]/g, "") === cleanCompact
    );
    if (compactMatch) return compactMatch;

    return (
      all.find(
        (c) =>
          c.slug.toLowerCase().includes(clean) ||
          clean.includes(c.slug.toLowerCase()) ||
          c.name.toLowerCase().includes(clean) ||
          clean.includes(c.name.toLowerCase())
      ) ?? null
    );
  }

  async upsert(category: Category): Promise<Category> {
    const http = container.getZohoHttp();
    const imageMap = await this.getImageMap();
    const cleanSlug = category.slug.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-");

    // Check if category already exists in Zoho
    const existing = await this.list();
    const match = existing.find(
      (c) =>
        (category.id && c.id === category.id) ||
        c.slug.toLowerCase() === cleanSlug ||
        c.name.toLowerCase() === category.name.trim().toLowerCase(),
    );

    let savedId = category.id;

    if (match && match.id && /^\d+$/.test(match.id)) {
      // Update existing in Zoho
      savedId = match.id;
      await http.put(`categories/${match.id}`, {
        name: category.name.trim(),
        parent_category_id: category.parentId || "-1",
        description: category.description || "",
      });
    } else {
      // Create new in Zoho
      const res = await http.post<{ code: number; category: ZohoCategoryRaw }>("categories", {
        name: category.name.trim(),
        parent_category_id: category.parentId || "-1",
        description: category.description || "",
      });
      if (res.category?.category_id) {
        savedId = res.category.category_id;
      }
    }

    // Save cover image if provided
    if (category.imageUrl) {
      imageMap[cleanSlug] = category.imageUrl;
      if (savedId) imageMap[savedId] = category.imageUrl;
      await this.saveImageMap(imageMap);
    }

    return {
      ...category,
      id: savedId || cleanSlug,
      slug: cleanSlug,
      imageUrl: category.imageUrl || (savedId ? imageMap[savedId] : null) || imageMap[cleanSlug] || null,
    };
  }

  async delete(slugOrId: string): Promise<void> {
    const http = container.getZohoHttp();
    const all = await this.list();
    const target = all.find(
      (c) =>
        c.id === slugOrId ||
        c.slug.toLowerCase() === slugOrId.toLowerCase(),
    );

    if (!target) throw new Error("Category not found. It may already be deleted.");
    if (/^\d+$/.test(target.id)) {
      try {
        await http.delete(`categories/${target.id}`);
      } catch (err) {
        console.error(`[CategoryRepository] Failed deleting category ${target.id} from Zoho:`, err);
        // Report it: hiding this error made the category look deleted while it stayed on the store
        throw new Error("Zoho Books did not delete this category. Please try again.");
      }
    }

    // Clean up image mapping
    const imageMap = await this.getImageMap();
    if (target) {
      delete imageMap[target.slug];
      delete imageMap[target.id];
      await this.saveImageMap(imageMap);
    }
  }
}

export const categoryRepository = new CategoryRepository();
