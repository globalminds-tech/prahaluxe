"use client";

import { useState, useTransition } from "react";
import {
  Eye,
  EyeOff,
  Film,
  Plus,
  Trash2,
  UploadCloud,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  createTestimonialAction,
  deleteTestimonialAction,
  toggleTestimonialAction,
} from "@/app/actions/admin-testimonials";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { TestimonialVideo } from "@/core/domain/entities/testimonial";

interface TestimonialManagerProps {
  initialTestimonials: TestimonialVideo[];
}

export function TestimonialManager({ initialTestimonials }: TestimonialManagerProps) {
  const [testimonials, setTestimonials] = useState<TestimonialVideo[]>(initialTestimonials);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [caption, setCaption] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [isPending, startTransition] = useTransition();

  const openCreateDialog = () => {
    setCaption("");
    setVideoUrl("");
    setVideoFile(null);
    setVideoPreview(null);
    setDialogOpen(true);
  };

  const handleVideoFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      toast.error("Please select a valid video file (MP4, WebM, or MOV).");
      return;
    }

    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!videoFile && !videoUrl.trim()) {
      toast.error("Please upload a testimonial video or paste a video URL.");
      return;
    }

    startTransition(async () => {
      let finalVideoUrl = videoUrl.trim();

      if (videoFile) {
        setUploading(true);
        try {
          const formData = new FormData();
          formData.append("file", videoFile);

          const uploadRes = await fetch("/api/admin/testimonials/upload", {
            method: "POST",
            body: formData,
          });
          const json = await uploadRes.json();
          if (!uploadRes.ok || !json.success) {
            toast.error(json.error || "Failed to upload testimonial video.");
            setUploading(false);
            return;
          }
          finalVideoUrl = json.data.publicUrl;
        } catch (err) {
          console.error("Failed uploading testimonial video:", err);
          toast.error("Failed uploading testimonial video.");
          setUploading(false);
          return;
        } finally {
          setUploading(false);
        }
      }

      const res = await createTestimonialAction({
        caption: caption.trim() || null,
        videoUrl: finalVideoUrl,
      });

      if (res.success) {
        toast.success("Testimonial video uploaded and published to homepage!");
        setTestimonials((prev) => [res.data, ...prev]);
        setDialogOpen(false);
      } else {
        toast.error(res.error);
      }
    });
  };

  const handleToggle = (item: TestimonialVideo) => {
    startTransition(async () => {
      const res = await toggleTestimonialAction(item.id, !item.active);
      if (res.success) {
        setTestimonials((prev) =>
          prev.map((t) => (t.id === item.id ? res.data : t)),
        );
        toast.success(res.data.active ? "Shown on homepage." : "Hidden from homepage.");
      } else {
        toast.error(res.error);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this testimonial video?")) return;
    startTransition(async () => {
      const res = await deleteTestimonialAction(id);
      if (res.success) {
        setTestimonials((prev) => prev.filter((t) => t.id !== id));
        toast.success("Testimonial deleted.");
      } else {
        toast.error(res.error);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CCBB]/80 pb-5">
        <div className="admin-heading">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1712]">
              Video Testimonials
            </h1>
            <Badge
              variant="outline"
              className="font-mono text-xs text-[#1C1712] bg-[#111111]/10 border-[#1C1712]/25"
            >
              {testimonials.length} Total
            </Badge>
          </div>
          <p className="text-sm text-[#6B5A4A] mt-1 font-sans">
            Upload customer testimonial videos to showcase directly on the Praha Luxe homepage.
          </p>
        </div>

        <Button
          onClick={openCreateDialog}
          className="gap-2 shadow-xs bg-[#E2B85C] hover:bg-[#F7D174] text-[#111111] rounded-xl font-semibold cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Upload Testimonial Video</span>
        </Button>
      </div>

      {/* Empty State or Grid */}
      {testimonials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D5CCBB] p-12 text-center bg-[#FFFCF5] my-8 shadow-xs">
          <Film className="mx-auto h-10 w-10 text-[#1C1712]/40 mb-3" />
          <h3 className="font-serif text-lg font-bold text-[#30251F]">
            No Testimonial Videos Yet
          </h3>
          <p className="text-xs text-[#6B5A4A] mt-1 max-w-md mx-auto font-sans">
            Upload customer video reviews (MP4, WebM, or MOV) to display them in the homepage Testimonials section.
          </p>
          <Button
            onClick={openCreateDialog}
            className="mt-4 gap-2 text-xs bg-[#E2B85C] hover:bg-[#F7D174] text-[#111111] rounded-xl font-semibold"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Upload First Video</span>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {testimonials.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden rounded-xl border border-[#D5CCBB] bg-[#FFFCF5] shadow-xs flex flex-col justify-between p-0 gap-0"
            >
              <div>
                <div className="relative aspect-[4/5] w-full bg-[#161310] overflow-hidden border-b border-[#D5CCBB]">
                  <video
                    src={item.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge
                      className={
                        item.active
                          ? "bg-amber-700/90 text-white border-0 text-[10px]"
                          : "bg-neutral-700/90 text-white border-0 text-[10px]"
                      }
                    >
                      {item.active ? "Visible" : "Hidden"}
                    </Badge>
                  </div>
                </div>

                {item.caption && (
                  <CardHeader className="p-3.5 pb-2">
                    <p className="text-xs text-[#6B5A4A] line-clamp-2">
                      &ldquo;{item.caption}&rdquo;
                    </p>
                  </CardHeader>
                )}
              </div>

              <CardContent className="p-3 pt-2 border-t border-[#D5CCBB]/50 flex items-center justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleToggle(item)}
                  disabled={isPending}
                  className="gap-1.5 text-[11px] h-7 px-2.5 border-[#D5CCBB] text-[#1C1712] hover:bg-[#111111]/8 rounded-lg cursor-pointer"
                >
                  {item.active ? (
                    <>
                      <EyeOff className="h-3 w-3" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3" />
                      <span>Show</span>
                    </>
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => handleDelete(item.id)}
                  disabled={isPending}
                  className="h-7 w-7 text-red-700 hover:bg-red-50 hover:text-red-800 rounded-lg cursor-pointer p-0"
                  title="Delete testimonial"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Upload Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Testimonial Video</DialogTitle>
            <DialogDescription>
              Upload a customer video testimonial to display on the homepage.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <Field>
              <FieldLabel htmlFor="custCaption">Short Quote / Caption</FieldLabel>
              <Textarea
                id="custCaption"
                rows={2}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g. Loved the Kanchipuram saree drape for my sister's wedding!"
                disabled={isPending || uploading}
              />
            </Field>

            {/* Video Upload */}
            <div className="space-y-2">
              <FieldLabel>Testimonial Video *</FieldLabel>
              {videoPreview ? (
                <div className="relative rounded-xl overflow-hidden border border-border bg-black">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full max-h-52 object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setVideoFile(null);
                      setVideoPreview(null);
                    }}
                    className="absolute top-2 right-2 h-6 w-6 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer block">
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/*"
                    className="hidden"
                    onChange={handleVideoFileSelect}
                    disabled={isPending || uploading}
                  />
                  <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-5 hover:bg-muted/30 transition-colors text-center">
                    <UploadCloud className="h-6 w-6 text-muted-foreground" />
                    <span className="text-xs font-medium">
                      Click to choose video (MP4, WebM, MOV)
                    </span>
                  </div>
                </label>
              )}

              {!videoFile && (
                <div className="pt-1">
                  <Input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="Or paste direct video URL (https://...)"
                    className="text-xs"
                    disabled={isPending || uploading}
                  />
                </div>
              )}
            </div>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                disabled={isPending || uploading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending || uploading} className="gap-2">
                {isPending || uploading ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Video className="h-4 w-4" />
                    <span>Publish Video</span>
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
