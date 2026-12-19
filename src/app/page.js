"use client";

import { useState, useMemo, useEffect } from "react";
import { useProducts } from "@/context/ProductsContext";
import { useApp } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";
import { PageSkeleton } from "@/components/Skeleton";

export default function HomePage() {
  const { products, ready } = useProducts();
  const { t } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Barchasi");
  const [sort, setSort] = useState("popular");
  const [minP, setMinP] = useState("");
  const [maxP, setMaxP] = useState("");
  const [onlySale, setOnlySale] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSkeleton(false), 400);
    return () => clearTimeout(t);
  }, []);

  const categories = useMemo(
    () => ["Barchasi", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchQ =
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase());
      const matchCat = cat === "Barchasi" || p.category === cat;
      const matchMin = !minP || p.price >= Number(minP);
      const matchMax = !maxP || p.price <= Number(maxP);
      const matchSale = !onlySale || (p.oldPrice && p.oldPrice > p.price);
      return matchQ && matchCat && matchMin && matchMax && matchSale;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [products, q, cat, sort, minP, maxP, onlySale]);

  if (!ready || showSkeleton) return <PageSkeleton />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 text-center">
        <h1 className="mb-1 text-2xl font-bold sm:text-4xl">
          <span className="bg-gradient-to-r from-[#7c5cff] via-[#00d4ff] to-[#ff4d9e] bg-clip-text text-transparent">
            AETHER Market
          </span>
        </h1>
      </div>

      <div className="relative mb-4">
        <span className="absolute left-4 top-1/2 -translate-y-1/2">🔍</span>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("search")}
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] py-3 pl-12 pr-4 text-[var(--text)] outline-none focus:border-[#7c5cff]"
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${
              cat === c
                ? "bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] text-white"
                : "border border-[var(--border)] text-[var(--muted)]"
            }`}
          >
            {c === "Barchasi" ? t("all") : c}
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          type="number"
          placeholder={t("minPrice")}
          value={minP}
          onChange={(e) => setMinP(e.target.value)}
          className="w-28 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm outline-none"
        />
        <input
          type="number"
          placeholder={t("maxPrice")}
          value={maxP}
          onChange={(e) => setMaxP(e.target.value)}
          className="w-28 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm outline-none"
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]">
          <input type="checkbox" checked={onlySale} onChange={(e) => setOnlySale(e.target.checked)} className="accent-[#7c5cff]" />
          {t("discounted")}
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="ml-auto rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-sm outline-none"
        >
          <option value="popular">{t("popular")}</option>
          <option value="rating">{t("rating")}</option>
          <option value="price-asc">{t("cheap")}</option>
          <option value="price-desc">{t("expensive")}</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-[var(--muted)]">{filtered.length} {t("products")}</p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] py-16 text-center text-[var(--muted)]">
          —
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
