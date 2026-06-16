import type { ProductStatus } from "@/types/product";
import { getStatusLabel } from "@/config/shopConfig";

const statusStyles: Record<ProductStatus, string> = {
  available: "bg-mint-50 text-mint-700 ring-mint-200",
  reserved: "bg-skysoft-50 text-sky-700 ring-skysoft-200",
  sold: "bg-stone-50 text-stone-500 ring-stone-200"
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${statusStyles[status]}`}>
      {getStatusLabel(status)}
    </span>
  );
}
