import { ProductFilter } from "@/components/ProductFilter";
import { shopConfig } from "@/config/shopConfig";
import { getProductFacets, getProducts } from "@/lib/products";

export const metadata = {
  title: `สินค้าทั้งหมด | ${shopConfig.shopName}`
};

export default function ProductsPage() {
  const products = getProducts();
  const facets = getProductFacets();

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="mb-6 max-w-2xl">
        <p className="text-sm font-medium text-mint-600">Catalog</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink">สินค้าทั้งหมด</h1>
        <p className="mt-3 leading-7 text-stone-600">
          เลือกดูสินค้าได้ตามหมวด ไซซ์ ราคา และสถานะ สินค้าส่วนใหญ่มีชิ้นเดียว หมดแล้วหมดเลย
        </p>
      </div>
      <ProductFilter products={products} categories={facets.categories} sizes={facets.sizes} statuses={facets.statuses} />
    </section>
  );
}
