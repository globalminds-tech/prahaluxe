
"use client";

import { useState, useMemo, useTransition } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  MessageSquare,
  Package,
  Search,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toggleReviewVisibilityAction } from "@/app/actions/reviews";

export interface SerializedReviewItem {
  id: string;
  sku: string;
  invoiceId: string;
  rating: number;
  title: string | null;
  comment: string;
  authorName: string;
  createdAt: string;
  hidden?: boolean;
}

export interface ReviewProductInfo {
  name: string;
  slug: string;
  imageUrl?: string | null;
}

interface ReviewManagerProps {
  initialReviews: SerializedReviewItem[];
  productsMap: Record<string, ReviewProductInfo>;
}

export function ReviewManager({ initialReviews, productsMap }: ReviewManagerProps) {
  const [reviews, setReviews] = useState<SerializedReviewItem[]>(initialReviews);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "visible" | "hidden">("all");
  const [ratingFilter, setRatingFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const pageSize = 10;

  // Overview stats
  const totalCount = reviews.length;
  const hiddenCount = reviews.filter((r) => r.hidden).length;
  const visibleCount = totalCount - hiddenCount;
  const averageRating = useMemo(() => {
    const visible = reviews.filter((r) => !r.hidden);
    if (visible.length === 0) return 0;
    const sum = visible.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / visible.length) * 10) / 10;
  }, [reviews]);

  // Filtered reviews
  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (statusFilter === "visible" && r.hidden) return false;
      if (statusFilter === "hidden" && !r.hidden) return false;

      if (ratingFilter !== "all" && r.rating !== parseInt(ratingFilter, 10)) {
        return false;
      }

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const pInfo = productsMap[r.sku.toLowerCase()];
        const matchesSku = r.sku.toLowerCase().includes(q);
        const matchesAuthor = r.authorName.toLowerCase().includes(q);
        const matchesComment = r.comment.toLowerCase().includes(q);
        const matchesTitle = (r.title || "").toLowerCase().includes(q);
        const matchesProduct = (pInfo?.name || "").toLowerCase().includes(q);

        return matchesSku || matchesAuthor || matchesComment || matchesTitle || matchesProduct;
      }

      return true;
    });
  }, [reviews, statusFilter, ratingFilter, search, productsMap]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const paginatedReviews = filteredReviews.slice(startIndex, startIndex + pageSize);

  const handleToggle = (review: SerializedReviewItem) => {
    const nextHidden = !review.hidden;

    setReviews((prev) =>
      prev.map((r) => (r.id === review.id ? { ...r, hidden: nextHidden } : r)),
    );

    startTransition(async () => {
      const res = await toggleReviewVisibilityAction(review.id, review.sku, nextHidden);
      if (res.success) {
        toast.success(
          nextHidden
            ? `Review hidden from storefront`
            : `Review made visible on storefront`,
        );
      } else {
        setReviews((prev) =>
          prev.map((r) => (r.id === review.id ? { ...r, hidden: review.hidden } : r)),
        );
        toast.error(res.error || "Failed to update review visibility");
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#E3C477]">
            Customer Reviews & Moderation
          </h1>
          <p className="text-xs sm:text-sm text-[#B8B0A0] mt-1">
            All reviews are stored in Cloudflare R2 and visible by default. You can hide inappropriate or unverified reviews from the storefront at any time.
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="group transform-gpu [transform-style:preserve-3d] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-[#B8B0A0]">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-[#E3C477] transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_7px_rgba(214,181,109,0.65)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F5EAD2]">{totalCount}</div>
            <p className="text-[11px] text-[#918B80] mt-0.5">Across all catalog sarees</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-[#E3C477]">Publicly Visible</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-[#D6B56D] transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_7px_rgba(214,181,109,0.65)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#E3C477]">{visibleCount}</div>
            <p className="text-[11px] text-[#B8B0A0] mt-0.5">Live on customer product pages</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-[#D6B56D]">Hidden Reviews</CardTitle>
            <EyeOff className="h-4 w-4 text-[#B89A65] transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_7px_rgba(214,181,109,0.65)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#D6B56D]">{hiddenCount}</div>
            <p className="text-[11px] text-[#B8B0A0] mt-0.5">Hidden by store admin</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-[#B8B0A0]">Average Rating</CardTitle>
            <Star className="h-4 w-4 fill-[#D6B56D] text-[#D6B56D] transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_7px_rgba(214,181,109,0.65)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F5EAD2]">
              {averageRating > 0 ? averageRating.toFixed(1) : "—"}
            </div>
            <p className="text-[11px] text-[#918B80] mt-0.5">Calculated from visible reviews</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border border-[#806638]/50 bg-[#1D1D1D] p-3 sm:p-4 space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A0]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by customer name, comment, or SKU..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-[#171717] border border-[#806638]/60 rounded-xl text-[#F5EAD2] placeholder:text-[#8F887B] focus:outline-none focus:ring-2 focus:ring-[#D6B56D]/30 focus:border-[#D6B56D]"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#B8B0A0] hover:text-[#E3C477]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Pills */}
            <div className="inline-flex rounded-xl bg-[#171717] border border-[#806638]/60 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === "all"
                    ? "bg-[#D6B56D] text-[#111111] font-semibold"
                    : "text-[#B8B0A0] hover:text-[#E3C477]"
                }`}
              >
                All ({totalCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("visible");
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === "visible"
                    ? "bg-[#D6B56D] text-[#111111] font-semibold"
                    : "text-[#B8B0A0] hover:text-[#E3C477]"
                }`}
              >
                Visible ({visibleCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("hidden");
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === "hidden"
                    ? "bg-[#D6B56D] text-[#111111] font-semibold"
                    : "text-[#B8B0A0] hover:text-[#E3C477]"
                }`}
              >
                Hidden ({hiddenCount})
              </button>
            </div>

            {/* Rating Filter Dropdown */}
            <select
              value={ratingFilter}
              onChange={(e) => {
                setRatingFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs bg-[#171717] border border-[#806638]/60 text-[#F5EAD2] rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#D6B56D]/30 font-medium"
            >
              <option value="all">All Star Ratings</option>
              <option value="5">5 Stars only</option>
              <option value="4">4 Stars only</option>
              <option value="3">3 Stars only</option>
              <option value="2">2 Stars only</option>
              <option value="1">1 Star only</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Reviews List */}
      {paginatedReviews.length === 0 ? (
        <Card className="border border-[#806638]/50 bg-[#1D1D1D] p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[#D6B56D]/10 text-[#E3C477] flex items-center justify-center mx-auto mb-3">
            <MessageSquare className="w-6 h-6 opacity-80" />
          </div>
          <p className="font-serif text-base font-semibold text-[#E3C477]">No reviews match your filters</p>
          <p className="text-xs text-[#B8B0A0] mt-1 max-w-sm mx-auto">
            {search || statusFilter !== "all" || ratingFilter !== "all"
              ? "Try adjusting your search terms or filter selection."
              : "When customers complete a purchase and submit feedback via their review invitation link, reviews will show here."}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {paginatedReviews.map((r) => {
            const product = productsMap[r.sku.toLowerCase()];
            const isHidden = Boolean(r.hidden);

            return (
              <Card
                key={r.id}
                className={`border transition-all bg-[#1D1D1D] shadow-2xs ${
                  isHidden
                    ? "border-[#B89A65]/60"
                    : "border-[#806638]/50 hover:border-[#D6B56D]/80"
                }`}
              >
                <CardContent className="p-4 sm:p-5">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    {/* Left: Product & Review details */}
                    <div className="flex gap-3 sm:gap-4 items-start min-w-0 flex-1">
                      {/* Product Thumbnail */}
                      <div className="relative w-12 h-14 sm:w-14 sm:h-16 rounded-xl bg-[#171717] overflow-hidden shrink-0 border border-[#806638]/50">
                        {product?.imageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-5 h-5 text-[#B8B0A0]" />
                          </div>
                        )}
                      </div>

                      {/* Content Column */}
                      <div className="min-w-0 flex-1 space-y-1.5">
                        {/* Product Name & SKU Link */}
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {product?.slug ? (
                            <Link
                              href={`/products/${product.slug}`}
                              target="_blank"
                              className="font-medium text-xs sm:text-sm text-[#E3C477] hover:text-[#F5EAD2] hover:underline"
                            >
                              {product.name}
                            </Link>
                          ) : (
                            <span className="font-medium text-xs sm:text-sm text-[#F5EAD2]">{product?.name || r.sku}</span>
                          )}
                          <span className="text-[10px] font-mono text-[#B8B0A0] bg-[#171717] border border-[#806638]/40 px-1.5 py-0.5 rounded">
                            SKU: {r.sku}
                          </span>
                        </div>

                        {/* Rating Stars + Customer Details */}
                        <div className="flex items-center gap-2 flex-wrap text-xs">
                          <div className="flex items-center text-[#D6B56D]">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= r.rating
                                    ? "fill-[#D6B56D] text-[#D6B56D]"
                                    : "text-[#655F55]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-semibold text-[#F5EAD2]">{r.authorName}</span>
                          <span className="text-[10px] text-[#E3C477] bg-[#D6B56D]/10 px-1.5 py-0.5 rounded border border-[#806638]/50 inline-flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-[#D6B56D]" />
                            Verified
                          </span>
                          <span className="text-[11px] text-[#B8B0A0]">
                            {new Date(r.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        </div>

                        {/* Review Title */}
                        {r.title && (
                          <p className="font-serif font-semibold text-xs sm:text-sm text-[#E3C477] pt-0.5">
                            {r.title}
                          </p>
                        )}

                        {/* Review Comment */}
                        <p className="text-xs text-[#E5DED1] leading-relaxed whitespace-pre-line bg-[#171717] p-2.5 rounded-xl border border-[#806638]/40">
                          {r.comment}
                        </p>
                      </div>
                    </div>

                    {/* Right: Status badge & Toggle Button */}
                    <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#806638]/40">
                      {/* Status Badge */}
                      {isHidden ? (
                        <Badge
                          variant="outline"
                          className="text-[10px] px-2 py-0.5 bg-[#B89A65]/10 text-[#D6B56D] border-[#B89A65]/60 font-medium inline-flex items-center gap-1"
                        >
                          <EyeOff className="w-3 h-3 text-[#D6B56D]" />
                          <span>Hidden from Store</span>
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="text-[10px] px-2 py-0.5 bg-[#D6B56D]/10 text-[#E3C477] border-[#806638]/60 font-medium inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3 text-[#D6B56D]" />
                          <span>Visible on Store</span>
                        </Badge>
                      )}

                      {/* Action Toggle Button */}
                      <Button
                        type="button"
                        size="sm"
                        variant={isHidden ? "default" : "outline"}
                        disabled={isPending}
                        onClick={() => handleToggle(r)}
                        className={`text-xs h-8 px-3 rounded-xl gap-1.5 font-medium transition-all cursor-pointer ${
                          isHidden
                            ? "bg-[#D6B56D] hover:bg-[#E3C477] text-[#111111] border border-[#D6B56D]"
                            : "text-[#E3C477] border border-[#806638]/70 bg-[#171717] hover:bg-[#D6B56D]/10 hover:text-[#F5EAD2]"
                        }`}
                      >
                        {isHidden ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Make Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide Review</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-3 px-1 text-xs text-[#B8B0A0]">
              <div>
                Showing <span className="font-semibold text-[#F5EAD2]">{startIndex + 1}</span> to{" "}
                <span className="font-semibold text-[#F5EAD2]">
                  {Math.min(startIndex + pageSize, filteredReviews.length)}
                </span>{" "}
                of <span className="font-semibold text-[#F5EAD2]">{filteredReviews.length}</span> reviews
              </div>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safeCurrentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="h-8 px-2.5 rounded-lg border-[#806638]/60 bg-[#171717] text-[#E3C477] hover:bg-[#D6B56D]/10 hover:text-[#F5EAD2]"
                >
                  <ChevronLeft className="h-3.5 w-3.5 mr-1" />
                  <span>Prev</span>
                </Button>

                <span className="px-2 font-mono font-medium text-[#E3C477]">
                  {safeCurrentPage} / {totalPages}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={safeCurrentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="h-8 px-2.5 rounded-lg border-[#806638]/60 bg-[#171717] text-[#E3C477] hover:bg-[#D6B56D]/10 hover:text-[#F5EAD2]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
