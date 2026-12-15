import { describe, expect, it, vi } from "vitest";
import { createProduct as buildProductEntity, type Product } from "../../../domain/entities/product";
import { ValidationError } from "../../../domain/errors/domain-errors";
import { Money } from "../../../domain/value-objects/money";
import { toSku } from "../../../domain/value-objects/sku";
import type { ProductInputDto } from "../../dto/product.dto";
import type { CacheInvalidator } from "../../ports/cache-invalidator";
import type { ProductRepository } from "../../ports/product-repository";
import { CreateProduct } from "./create-product";

function makeSampleProduct(index: number, status: "active" | "inactive" = "active"): Product {
  return buildProductEntity({
    id: `item-${index}`,
    sku: toSku(`SKU-${index}`),
    name: `Saree ${index}`,
    description: "",
    price: Money.ofMajor(1500),
    costPrice: null,
    vendorId: null,
    stock: 5,
    taxId: null,
    taxPercentage: 0,
    primaryImageUrl: null,
    category: null,
    gallery: [],
    tags: [],
    offer: null,
    status,
  });
}

const sampleInput: ProductInputDto = {
  sku: "NEW-001",
  name: "Kanchipuram Silk Saree",
  description: "Handwoven",
  price: 2500,
  costPrice: null,
  vendorId: null,
  stock: 3,
  taxId: null,
  taxPercentage: 0,
  primaryImageUrl: null,
  category: null,
  gallery: [],
  tags: [],
  offer: null,
  status: "active",
};

function makeDeps(existingCount: number, inactiveCount = 0) {
  const existing: Product[] = [];
  for (let i = 0; i < existingCount; i++) {
    existing.push(makeSampleProduct(i, i < inactiveCount ? "inactive" : "active"));
  }

  const productRepo: ProductRepository = {
    list: vi.fn().mockResolvedValue(existing),
    getBySku: vi.fn().mockResolvedValue(null),
    getById: vi.fn().mockResolvedValue(null),
    create: vi.fn().mockImplementation(async (props) => ({ ...props, id: "created-1" })),
    update: vi.fn(),
  };

  const cacheInvalidator: CacheInvalidator = {
    revalidateTag: vi.fn().mockResolvedValue(undefined),
    revalidatePath: vi.fn().mockResolvedValue(undefined),
  };

  return { productRepo, cacheInvalidator };
}

describe("CreateProduct", () => {
  it("allows creating a product when total count is below 200", async () => {
    const { productRepo, cacheInvalidator } = makeDeps(199);
    const useCase = new CreateProduct(productRepo, cacheInvalidator);

    const created = await useCase.execute(sampleInput);

    expect(created.id).toBe("created-1");
    expect(productRepo.list).toHaveBeenCalledWith();
    expect(productRepo.create).toHaveBeenCalledTimes(1);
    expect(cacheInvalidator.revalidateTag).toHaveBeenCalledWith("products");
  });

  it("blocks creation when total count (active + inactive) reaches 200 without revealing the limit", async () => {
    const { productRepo, cacheInvalidator } = makeDeps(200, 50);
    const useCase = new CreateProduct(productRepo, cacheInvalidator);

    await expect(useCase.execute(sampleInput)).rejects.toThrowError(ValidationError);

    try {
      await useCase.execute(sampleInput);
    } catch (err) {
      expect(err).toBeInstanceOf(ValidationError);
      const message = (err as Error).message.toLowerCase();
      expect(message).toContain("contact your administrator");
      expect(message).not.toContain("200");
      expect(message).not.toContain("limit");
    }

    expect(productRepo.create).not.toHaveBeenCalled();
  });

  it("respects a custom maxProducts option", async () => {
    const { productRepo, cacheInvalidator } = makeDeps(5);
    const useCase = new CreateProduct(productRepo, cacheInvalidator, { maxProducts: 5 });

    await expect(useCase.execute(sampleInput)).rejects.toThrowError(ValidationError);
    expect(productRepo.create).not.toHaveBeenCalled();
  });
});
