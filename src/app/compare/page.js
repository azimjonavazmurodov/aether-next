"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { useProducts } from "@/context/ProductsContext";
import { formatPrice } from "@/data/products";
import StarRating from "@/components/StarRating";

export default function ComparePage() {
  const { compare, clearCompare, toggleCompare, t, addToCart } = useApp();
  const { products } = useProducts();
  const list = products.filter((p) => compare.includes(p.id));

  if (list.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="mb-4 text-[var(--muted)]">{t("compare")}: —</p>
        <Link href="/" className="text-[#00d4ff]">{t("home")} →</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">⚖️ {t("compare")}</h1>
        <button onClick={clearCompare} className="text-sm text-red-400">Tozalash</button>
      </div>
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-4">
          {list.map((p) => (
            <div key={p.id} className="w-64 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
              <img src={p.image} alt="" className="mb-3 aspect-square w-full rounded-xl object-cover" />
              <h3 className="mb-2 font-semibold">{p.name}</h3>
              <StarRating rating={p.rating || 0} size="sm" />
              <p className="mt-2 text-lg font-bold">{formatPrice(p.price)}</p>
              {p.oldPrice && <p className="text-xs text-[var(--muted)] line-through">{formatPrice(p.oldPrice)}</p>}
              <p className="mt-2 text-sm text-[var(--muted)]">{p.category}</p>
              <p className="text-sm text-[var(--muted)]">{t("stock")}: {p.stock}</p>
              <p className="mt-2 line-clamp-3 text-xs text-[var(--muted)]">{p.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => addToCart(p)} className="flex-1 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] py-2 text-xs font-semibold text-white">
                  + {t("addToCart")}
                </button>
                <button onClick={() => toggleCompare(p.id)} className="rounded-xl border border-[var(--border)] px-3 text-sm">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
