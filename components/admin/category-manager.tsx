"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import {
  FolderPlus,
  ImagePlus,
  Layers,
  Pencil,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  deleteCategoryAction,
  getCategoryUploadUrlAction,
  uploadCategoryCoverAction,
  upsertCategoryAction,
} from "@/app/actions/admin-categories";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/core/domain/entities/category";

interface CategoryManagerProps {
  initialCategories: Category[];
}

export function CategoryManager({ initialCategories }: CategoryManagerProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isPending, startTransition] = useTransition();
  const [uploadingImage, setUploadingImage] = useState(false);

  const openCreateDialog = () => {
    setEditingCategory(null);
    setName("");
    setSlug("");
    setDescription("");
    setImageUrl(null);
    setImageFile(null);
    setImagePreview(null);
    setDialogOpen(true);
  };

  const openEditDialog = (cat: Category) => {
    setEditingCategory(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description || "");
    setImageUrl(cat.imageUrl || null);
    setImageFile(null);
    setImagePreview(cat.imageUrl || null);
    setDialogOpen(true);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingCategory) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      );
    }
  };

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (JPG, PNG, or WebP).");
      return;
    }

    setImageFile(file);
    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !slug.trim()) {
      toast.error("Please provide both category name and slug.");
      return;
    }

    startTransition(async () => {
      let finalImageUrl = imageUrl;

      // 1. If a new image file was picked, upload to R2 under categories/{slug}.jpg
      if (imageFile) {
        setUploadingImage(true);
        try {
          const formData = new FormData();
          formData.append("slug", slug.trim().toLowerCase());
          formData.append("file", imageFile);

          const uploadRes = await uploadCategoryCoverAction(formData);
          if (!uploadRes.success) {
            toast.error(uploadRes.error);
            setUploadingImage(false);
            return;
          }

          finalImageUrl = uploadRes.data.publicUrl;
        } catch (uploadErr) {
          console.error("Failed uploading category cover photo:", uploadErr);
          toast.error("Failed uploading cover photo.");
          setUploadingImage(false);
          return;
        } finally {
          setUploadingImage(false);
        }
      }

      // 2. Save category record
      const res = await upsertCategoryAction({
        id: editingCategory?.id || slug.trim().toLowerCase(),
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim(),
        imageUrl: finalImageUrl,
      });

      if (res.success) {
        toast.success(editingCategory ? "Category updated successfully!" : "Category created successfully!");
        setCategories((prev) => {
          const idx = prev.findIndex((c) => c.slug === res.data.slug);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = res.data;
            return next;
          }
          return [...prev, res.data];
        });
        setDialogOpen(false);
      } else {
        toast.error(res.error);
      }
    });
  };

  const handleDelete = (slugToDelete: string) => {
    if (!confirm(`Are you sure you want to delete this category? Products mapped to it will remain in Zoho Books.`)) {
      return;
    }

    startTransition(async () => {
      const res = await deleteCategoryAction(slugToDelete);
      if (res.success) {
        toast.success("Category deleted successfully.");
        setCategories((prev) => prev.filter((c) => c.slug !== slugToDelete));
      } else {
        toast.error(res.error);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#806638]/80 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#D6B56D]">
              Product Categories
            </h1>
            <Badge variant="outline" className="font-mono text-xs text-[#D6B56D] bg-[#D6B56D]/10 border-[#D6B56D]/25">
              {categories.length} Total
            </Badge>
          </div>
          <p className="text-sm text-[#B8B0A0] mt-1 font-sans">
            Manage your store collections and category cover artwork. Mapped to your inventory via the category attribute.
          </p>
        </div>

        <Button onClick={openCreateDialog} className="gap-2 shadow-xs bg-[#D6B56D] hover:bg-[#E3C477] text-[#1D1D1D] rounded-xl font-semibold cursor-pointer">
          <Plus className="h-4 w-4" />
          <span>New Category</span>
        </Button>
      </div>

      {/* Categories Grid or Empty State */}
      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#806638] p-12 text-center bg-[#1D1D1D] my-8 shadow-xs">
          <Layers className="mx-auto h-10 w-10 text-[#D6B56D]/40 mb-3" />
          <h3 className="font-serif text-lg font-bold text-[#F5F0E6]">No Categories Created Yet</h3>
          <p className="text-xs text-[#B8B0A0] mt-1 max-w-md mx-auto font-sans">
            You haven&apos;t created any categories yet. Click &quot;New Category&quot; above to create your first collection.
          </p>
          <Button onClick={openCreateDialog} className="mt-4 gap-2 text-xs bg-[#D6B56D] hover:bg-[#E3C477] text-[#1D1D1D] rounded-xl font-semibold">
            <Plus className="h-3.5 w-3.5" />
            <span>Create Category</span>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => (
          <Card
  key={cat.slug}
  className="group overflow-hidden rounded-xl border border-[#806638]/70 bg-[#1D1D1D] shadow-[0_4px_14px_rgba(0,0,0,0.3)] hover:border-[#D6B56D] hover:shadow-[0_8px_24px_rgba(214,181,109,0.14)] transition-all duration-300 flex flex-col justify-between p-0 gap-0"
>
            <div>
              {/* Cover Image */}
              <div className="relative aspect-16/10 w-full overflow-hidden rounded-t-xl bg-[#171717] border-b border-[#806638]/70">
                {cat.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center text-[#B8B0A0]/50 p-2 text-center">
                    <Layers className="h-6 w-6 mb-1 opacity-40 text-[#D6B56D]" />
                    <span className="text-[10px] font-sans">No Image</span>
                  </div>
                )}

                <div className="absolute top-1.5 right-1.5">
                  <Badge className="bg-[#1D1D1D]/95 text-[#F5F0E6] text-[9px] font-mono border border-[#806638] backdrop-blur-xs px-1.5 py-0 shadow-2xs">
                    {cat.slug}
                  </Badge>
                </div>
              </div>

              {/* Card Body */}
              <CardHeader className="p-3 pb-1">
                <CardTitle className="text-sm font-bold tracking-tight text-[#F5F0E6] font-serif truncate" title={cat.name}>
                  {cat.name}
                </CardTitle>
                {cat.description && (
                  <CardDescription className="text-[11px] text-[#B8B0A0] line-clamp-1 mt-0.5 font-sans" title={cat.description}>
                    {cat.description}
                  </CardDescription>
                )}
              </CardHeader>
            </div>

            {/* Actions */}
<CardContent className="p-2.5 pt-2 border-t border-[#806638]/60 mt-1 flex items-center justify-between bg-[#171717]">
  <Button
    variant="outline"
    size="sm"
    onClick={() => openEditDialog(cat)}
    className="gap-1.5 text-[11px] h-8 px-3 !bg-[#29251D] !border-[#D6B56D]/70 !text-[#E3C477] hover:!bg-[#3A3020] hover:!border-[#E3C477] hover:!text-[#F5F0E6] rounded-lg font-semibold transition-all cursor-pointer"
  >
    <Pencil className="h-3 w-3" />
    <span>Edit</span>
  </Button>

  <Button
    variant="outline"
    size="icon-sm"
    onClick={() => handleDelete(cat.slug)}
    disabled={isPending}
    className="h-8 w-8 !bg-[#2A1918] !border-[#8F4540]/70 !text-[#E58B83] hover:!bg-[#49201E] hover:!border-[#D46A60] hover:!text-[#FFC0B8] rounded-lg transition-all cursor-pointer p-0"
    title="Delete category"
  >
    <Trash2 className="h-3.5 w-3.5" />
  </Button>
</CardContent>
          </Card>
          ))}
        </div>
      )}

      
      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md bg-[#1D1D1D] text-[#F5F0E6] border border-[#D6B56D]/60 shadow-[0_12px_40px_rgba(0,0,0,0.55)] rounded-2xl">
          <DialogHeader className="border-b border-[#806638]/50 pb-4">
            <DialogTitle className="text-[#E3C477] font-serif text-xl font-bold">
              {editingCategory ? "Edit Category" : "Create New Category"}
            </DialogTitle>
            <DialogDescription className="text-[#B8B0A0] text-xs">
              Upload a cover photo and configure the collection details.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-5 pt-3">
            <Field>
              <FieldLabel htmlFor="catName" className="text-[#E3C477] text-xs font-semibold">
                Category Name *
              </FieldLabel>
              <Input
                id="catName"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Silk Cotton"
                required
                disabled={isPending || uploadingImage}
                className="h-10 bg-[#111111] border-[#806638] text-[#F5F0E6] placeholder:text-[#8D8578] focus-visible:ring-1 focus-visible:ring-[#D6B56D] focus-visible:border-[#D6B56D]"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="catSlug" className="text-[#E3C477] text-xs font-semibold">
                Slug (URL Identifier) *
              </FieldLabel>
              <Input
                id="catSlug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. silk-cotton"
                required
                disabled={isPending || uploadingImage}
                className="h-10 font-mono text-xs bg-[#111111] border-[#806638] text-[#F5F0E6] placeholder:text-[#8D8578] focus-visible:ring-1 focus-visible:ring-[#D6B56D] focus-visible:border-[#D6B56D]"
              />
              <FieldDescription className="text-[#B8B0A0] text-[11px]">
                Unique web-safe URL identifier for this collection.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="catDesc" className="text-[#E3C477] text-xs font-semibold">
                Description
              </FieldLabel>
              <Textarea
                id="catDesc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short tagline for storefront category banner..."
                disabled={isPending || uploadingImage}
                className="resize-none bg-[#111111] border-[#806638] text-[#F5F0E6] placeholder:text-[#8D8578] focus-visible:ring-1 focus-visible:ring-[#D6B56D] focus-visible:border-[#D6B56D]"
              />
            </Field>

            {/* Cover Photo Upload */}
            <div className="space-y-3">
              <FieldLabel className="text-[#E3C477] text-xs font-semibold">
                Category Cover Photo
              </FieldLabel>

              <div className="flex items-center gap-4 p-3 rounded-xl border border-[#806638]/70 bg-[#171717]">
                {imagePreview ? (
                  <div className="relative h-20 w-24 rounded-lg overflow-hidden border border-[#D6B56D]/60 shrink-0 bg-[#111111]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null);
                        setImageUrl(null);
                        setImagePreview(null);
                      }}
                      className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/85 text-[#F5F0E6] flex items-center justify-center border border-[#D6B56D]/50 hover:bg-[#49201E] hover:text-[#FFC0B8] transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : null}

                <label className="cursor-pointer flex-1">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleImageFileSelect}
                    disabled={isPending || uploadingImage}
                  />
                  <div className="flex flex-col items-center justify-center gap-2 min-h-[76px] rounded-lg border border-dashed border-[#D6B56D]/60 bg-[#111111] hover:bg-[#29251D] hover:border-[#E3C477] text-[#E3C477] transition-all px-3 py-3">
                    <UploadCloud className="h-5 w-5" />
                    <span className="text-xs font-semibold">
                      {imagePreview ? "Change Photo" : "Upload Cover Photo"}
                    </span>
                    <span className="text-[10px] text-[#B8B0A0]">
                      JPG, PNG or WebP
                    </span>
                  </div>
                </label>
              </div>

              <p className="text-[11px] text-[#B8B0A0]">
                Saved to <code className="text-[#E3C477]">categories/{slug || "slug"}.jpg</code> in your R2 bucket.
              </p>
            </div>

            <DialogFooter className="border-t border-[#806638]/60 pt-4 mt-5 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                disabled={isPending || uploadingImage}
                className="!bg-[#29251D] !text-[#F5F0E6] !border-[#806638] hover:!bg-[#3A3020] hover:!border-[#D6B56D] hover:!text-[#E3C477] rounded-lg font-semibold"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={isPending || uploadingImage}
                className="gap-2 bg-[#D6B56D] text-[#1D1D1D] hover:bg-[#E3C477] font-bold rounded-lg shadow-[0_2px_10px_rgba(214,181,109,0.15)]"
              >
                {isPending || uploadingImage ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>{editingCategory ? "Update Category" : "Create Category"}</span>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
