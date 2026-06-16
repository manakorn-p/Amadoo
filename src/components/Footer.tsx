import { shopConfig } from "@/config/shopConfig";

export function Footer() {
  return (
    <footer className="border-t border-mint-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-stone-600">
        <p className="font-semibold text-ink">{shopConfig.shopName}</p>
        <p className="mt-2">{shopConfig.tagline}</p>
      </div>
    </footer>
  );
}
