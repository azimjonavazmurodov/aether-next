"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { formatPrice } from "@/data/products";
import { useProducts } from "@/context/ProductsContext";
import { useApp } from "@/context/AppContext";
import StarRating from "@/components/StarRating";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const { getProduct } = useProducts();
  const product = getProduct(id);
  const { addToCart, toggleFavorite, isFavorite, toggleCompare, isCompare, t } = useApp();
  const [qty, setQty] = useState(1);
  const [comment, setComment] = useState("");
  const [star, setStar] = useState(5);
  const [localComments, setLocalComments] = useState([]);
  const [bought, setBought] = useState(false);

  useEffect(() => {
    if (product) setLocalComments(product.comments || []);
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="text-xl text-[var(--muted)]">—</p>
        <Link href="/" className="mt-4 inline-block text-[#00d4ff]">← {t("home")}</Link>
      </div>
    );
  }

  const fav = isFavorite(product.id);
  const cmp = isCompare(product.id);

  const handleBuy = () => {
    addToCart(product, qty);
    setBought(true);
    setTimeout(() => setBought(false), 2000);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setLocalComments([
      { id: Date.now(), user: "Siz", rating: star, text: comment.trim(), date: "Hozir" },
      ...localComments,
    ]);
    setComment("");
    setStar(5);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="mb-6 inline-block text-sm text-[var(--muted)]">← {t("home")}</Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>

        <div className="flex flex-col">
          <p className="mb-2 text-sm uppercase text-[var(--muted)]">{product.category}</p>
          <h1 className="mb-3 text-2xl font-bold sm:text-3xl">{product.name}</h1>
          <div className="mb-4 flex items-center gap-3">
            <StarRating rating={product.rating || 0} size="lg" />
            <span className="text-sm text-[var(--muted)]">({product.reviewsCount || 0})</span>
          </div>
          <div className="mb-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-[var(--muted)] line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <p className="mb-4 text-[var(--muted)]">{product.description}</p>
          <p className="mb-6 text-sm text-emerald-400">{t("stock")}: {product.stock}</p>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-[var(--border)]">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2">−</button>
              <span className="min-w-[40px] text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 py-2">+</button>
            </div>
            <button onClick={handleBuy} className="rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-6 py-3 font-semibold text-white">
              {bought ? "✓" : `🛒 ${t("buy")}`}
            </button>
            <button onClick={() => toggleFavorite(product.id)} className="rounded-xl border border-[var(--border)] px-4 py-3">
              {fav ? "❤️" : "🤍"}
            </button>
            <button onClick={() => toggleCompare(product.id)} className={`rounded-xl border px-4 py-3 ${cmp ? "border-[#00d4ff]" : "border-[var(--border)]"}`}>
              ⚖️
            </button>
          </div>

          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}&text=${encodeURIComponent(product.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 inline-flex items-center gap-2 rounded-xl border border-[#29b6f6]/40 bg-[#29b6f6]/10 px-4 py-3 text-sm text-[#29b6f6]"
          >
            ✈️ {t("contact")} (Telegram)
          </a>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 text-xl font-bold">{t("comments")} ({localComments.length})</h2>
        <form onSubmit={handleComment} className="mb-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
          <div className="mb-4 flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} type="button" onClick={() => setStar(s)} className={`text-2xl ${s <= star ? "text-amber-400" : "text-white/20"}`}>★</button>
            ))}
          </div>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} placeholder="..."
            className="mb-3 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 outline-none" />
          <button type="submit" className="rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-5 py-2.5 text-sm font-semibold text-white">
            Yuborish
          </button>
        </form>
        <div className="space-y-4">
          {localComments.map((c) => (
            <div key={c.id} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
              <div className="mb-2 flex justify-between">
                <span className="font-semibold">{c.user}</span>
                <span className="text-xs text-[var(--muted)]">{c.date}</span>
              </div>
              <StarRating rating={c.rating} size="sm" showNumber={false} />
              <p className="mt-2 text-[var(--muted)]">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
