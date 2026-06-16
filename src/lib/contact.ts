import type { Product } from "@/types/product";
import { formatPrice } from "./format";
import { getStatusLabel, shopConfig } from "@/config/shopConfig";

type OrderProduct = Pick<Product, "code" | "name" | "price" | "size" | "slug" | "status">;

export function getProductUrl(product: Pick<Product, "slug">) {
  const path = `/products/${product.slug}`;
  return shopConfig.siteUrl ? `${shopConfig.siteUrl}${path}` : path;
}

export function getOrderMessage(product: OrderProduct) {
  const productUrl = getProductUrl(product);

  return [
    shopConfig.defaultOrderIntro,
    `รหัสสินค้า: ${product.code}`,
    `ชื่อสินค้า: ${product.name}`,
    `ราคา: ${formatPrice(product.price)}`,
    `ไซซ์: ${product.size}`,
    `สถานะ: ${getStatusLabel(product.status)}`,
    `ลิงก์สินค้า: ${productUrl}`
  ].join("\n");
}

export function getLineOrderUrl(product: OrderProduct) {
  const message = encodeURIComponent(getOrderMessage(product));

  // TODO: Phase 2 - replace with official LINE OA rich menu/deep link after the shop account is finalized.
  return `${shopConfig.lineUrl}?text=${message}`;
}

export function getInstagramUrl() {
  return shopConfig.instagramUrl;
}
