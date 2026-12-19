"use client";

import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/products";

const STATUSES = ["Yangi", "Yetkazilmoqda", "Yakunlangan", "Bekor"];
const statusColor = {
  Yangi: "bg-blue-500/15 text-blue-400",
  "Yetkazilmoqda": "bg-amber-500/15 text-amber-400",
  Yakunlangan: "bg-emerald-500/15 text-emerald-400",
  Bekor: "bg-red-500/15 text-red-400",
};

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useApp();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Buyurtmalar ({orders.length})</h2>
      {orders.length === 0 ? (
        <p className="text-[#8b92a8]">Hali buyurtma yo‘q</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-semibold text-white">{o.id}</span>
                  <span className="ml-3 text-sm text-[#8b92a8]">{o.date}</span>
                </div>
                <select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                  className={`rounded-full border-0 px-3 py-1 text-xs font-medium outline-none ${statusColor[o.status] || "bg-white/10"}`}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-[#0a0c12] text-white">{s}</option>
                  ))}
                </select>
              </div>
              <p className="text-sm text-[#8b92a8]">{o.userEmail} · {o.region}, {o.city}</p>
              <p className="text-sm text-[#8b92a8]">{o.address} · {o.payment}</p>
              <div className="mt-3 border-t border-white/10 pt-3">
                {o.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-white py-0.5">
                    <span>{item.name} × {item.qty}</span>
                    <span>{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
                <p className="mt-2 text-right font-bold text-white">{formatPrice(o.total)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
