import { NotFoundError } from "../../../domain/errors/domain-errors";
import type { CacheInvalidator } from "../../ports/cache-invalidator";
import type { ProductRepository } from "../../ports/product-repository";

export class DeleteProduct {
  constructor(
    private readonly productRepo: ProductRepository,
    private readonly cacheInvalidator: CacheInvalidator,
  ) {}

  async execute(id: string): Promise<void> {
    const existing = await this.productRepo.getById(id);
    if (!existing) {
      throw new NotFoundError("Product", id);
    }

    if (!this.productRepo.delete) {
      throw new Error("Product repository does not support delete.");
    }

    await this.productRepo.delete(id);

    await this.cacheInvalidator.revalidateTag("products");
    await this.cacheInvalidator.revalidateTag(`product:id:${id}`);
    await this.cacheInvalidator.revalidateTag(`product:sku:${existing.sku.toLowerCase()}`);
  }
}
