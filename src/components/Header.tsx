import Link from "next/link";
import { shopConfig } from "@/config/shopConfig";

const navItems = [
  { href: "/", label: "หน้าแรก" },
  { href: "/products", label: "สินค้า" },
  { href: "/policies", label: "เงื่อนไขร้าน" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-mint-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-wide text-ink">
          {shopConfig.shopName}
        </Link>
        <div className="flex items-center gap-1 rounded-full bg-cream p-1 text-sm">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-stone-600 transition hover:bg-white hover:text-mint-600">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
