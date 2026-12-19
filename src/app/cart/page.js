"use client";

import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/products";
import { REGIONS, PAYMENTS, PROMO_CODES } from "@/data/i18n";

export default function CartPage() {
  const {
    cart, updateQty, removeFromCart, clearCart, cartTotal,
    user, login, placeOrder, t, lang,
  } = useApp();

  const [showCheckout, setShowCheckout] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [region, setRegion] = useState(REGIONS[0]);
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cash");
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [ordered, setOrdered] = useState(null);

  const discount = promoApplied ? cartTotal * promoApplied.discount : 0;
  const finalTotal = cartTotal - discount;

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromoApplied(PROMO_CODES[code]);
      setPromoError("");
    } else {
      setPromoApplied(null);
      setPromoError("Kod noto‘g‘ri");
    }
  };

  const startCheckout = () => {
    if (!user) {
      setShowCheckout(true);
      return;
    }
    setShowCheckout(true);
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if (!user) {
      const res = login(email, password);
      if (!res.ok) {
        setAuthError(res.error);
        return;
      }
    }
    if (!city.trim() || !address.trim()) {
      setAuthError("Shahar va manzil majburiy");
      return;
    }
    const order = placeOrder({
      userEmail: user?.email || email,
      region,
      city: city.trim(),
      address: address.trim(),
      payment,
      promo: promoApplied ? promo.trim().toUpperCase() : null,
      discount,
      total: finalTotal,
    });
    setOrdered(order);
    setShowCheckout(false);
  };

  if (ordered) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8">
          <p className="mb-2 text-4xl">✅</p>
          <h2 className="mb-2 text-xl font-bold">{t("orderSuccess")}</h2>
          <p className="mb-1 text-sm text-[var(--muted)]">ID: {ordered.id}</p>
          <p className="mb-4 text-sm text-[var(--muted)]">{formatPrice(ordered.total)}</p>
          <div className="flex flex-col gap-2">
            <Link href="/orders" className="rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-6 py-3 text-sm font-semibold text-white">
              {t("myOrders")}
            </Link>
            <Link href="/" className="text-sm text-[#00d4ff]">{t("home")} →</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="mb-4 text-xl text-[var(--muted)]">{t("emptyCart")}</p>
        <Link href="/" className="text-[#00d4ff]">← {t("home")}</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">🛒 {t("cart")}</h1>
        <button onClick={clearCart} className="text-sm text-red-400">Tozalash</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
              <img src={item.image} alt="" className="h-20 w-20 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col">
                <Link href={`/product/${item.id}`} className="font-semibold hover:text-[#00d4ff]">{item.name}</Link>
                <p className="text-sm text-[var(--muted)]">{formatPrice(item.price)}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-[var(--border)]">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-3 py-1">−</button>
                    <span className="min-w-[28px] text-center text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-3 py-1">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-400">✕</button>
                </div>
              </div>
              <p className="font-bold">{formatPrice(item.price * item.qty)}</p>
            </div>
          ))}
        </div>

        <div className="h-fit space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="mb-4 font-semibold">{t("total")}</h2>
            <div className="mb-2 flex justify-between text-sm text-[var(--muted)]">
              <span>{t("products")}</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            {discount > 0 && (
              <div className="mb-2 flex justify-between text-sm text-emerald-400">
                <span>Chegirma</span>
                <span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="mb-4 flex justify-between text-sm text-[var(--muted)]">
              <span>{t("delivery")}</span>
              <span className="text-emerald-400">{t("free")}</span>
            </div>
            <div className="mb-4 flex justify-between border-t border-[var(--border)] pt-4 text-lg font-bold">
              <span>{t("total")}</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>

            {/* Promo */}
            <div className="mb-4 flex gap-2">
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder={t("promo")}
                className="flex-1 rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none"
              />
              <button onClick={applyPromo} className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm">
                {t("apply")}
              </button>
            </div>
            {promoError && <p className="mb-2 text-xs text-red-400">{promoError}</p>}
            {promoApplied && <p className="mb-2 text-xs text-emerald-400">{promoApplied.label}</p>}

            <button
              onClick={startCheckout}
              className="w-full rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] py-3 font-semibold text-white"
            >
              {t("orderNow")}
            </button>
          </div>

          {showCheckout && (
            <form onSubmit={submitOrder} className="space-y-3 rounded-2xl border border-[#7c5cff]/40 bg-[var(--card-bg)] p-6">
              <h3 className="font-semibold">{t("orderNow")}</h3>

              {!user && (
                <>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parol" required
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none" />
                </>
              )}

              <select value={region} onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm">
                {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("city")} required
                className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none" />
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t("address")} required
                className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none" />

              <p className="text-sm text-[var(--muted)]">{t("payment")}</p>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPayment(p.id)}
                    className={`rounded-xl border py-2 text-xs ${
                      payment === p.id ? "border-[#7c5cff] bg-[#7c5cff]/20" : "border-[var(--border)]"
                    }`}
                  >
                    {lang === "ru" ? p.labelRu : p.label}
                  </button>
                ))}
              </div>

              {authError && <p className="text-sm text-red-400">{authError}</p>}

              <div className="flex gap-2">
                <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] py-2.5 text-sm font-semibold text-white">
                  ✅ {t("orderNow")}
                </button>
                <button type="button" onClick={() => setShowCheckout(false)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm">
                  ✕
                </button>
              </div>
              <p className="text-[10px] text-[var(--muted)]">Promo: SALE10, SALE20, AETHER</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
