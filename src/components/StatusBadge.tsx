import type { ProductStatus } from "@/types/product";

const statusStyles: Record<ProductStatus, string> = {
  "พร้อมส่ง": "bg-mint-100 text-mint-600 ring-mint-200",
  "จองแล้ว": "bg-skysoft-100 text-sky-700 ring-skysoft-200",
  "ขายแล้ว": "bg-stone-100 text-stone-500 ring-stone-200"
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
