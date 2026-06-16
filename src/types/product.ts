export type ProductStatus = "พร้อมส่ง" | "จองแล้ว" | "ขายแล้ว";

export type Product = {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: string;
  price: number;
  size: string;
  status: ProductStatus;
  bust?: string;
  length?: string;
  shoulder?: string;
  condition: string;
  flaws?: string;
  description: string;
  images: string[];
  createdAt: string;
};
