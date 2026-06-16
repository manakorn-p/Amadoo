import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ product }: { product: Product }) {
  const isUnavailable = product.status !== "available";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-lg border border-mint-100 bg-white transition hover:-translate-y-0.5 hover:border-mint-200 hover:shadow-soft"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition duration-500 group-hover:scale-105 ${isUnavailable ? "grayscale-[35%]" : ""}`}
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={product.status} />
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <div>
            <p className="text-xs font-medium text-mint-600">{product.code}</p>
            <h3 className="mt-1 line-clamp-2 text-base font-semibold text-ink">{product.name}</h3>
          </div>
          <p className="text-sm font-semibold text-ink">{formatPrice(product.price)}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-xs text-stone-500">
          <span>{product.category}</span>
          <span className="shrink-0">ไซซ์ {product.size}</span>
        </div>
      </div>
    </Link>
  );
}
