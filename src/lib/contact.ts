import type { Product } from "@/types/product";

const lineUrl = process.env.NEXT_PUBLIC_LINE_URL ?? "https://line.me/R/ti/p/@kikisecondhand";
const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/kikisecondhand";

export function getOrderMessage(product: Pick<Product, "code" | "name" | "price">) {
  return `สวัสดีค่ะ สนใจสินค้า ${product.code} - ${product.name} ราคา ${product.price} บาท ยังว่างอยู่ไหมคะ`;
}

export function getLineOrderUrl(product: Pick<Product, "code" | "name" | "price">) {
  const message = encodeURIComponent(getOrderMessage(product));

  // TODO: Phase 2 - replace with official LINE OA rich menu/deep link after the shop account is finalized.
  return `${lineUrl}?text=${message}`;
}

export function getInstagramUrl() {
  return instagramUrl;
}
