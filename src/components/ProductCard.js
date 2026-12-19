"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import StarRating from "./StarRating";
import { formatPrice } from "@/data/products";

export default function ProductCard({ product }) {
  const { toggleFavorite, isFavorite, addToCart, toggleCompare, isCompare, t } = useApp();
  const fav = isFavorite(product.id);
  const cmp = isCompare(product.id);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition hover:border-[#7c5cff]/40 hover:-translate-y-1">
      <div className="absolute right-2 top-2 z-10 flex flex-col gap-1">
        <button
          onClick={() => toggleFavorite(product.id)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-sm backdrop-blur"
        >
          {fav ? "❤️" : "🤍"}
        </button>
        <button
          onClick={() => toggleCompare(product.id)}
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm backdrop-blur ${
            cmp ? "bg-[#00d4ff]/80 text-black" : "bg-black/50"
          }`}
          title={t("compare")}
        >
          ⚖️
        </button>
      </div>

      <Link href={`/product/${product.id}`} className="block overflow-hidden">
        <div className="aspect-square overflow-hidden bg-[#0a0c12]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-1 text-[10px] uppercase tracking-wide text-[var(--muted)]">{product.category}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-[var(--text)] hover:text-[#00d4ff] sm:text-base">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating || 0} size="sm" />
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-sm font-bold text-[var(--text)] sm:text-base">{formatPrice(product.price)}</p>
            {product.oldPrice && (
              <p className="text-[10px] text-[var(--muted)] line-through">{formatPrice(product.oldPrice)}</p>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="rounded-lg bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-2.5 py-1.5 text-xs font-semibold text-white"
          >
            + {t("addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}
