export type ProductStatus = "available" | "reserved" | "sold";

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
  flaw?: string;
  description: string;
  images: string[];
  createdAt: string;
};
