"use client";

import Link from "next/link";
import { useProducts } from "@/context/ProductsContext";
import { useApp } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";

export default function FavoritesPage() {
  const { products } = useProducts();
  const { favorites } = useApp();
  const list = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-white">❤️ Sevimlilar</h1>
      {list.length === 0 ? (
        <div className="rounded-2xl border border-white/10 py-20 text-center">
          <p className="mb-4 text-[#8b92a8]">Sevimlilar bo‘sh</p>
          <Link href="/" className="text-[#00d4ff] hover:underline">
            Mahsulotlarni ko‘rish →
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
