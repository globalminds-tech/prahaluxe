
"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
  EyeOff,
  MoreHorizontal,
  Package,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { deleteProductAction, syncCatalogAction, toggleProductStatusAction } from "@/app/actions/admin-products";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";

export interface SerializedProduct {
  id: string;
  sku: string;
  name: string;
  description: string;
  priceFormatted: string;
  priceMinor: number;
  costPriceFormatted?: string | null;
  costPriceMinor?: number | null;
  stock: number;
  category?: string | null;
  tags: readonly string[];
  status: "active" | "inactive";
  primaryImageUrl: string | null;
  galleryCount: number;
  createdAt?: string | null;
  offer: {
    active: boolean;
    type: "percent" | "flat";
    value: number;
    label: string;
    expiry: string | null;
  } | null;
}

interface ProductTableProps {
  products: SerializedProduct[];
  zohoOrgId?: string;
  hideZoho?: boolean;
}

export function ProductTable({ products, zohoOrgId, hideZoho = false }: ProductTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isSyncing, startSync] = useTransition();
  const [, startToggle] = useTransition();
  const [, startDelete] = useTransition();

  const handleDelete = (product: SerializedProduct) => {
    const confirmed = window.confirm(
      `Delete "${product.name}" (${product.sku}) from Zoho Books? This cannot be undone.`,
    );
    if (!confirmed) return;

    startDelete(async () => {
      const res = await deleteProductAction(product.id);
      if (res.success) {
        toast.success(`"${product.name}" deleted`);
      } else {
        toast.error(res.error || "Failed to delete product");
      }
    });
  };

  const handleToggleStatus = (id: string, newStatus: "active" | "inactive") => {
    startToggle(async () => {
      const res = await toggleProductStatusAction(id, newStatus);
      if (res.success) {
        toast.success(`Product marked as ${newStatus}`);
      } else {
        toast.error(res.error || "Failed to update status");
      }
    });
  };

  const handleSync = () => {
    startSync(async () => {
      const res = await syncCatalogAction();
      if (res.success) {
        toast.success(res.data.message);
      } else {
        toast.error(res.error);
      }
    });
  };

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      // 1. Sort by createdAt descending if both have valid timestamps
      if (a.createdAt && b.createdAt) {
        const timeA = new Date(a.createdAt).getTime();
        const timeB = new Date(b.createdAt).getTime();
        if (!isNaN(timeA) && !isNaN(timeB) && timeA !== timeB) {
          return timeB - timeA;
        }
      }
      if (a.createdAt && !b.createdAt) return -1;
      if (!a.createdAt && b.createdAt) return 1;

      // 2. Fallback to numeric Zoho item_id descending
      const numA = Number(a.id);
      const numB = Number(b.id);
      if (!isNaN(numA) && !isNaN(numB) && numA !== numB) {
        return numB - numA;
      }

      return b.id.localeCompare(a.id);
    });
  }, [products]);

  const filtered = sortedProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus =
      statusFilter === "all" ? true : p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const paginatedProducts = filtered.slice(startIndex, endIndex);

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (status: "all" | "active" | "inactive") => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#D6B56D] pointer-events-none" />
            <Input
              placeholder="Search by name, SKU or tag..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9 bg-[#171717] border-[#806638]/50 text-[#F0E7D5] placeholder:text-[#B8B0A0]/60 focus-visible:border-[#D6B56D] focus-visible:ring-[#D6B56D]/30 rounded-xl shadow-2xs h-10"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#171717] p-1 rounded-xl border border-[#806638]/50 text-xs shadow-2xs">
            <button
              type="button"
              onClick={() => handleStatusFilterChange("all")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                statusFilter === "all"
                  ? "bg-[#D6B56D] text-[#111111] shadow-xs"
                  : "text-[#B8B0A0] hover:text-[#E3C477] hover:bg-[#29251D]"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => handleStatusFilterChange("active")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                statusFilter === "active"
                  ? "bg-[#D6B56D] text-[#111111] shadow-xs"
                  : "text-[#B8B0A0] hover:text-[#E3C477] hover:bg-[#29251D]"
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => handleStatusFilterChange("inactive")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                statusFilter === "inactive"
                  ? "bg-[#D6B56D] text-[#111111] shadow-xs"
                  : "text-[#B8B0A0] hover:text-[#E3C477] hover:bg-[#29251D]"
              }`}
            >
              Inactive
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSync}
            disabled={isSyncing}
            className="gap-2 border-[#806638]/60 bg-[#1D1D1D] hover:bg-[#29251D] hover:border-[#D6B56D] text-[#D6B56D] hover:text-[#E3C477] rounded-xl shadow-2xs font-medium h-10"
          >
            {isSyncing ? (
              <Spinner className="h-4 w-4" />
            ) : (
              <RefreshCw className="h-4 w-4 text-[#D6B56D]" />
            )}
            <span>Purge & Sync Cache</span>
          </Button>

          <Link
            href="/admin/products/new"
            className={buttonVariants({
              size: "sm",
              className:
                "gap-1.5 bg-[#D6B56D] hover:bg-[#E3C477] text-[#111111] rounded-xl shadow-xs font-semibold h-10 border border-[#D6B56D]",
            })}
          >
            <Package className="h-4 w-4" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* Products Table Card */}
      <div className="rounded-2xl border border-[#806638]/50 bg-[#1D1D1D] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
        <Table>
          <TableHeader className="bg-[#171717] border-b border-[#806638]/50">
            <TableRow className="hover:bg-transparent border-[#806638]/40">
              <TableHead className="w-[80px] font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Image</TableHead>
              <TableHead className="font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Product & SKU</TableHead>
              <TableHead className="font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Price</TableHead>
              <TableHead className="font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Stock</TableHead>
              <TableHead className="font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Status</TableHead>
              <TableHead className="text-right w-[80px] font-semibold text-[#E3C477] text-xs uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow className="border-[#806638]/30">
                <TableCell colSpan={6} className="h-48 text-center text-[#B8B0A0]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Package className="h-8 w-8 text-[#D6B56D]/50" />
                    <p className="font-medium text-[#F0E7D5]">No products found</p>
                    <p className="text-xs text-[#B8B0A0] max-w-sm">
                      {search
                        ? `No items match the search term "${search}".`
                        : "There are no products in Zoho Books or catalog yet. Click Add Product to create your first item."}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedProducts.map((product) => {
                const zohoItemUrl = zohoOrgId
                  ? `https://books.zoho.in/app#/items/${product.id}?organization_id=${zohoOrgId}`
                  : `https://books.zoho.in/app#/items/${product.id}`;

                return (
                  <TableRow
                    key={product.id}
                    className="group hover:bg-[#29251D]/60 border-b border-[#806638]/30 transition-colors"
                  >
                    {/* Primary Image Thumbnail */}
                    <TableCell>
                      <div className="relative h-12 w-12 rounded-xl border border-[#806638]/50 bg-[#171717] overflow-hidden flex items-center justify-center shadow-2xs">
                        {product.primaryImageUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={product.primaryImageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <Package className="h-5 w-5 text-[#D6B56D]/50" />
                        )}
                      </div>
                    </TableCell>

                    {/* Name & SKU */}
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="font-serif font-semibold text-[15px] text-[#F0E7D5] hover:text-[#E3C477] transition-colors line-clamp-1"
                        >
                          {product.name}
                        </Link>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-mono text-[11px] text-[#B8B0A0] bg-[#29251D] px-2 py-0.5 rounded border border-[#806638]/40">
                            {product.sku}
                          </span>
                          {product.category && (
                            <Badge
                              variant="outline"
                              className="text-[10px] font-mono px-2 py-0.5 uppercase border-[#806638]/60 text-[#E3C477] bg-[#29251D] rounded-full font-medium"
                            >
                              {product.category}
                            </Badge>
                          )}
                          {product.offer?.active && (
                            <span className="text-[10px] px-2 py-0.5 font-bold bg-[#D6B56D]/15 text-[#E3C477] border border-[#806638]/60 rounded-full">
                              Offer: {product.offer.label || (product.offer.type === "percent" ? `${product.offer.value}% OFF` : `₹${product.offer.value} OFF`)}
                            </span>
                          )}
                          {product.tags && product.tags.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap">
                              {product.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="secondary"
                                  className="text-[10px] px-2 py-0.5 font-normal bg-[#29251D] text-[#B8B0A0] border border-[#806638]/30 rounded-full capitalize"
                                >
                                  {tag.replace(/_/g, " ")}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* Price */}
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold font-mono text-sm text-[#D6B56D]">
                          {product.priceFormatted}
                        </span>
                        {!hideZoho && product.costPriceFormatted && (
                          <span className="text-[11px] font-mono text-[#B8B0A0]">
                            Cost: {product.costPriceFormatted}
                          </span>
                        )}
                      </div>
                    </TableCell>

                    {/* Stock */}
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            product.stock > 5
                              ? "bg-[#D6B56D]"
                              : product.stock > 0
                                ? "bg-[#E3C477]"
                                : "bg-red-500"
                          }`}
                        />
                        <span className="font-mono text-xs font-medium text-[#D8CFBD]">
                          {product.stock > 0 ? `${product.stock} units` : "Out of stock"}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant={product.status === "active" ? "default" : "secondary"}
                        className={`capitalize text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          product.status === "active"
                            ? "bg-[#D6B56D]/15 text-[#E3C477] border border-[#806638]/60"
                            : "bg-[#29251D] text-[#B8B0A0] border border-[#806638]/40"
                        }`}
                      >
                        {product.status}
                      </Badge>
                    </TableCell>

                    {/* Actions dropdown */}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-[#B8B0A0] hover:text-[#E3C477] hover:bg-[#29251D] rounded-lg"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          }
                        />
                        <DropdownMenuContent
                          align="end"
                          className="w-48 bg-[#1D1D1D] border-[#806638]/60 text-[#F0E7D5] shadow-xl rounded-xl"
                        >
                          <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-xs text-[#B8B0A0] font-medium">
                              Product Actions
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                              render={
                                <Link
                                  href={`/admin/products/${product.id}`}
                                  className="flex items-center gap-2 text-xs text-[#D8CFBD] hover:text-[#E3C477] focus:text-[#E3C477]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span>Edit Product</span>
                                </Link>
                              }
                            />
                            <DropdownMenuItem
                              onClick={() =>
                                handleToggleStatus(
                                  product.id,
                                  product.status === "active" ? "inactive" : "active",
                                )
                              }
                              className="flex items-center gap-2 cursor-pointer text-xs text-[#D8CFBD] hover:text-[#E3C477] focus:text-[#E3C477] focus:bg-[#29251D]"
                            >
                              {product.status === "active" ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5 text-[#B8B0A0]" />
                                  <span>Mark as Inactive</span>
                                </>
                              ) : (
                                <>
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D6B56D]" />
                                  <span>Mark as Active</span>
                                </>
                              )}
                            </DropdownMenuItem>
                            {!hideZoho && (
                              <DropdownMenuItem
                                render={
                                  <a
                                    href={zohoItemUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-xs text-[#D8CFBD] hover:text-[#E3C477] focus:text-[#E3C477]"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>View in Zoho</span>
                                  </a>
                                }
                              />
                            )}
                            <DropdownMenuItem
                              onClick={() => handleDelete(product)}
                              className="flex items-center gap-2 cursor-pointer text-xs text-red-400 focus:text-red-300 focus:bg-red-950/40"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Delete Product</span>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Controls */}
      {totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-[#1D1D1D] border border-[#806638]/50 rounded-2xl shadow-2xs text-xs">
          <div className="flex items-center gap-4 text-[#B8B0A0]">
            <span>
              Showing <span className="font-semibold text-[#D6B56D]">{startIndex + 1}</span>–
              <span className="font-semibold text-[#D6B56D]">{endIndex}</span> of{" "}
              <span className="font-semibold text-[#D6B56D]">{totalItems}</span> sarees
            </span>

            <div className="flex items-center gap-1.5">
              <span>Per page:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-[#171717] border border-[#806638]/50 text-[#D8CFBD] rounded-lg px-2 py-1 text-xs font-medium focus:border-[#D6B56D] focus:outline-none cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage(1)}
              disabled={safeCurrentPage === 1}
              aria-label="First Page"
              className="h-8 w-8 rounded-lg border-[#806638]/50 bg-[#171717] text-[#D6B56D] hover:bg-[#29251D] hover:text-[#E3C477] disabled:opacity-40 cursor-pointer"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage === 1}
              aria-label="Previous Page"
              className="h-8 w-8 rounded-lg border-[#806638]/50 bg-[#171717] text-[#D6B56D] hover:bg-[#29251D] hover:text-[#E3C477] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <span className="px-3 py-1 font-mono font-medium text-xs text-[#E3C477] bg-[#29251D] rounded-lg border border-[#806638]/50">
              Page {safeCurrentPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage === totalPages}
              aria-label="Next Page"
              className="h-8 w-8 rounded-lg border-[#806638]/50 bg-[#171717] text-[#D6B56D] hover:bg-[#29251D] hover:text-[#E3C477] disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage(totalPages)}
              disabled={safeCurrentPage === totalPages}
              aria-label="Last Page"
              className="h-8 w-8 rounded-lg border-[#806638]/50 bg-[#171717] text-[#D6B56D] hover:bg-[#29251D] hover:text-[#E3C477] disabled:opacity-40 cursor-pointer"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
