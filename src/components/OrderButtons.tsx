"use client";

import { useState } from "react";
import Link from "next/link";
import { getInstagramUrl } from "@/lib/contact";

type OrderButtonsProps = {
  canOrder: boolean;
  lineUrl: string;
  orderMessage: string;
};

export function OrderButtons({ canOrder, lineUrl, orderMessage }: OrderButtonsProps) {
  const [copied, setCopied] = useState(false);

  async function handleInstagramClick() {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }

    window.open(getInstagramUrl(), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <Link
        href={canOrder ? lineUrl : "#"}
        aria-disabled={!canOrder}
        className={`rounded-md px-4 py-3 text-center text-sm font-semibold transition ${
          canOrder ? "bg-mint-600 text-white hover:bg-mint-700" : "pointer-events-none bg-stone-200 text-stone-500"
        }`}
      >
        สั่งซื้อผ่าน LINE
      </Link>
      <button
        type="button"
        onClick={handleInstagramClick}
        className="rounded-md border border-mint-200 bg-white px-4 py-3 text-center text-sm font-semibold text-mint-600 transition hover:bg-mint-50"
      >
        {copied ? "คัดลอกข้อความแล้ว" : "ทัก IG"}
      </button>
    </div>
  );
}
