import type { Metadata } from "next";
import { connection } from "next/server";
import { TestimonialManager } from "@/components/admin/testimonial-manager";
import { testimonialRepository } from "@/infrastructure/testimonials/testimonial-repository";

export const instant = false;

export const metadata: Metadata = {
  title: "Video Testimonials — Praha Luxe Console",
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage() {
  await connection();
  const testimonials = await testimonialRepository.list();

  return <TestimonialManager initialTestimonials={testimonials} />;
}
