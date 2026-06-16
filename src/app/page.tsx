import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { shopConfig } from "@/config/shopConfig";
import { getLatestProducts } from "@/lib/products";

export default function HomePage() {
  const latestProducts = getLatestProducts(4);

  return (
    <div>
      <section className="bg-gradient-to-b from-white via-cream to-mint-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="w-fit rounded-full border border-mint-100 bg-white px-4 py-2 text-sm font-medium text-mint-700">
              {shopConfig.tagline}
            </p>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">{shopConfig.shopName}</h1>
              <p className="max-w-xl text-base leading-8 text-stone-600">{shopConfig.description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="rounded-md bg-mint-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-mint-700">
                ดูสินค้าทั้งหมด
              </Link>
              <Link href="/policies" className="rounded-md border border-mint-200 bg-white px-5 py-3 text-sm font-semibold text-mint-600 transition hover:bg-mint-50">
                วิธีสั่งซื้อ
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {latestProducts.slice(0, 2).map((product, index) => (
              <div key={product.id} className={`relative overflow-hidden rounded-lg bg-white ${index === 0 ? "mt-10 aspect-[4/5]" : "aspect-[4/5]"}`}>
                <Image src={product.images[0]} alt={product.name} fill priority={index === 0} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-mint-600">New arrivals</p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">สินค้าล่าสุด</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-mint-600 underline-offset-4 hover:underline">
            ดูทั้งหมด
          </Link>
        </div>
        <ProductGrid products={latestProducts} />
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:grid-cols-3 sm:py-14">
          <ShopNote title="คัดสภาพก่อนลง" text="ทุกชิ้นมีรายละเอียดสภาพและตำหนิ เพื่อให้ตัดสินใจได้ง่ายจากมือถือ" />
          <ShopNote title="จองง่ายผ่านแชต" text="กดสั่งซื้อแล้วคัดลอก/ส่งข้อความรหัสสินค้าไปยัง LINE หรือ IG ของร้าน" />
          <ShopNote title="รองรับรวมถุง" text="MVP นี้ยังไม่มีตะกร้า แต่เตรียม flow ไว้ต่อยอดเป็นระบบรวมถุงและค่าส่ง" />
        </div>
      </section>
    </div>
  );
}

function ShopNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-mint-100 bg-white p-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-600">{text}</p>
    </div>
  );
}
