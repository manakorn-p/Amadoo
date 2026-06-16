import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { shopConfig } from "@/config/shopConfig";
import { getProductBySlug, getProducts } from "@/lib/products";

export function generateStaticParams() {
  return getProducts().map((product) => ({
    slug: product.slug
  }));
}

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return {
    title: product ? `${product.name} | ${shopConfig.shopName}` : `ไม่พบสินค้า | ${shopConfig.shopName}`
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <ProductDetail product={product} />
    </section>
  );
}
