
import type { Metadata } from "next";
import { connection } from "next/server";
import { AlertCircle, CheckCircle2, EyeOff, Package } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductTable, type SerializedProduct } from "@/components/admin/product-table";
import { Money } from "@/core/domain/value-objects/money";
import { container } from "@/infrastructure/di/container";

export const instant = false;

export const metadata: Metadata = {
  title: "Product Catalog Management",
  robots: { index: false, follow: false },
};

export default async function AdminProductsPage() {
  await connection();
  const session = await container.adminAuth.getCurrentSession();
  const zohoOrgId = container.getZohoOrgId();
  let products: SerializedProduct[] = [];
  let errorNotice: string | null = null;

  try {
    const listUseCase = container.listAdminProducts();
    const domainProducts = await listUseCase.execute();
    products = domainProducts.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      description: p.description,
      priceFormatted: `₹${(p.price.minor / 100).toLocaleString("en-IN")}`,
      priceMinor: p.price.minor,
      costPriceFormatted: p.costPrice
        ? `₹${(p.costPrice.minor / 100).toLocaleString("en-IN")}`
        : null,
      costPriceMinor: p.costPrice?.minor ?? null,
      stock: p.stock,
      category: p.category ?? null,
      tags: p.tags,
      status: p.status,
      primaryImageUrl: p.primaryImageUrl,
      galleryCount: p.gallery.length,
      createdAt: p.createdAt ?? null,
      offer: p.offer
        ? {
            active: p.offer.active,
            type: p.offer.type,
            value:
              p.offer.type === "percent"
                ? p.offer.percent
                : Money.toMajor(p.offer.amount),
            label: p.offer.label,
            expiry: p.offer.expiry ?? null,
          }
        : null,
    }));
  } catch (err: unknown) {
    console.error("Failed to load products from Zoho Books:", err);
    errorNotice =
      err instanceof Error
        ? err.message
        : "Failed to connect to Zoho Books API. Check your environment variables.";
  }

  // Calculate stats
  const totalCount = products.length;
  const activeCount = products.filter((p) => p.status === "active").length;
  const inactiveCount = products.filter((p) => p.status === "inactive").length;
  const inStockCount = products.filter((p) => p.stock > 0).length;

  return (
    <div className="min-h-screen space-y-6 bg-[#101010]">
      {/* Top Banner / Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#806638]/50">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#E3C477]">
              Product Catalog
            </h1>
            <span className="text-[10px] uppercase tracking-wider font-mono bg-[#29251D] text-[#E3C477] border border-[#806638]/60 font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              Zoho Synced
            </span>
          </div>
          <p className="text-sm text-[#B8B0A0] mt-1 font-sans">
            Manage your store items, media galleries, custom tags, pricing, and active offers. Synchronized with Zoho Books.
          </p>
        </div>
      </div>

      {errorNotice && (
        <Alert
          variant="destructive"
          className="bg-[#2A1717] border border-red-900/60 text-red-200 rounded-xl"
        >
          <AlertCircle className="h-4 w-4 text-red-400" />
          <AlertTitle className="text-sm font-bold text-red-300">
            Zoho Books Connection Notice
          </AlertTitle>
          <AlertDescription className="space-y-2 text-xs text-red-200">
            <p>{errorNotice}</p>
            <p className="opacity-80">
              Ensure <code className="bg-[#3A2020] px-1 py-0.5 rounded font-mono">ZOHO_CLIENT_ID</code>,{" "}
              <code className="bg-[#3A2020] px-1 py-0.5 rounded font-mono">ZOHO_CLIENT_SECRET</code>, and{" "}
              <code className="bg-[#3A2020] px-1 py-0.5 rounded font-mono">ZOHO_REFRESH_TOKEN</code> are configured in your environment.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="group transform-gpu [transform-style:preserve-3d] [perspective:1000px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-[#B8B0A0] tracking-wider uppercase font-mono">
              Total Items
            </CardTitle>
            <div className="h-7 w-7 rounded-lg bg-[#29251D] flex items-center justify-center text-[#D6B56D] transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[0_4px_12px_rgba(214,181,109,0.2)]">
              <Package className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#E3C477]">
              {totalCount}
            </div>
            <p className="text-xs text-[#918B80] mt-1">Catalog items</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] [perspective:1000px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-[#B8B0A0] tracking-wider uppercase font-mono">
              Active Catalog
            </CardTitle>
            <div className="h-7 w-7 rounded-lg bg-[#29251D] flex items-center justify-center text-[#E3C477] transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[0_4px_12px_rgba(214,181,109,0.2)]">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#E3C477]">
              {activeCount}
            </div>
            <p className="text-xs text-[#918B80] mt-1">Live on storefront</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] [perspective:1000px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-[#B8B0A0] tracking-wider uppercase font-mono">
              In Stock
            </CardTitle>
            <div className="h-7 w-7 rounded-lg bg-[#29251D] flex items-center justify-center text-[#D6B56D] transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[0_4px_12px_rgba(214,181,109,0.2)]">
              <Package className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#E3C477]">
              {inStockCount}
            </div>
            <p className="text-xs text-[#918B80] mt-1">Ready for checkout</p>
          </CardContent>
        </Card>

        <Card className="group transform-gpu [transform-style:preserve-3d] [perspective:1000px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#806638]/50 bg-[#1D1D1D] rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-2deg)_translateY(-6px)] hover:border-[#D6B56D]/80 hover:shadow-[0_16px_35px_rgba(214,181,109,0.16)] motion-reduce:transform-none motion-reduce:transition-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-[#B8B0A0] tracking-wider uppercase font-mono">
              Inactive Catalog
            </CardTitle>
            <div className="h-7 w-7 rounded-lg bg-[#29251D] flex items-center justify-center text-[#B8B0A0] transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[0_4px_12px_rgba(214,181,109,0.2)]">
              <EyeOff className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-[#B8B0A0]">
              {inactiveCount}
            </div>
            <p className="text-xs text-[#918B80] mt-1">Hidden from storefront</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <ProductTable
        products={products}
        zohoOrgId={zohoOrgId}
        hideZoho={Boolean(session?.hideZohoBooks)}
      />
    </div>
  );
}
