"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { TestimonialVideo } from "@/core/domain/entities/testimonial";
import { container } from "@/infrastructure/di/container";
import { testimonialRepository } from "@/infrastructure/testimonials/testimonial-repository";

export type TestimonialActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

const CreateTestimonialSchema = z.object({
  caption: z.string().optional().nullable(),
  videoUrl: z.string().min(1, "Video URL is required"),
});

export async function createTestimonialAction(
  input: unknown,
): Promise<TestimonialActionResult<TestimonialVideo>> {
  try {
    await container.adminAuth.requireAdmin();

    const parsed = CreateTestimonialSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues.map((i) => i.message).join(", "),
      };
    }

    const created = await testimonialRepository.create({
      caption: parsed.data.caption || null,
      videoUrl: parsed.data.videoUrl,
      active: true,
    });

    revalidatePath("/admin/testimonials");
    revalidatePath("/");

    return { success: true, data: created };
  } catch (err: unknown) {
    console.error("Failed creating testimonial:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to save testimonial.",
    };
  }
}

export async function toggleTestimonialAction(
  id: string,
  active: boolean,
): Promise<TestimonialActionResult<TestimonialVideo>> {
  try {
    await container.adminAuth.requireAdmin();
    const updated = await testimonialRepository.toggleActive(id, active);
    if (!updated) {
      return { success: false, error: "Testimonial not found." };
    }

    revalidatePath("/admin/testimonials");
    revalidatePath("/");

    return { success: true, data: updated };
  } catch (err: unknown) {
    console.error("Failed updating testimonial:", err);
    return { success: false, error: "Failed to update testimonial." };
  }
}

export async function deleteTestimonialAction(
  id: string,
): Promise<TestimonialActionResult<{ message: string }>> {
  try {
    await container.adminAuth.requireAdmin();
    await testimonialRepository.delete(id);

    revalidatePath("/admin/testimonials");
    revalidatePath("/");

    return { success: true, data: { message: "Testimonial deleted." } };
  } catch (err: unknown) {
    console.error("Failed deleting testimonial:", err);
    return { success: false, error: "Failed to delete testimonial." };
  }
}
