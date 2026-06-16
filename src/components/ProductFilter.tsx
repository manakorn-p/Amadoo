"use client";

import { useMemo, useState } from "react";
import { getStatusLabel } from "@/config/shopConfig";
import type { Product, ProductStatus } from "@/types/product";
import { ProductGrid } from "./ProductGrid";

type ProductFilterProps = {
  products: Product[];
  categories: string[];
  sizes: string[];
  statuses: ProductStatus[];
};

const priceRanges = [
  { label: "ทุกราคา", value: "all" },
  { label: "ไม่เกิน 300", value: "0-300" },
  { label: "301-500", value: "301-500" },
  { label: "มากกว่า 500", value: "501-99999" }
];

export function ProductFilter({ products, categories, sizes, statuses }: ProductFilterProps) {
  const [category, setCategory] = useState("all");
  const [size, setSize] = useState("all");
  const [status, setStatus] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesSize = size === "all" || product.size === size;
      const matchesStatus = status === "all" || product.status === status;
      const matchesPrice = priceRange === "all" || isWithinPriceRange(product.price, priceRange);

      return matchesCategory && matchesSize && matchesStatus && matchesPrice;
    });
  }, [category, priceRange, products, size, status]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-lg border border-mint-100 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect label="หมวด" value={category} onChange={setCategory} options={["all", ...categories]} />
        <FilterSelect label="ไซซ์" value={size} onChange={setSize} options={["all", ...sizes]} />
        <FilterSelect label="ราคา" value={priceRange} onChange={setPriceRange} options={priceRanges.map((range) => range.value)} labels={Object.fromEntries(priceRanges.map((range) => [range.value, range.label]))} />
        <FilterSelect label="สถานะ" value={status} onChange={setStatus} options={["all", ...statuses]} labels={Object.fromEntries(statuses.map((item) => [item, getStatusLabel(item)]))} />
      </div>
      <div className="flex items-center justify-between text-sm text-stone-600">
        <span>พบ {filteredProducts.length} รายการ</span>
        <button
          type="button"
          className="font-medium text-mint-600 underline-offset-4 hover:underline"
          onClick={() => {
            setCategory("all");
            setSize("all");
            setStatus("all");
            setPriceRange("all");
          }}
        >
          ล้างตัวกรอง
        </button>
      </div>
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  labels?: Record<string, string>;
};

function FilterSelect({ label, value, onChange, options, labels = {} }: FilterSelectProps) {
  return (
    <label className="space-y-1.5 text-sm font-medium text-ink">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-mint-100 bg-white px-3 py-2 text-sm outline-none ring-mint-200 transition focus:ring-2"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {labels[option] ?? (option === "all" ? "ทั้งหมด" : option)}
          </option>
        ))}
      </select>
    </label>
  );
}

function isWithinPriceRange(price: number, range: string) {
  const [min, max] = range.split("-").map(Number);
  return price >= min && price <= max;
}
