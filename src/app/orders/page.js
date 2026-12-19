"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/products";

const statusColor = {
  Yangi: "bg-blue-500/15 text-blue-400",
  "Yetkazilmoqda": "bg-amber-500/15 text-amber-400",
  Yakunlangan: "bg-emerald-500/15 text-emerald-400",
  Bekor: "bg-red-500/15 text-red-400",
};

export default function OrdersPage() {
  const { orders, user, t } = useApp();
  const myOrders = user
    ? orders.filter((o) => o.userEmail === user.email || user.role === "admin")
    : [];

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="mb-4 text-[var(--muted)]">{t("login")} kerak</p>
        <Link href="/login?redirect=/orders" className="text-[#00d4ff]">{t("login")} →</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">📦 {t("myOrders")}</h1>
      {myOrders.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] py-16 text-center text-[var(--muted)]">
          {t("noOrders")}
        </div>
      ) : (
        <div className="space-y-4">
          {myOrders.map((o) => (
            <div key={o.id} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">{o.id}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor[o.status] || ""}`}>
                  {o.status}
                </span>
              </div>
              <p className="text-sm text-[var(--muted)]">{o.date} · {o.region}, {o.city}</p>
              <p className="text-sm text-[var(--muted)]">{o.address}</p>
              <p className="mt-2 text-sm">To‘lov: {o.payment} {o.promo && `· Promo: ${o.promo}`}</p>
              <div className="mt-3 border-t border-[var(--border)] pt-3">
                {o.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm py-1">
                    <span>{item.name} × {item.qty}</span>
                    <span>{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
                <p className="mt-2 text-right font-bold">{formatPrice(o.total)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
