import products from "../../data/products.json";
import type { Product, ProductStatus } from "@/types/product";

const typedProducts = products as Product[];

export function getProducts() {
  return [...typedProducts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getLatestProducts(limit = 4) {
  return getProducts().slice(0, limit);
}

export function getProductBySlug(slug: string) {
  return typedProducts.find((product) => product.slug === slug);
}

export function getProductFacets() {
  const products = getProducts();

  return {
    categories: unique(products.map((product) => product.category)),
    sizes: unique(products.map((product) => product.size)),
    statuses: unique(products.map((product) => product.status)) as ProductStatus[]
  };
}

function unique(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "th"));
}
