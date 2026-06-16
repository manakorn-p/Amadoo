import Image from "next/image";
import { getLineOrderUrl, getOrderMessage } from "@/lib/contact";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import { OrderButtons } from "./OrderButtons";
import { StatusBadge } from "./StatusBadge";

export function ProductDetail({ product }: { product: Product }) {
  const orderMessage = getOrderMessage(product);
  const canOrder = product.status === "available";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div className="grid gap-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream">
          <Image src={product.images[0]} alt={product.name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {product.images.slice(1).map((image) => (
            <div key={image} className="relative aspect-square overflow-hidden rounded-lg bg-cream">
              <Image src={image} alt={`${product.name} เพิ่มเติม`} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <section className="rounded-lg border border-mint-100 bg-white p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-mint-600">{product.code}</p>
            <h1 className="mt-2 text-2xl font-semibold leading-tight text-ink sm:text-3xl">{product.name}</h1>
          </div>
          <StatusBadge status={product.status} />
        </div>
        <p className="mt-4 text-2xl font-semibold text-ink">{formatPrice(product.price)}</p>
        <p className="mt-4 leading-7 text-stone-600">{product.description}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <Spec label="หมวด" value={product.category} />
          <Spec label="ไซซ์" value={product.size} />
          <Spec label="อก" value={product.bust} />
          <Spec label="ยาว" value={product.length} />
          <Spec label="ไหล่" value={product.shoulder} />
        </dl>

        <div className="mt-6 space-y-4 rounded-lg bg-cream p-4">
          <div>
            <h2 className="text-sm font-semibold text-ink">สภาพสินค้า</h2>
            <p className="mt-1 text-sm leading-6 text-stone-600">{product.condition}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-ink">ตำหนิ</h2>
            <p className="mt-1 text-sm leading-6 text-stone-600">{product.flaw || "ไม่พบตำหนิชัดเจน"}</p>
          </div>
        </div>

        <OrderButtons canOrder={canOrder} lineUrl={getLineOrderUrl(product)} orderMessage={orderMessage} />
        <p className="mt-4 whitespace-pre-line rounded-md bg-skysoft-50 p-3 text-xs leading-6 text-stone-600">
          ข้อความที่เตรียมไว้: {orderMessage}
        </p>
      </section>
    </div>
  );
}

function Spec({ label, value }: { label: string; value?: string }) {
  if (!value) return null;

  return (
    <div className="rounded-md border border-mint-100 bg-white p-3">
      <dt className="text-xs text-stone-500">{label}</dt>
      <dd className="mt-1 font-medium text-ink">{value}</dd>
    </div>
  );
}
