import { NextRequest } from "next/server";
import { container } from "@/infrastructure/di/container";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ itemId: string }> },
) {
  const { itemId } = await context.params;

  if (!itemId || !itemId.trim()) {
    return new Response(null, {
      status: 404,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  }

  try {
    const image = await container.getZohoItemImage(itemId.trim());

    if (!image || !image.data || image.data.byteLength === 0) {
      return new Response(null, {
        status: 404,
        headers: {
          "Cache-Control": "public, max-age=60, s-maxage=60",
        },
      });
    }

    const hasVersion = request.nextUrl.searchParams.has("v");
    const cacheControl = hasVersion
      ? "public, max-age=31536000, immutable"
      : "public, max-age=3600, s-maxage=3600";

    // Stream binary image with dynamic caching headers
    return new Response(Buffer.from(image.data), {
      status: 200,
      headers: {
        "Content-Type": image.contentType || "image/jpeg",
        "Content-Length": image.data.byteLength.toString(),
        "Cache-Control": cacheControl,
      },
    });
  } catch (error) {
    console.error(`[Zoho Image Proxy] Failed to fetch image for item ${itemId}:`, error);

    // Return 404 with short cache instead of 502 Bad Gateway so browser/CDN doesn't crash or break UI
    return new Response(null, {
      status: 404,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  }
}
