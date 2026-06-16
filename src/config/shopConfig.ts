import type { ProductStatus } from "@/types/product";

export const shopConfig = {
  // กี้แก้ข้อมูลร้านที่ใช้บ่อยได้จากไฟล์นี้ไฟล์เดียว
  shopName: "Kiki Closet",
  tagline: "เสื้อผ้ามือสองคัดสภาพ ชิ้นเดียวหมดแล้วหมดเลย",
  description: "ร้านเสื้อผ้าผู้หญิงมือสองฟีลมินิมอล น่ารัก และใส่ง่าย คัดสภาพก่อนลงทุกชิ้น พร้อมแจ้งตำหนิตามจริง",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:3000" : ""),
  lineUrl: process.env.NEXT_PUBLIC_LINE_URL ?? "https://line.me/R/ti/p/@kikisecondhand",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/kikisecondhand",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "",
  shippingFeeText: "ค่าส่งเริ่มต้น 40 บาท และอาจปรับตามจำนวนชิ้น/น้ำหนัก",
  bundlePolicy: "รวมถุงได้ แจ้งรหัสสินค้าทุกชิ้นกับร้านก่อนสรุปยอด",
  secondhandNotice: "สินค้าเป็นมือสอง อาจมีร่องรอยการใช้งานหรือตำหนิตามที่แจ้งไว้",
  // แก้ประโยคเปิดของข้อความสั่งซื้อได้ตรงนี้
  defaultOrderIntro: "สนใจสินค้าชิ้นนี้ค่ะ",
  statusLabels: {
    available: "พร้อมส่ง",
    reserved: "จองแล้ว",
    sold: "ขายแล้ว"
  } satisfies Record<ProductStatus, string>
};

export function getStatusLabel(status: ProductStatus) {
  return shopConfig.statusLabels[status];
}
