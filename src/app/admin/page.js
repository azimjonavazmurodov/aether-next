"use client";

import { useProducts } from "@/context/ProductsContext";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/products";

export default function AdminDashboard() {
  const { products } = useProducts();
  const { orders } = useApp();
  const totalRevenue = orders
    .filter((o) => o.status !== "Bekor")
    .reduce((s, o) => s + (o.total || 0), 0);
  const newOrders = orders.filter((o) => o.status === "Yangi").length;
  const totalStock = products.reduce((s, p) => s + (p.stock || 0), 0);

  // simple best sellers by order items count
  const soldMap = {};
  orders.forEach((o) => {
    o.items?.forEach((item) => {
      soldMap[item.name] = (soldMap[item.name] || 0) + item.qty;
    });
  });
  const bestSellers = Object.entries(soldMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#7c5cff]/15 to-transparent p-5">
        <h2 className="text-xl font-bold text-white">Marketplace Admin 👋</h2>
        <p className="text-sm text-[#8b92a8]">Statistika va boshqaruv</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Mahsulotlar", value: products.length, icon: "📦" },
          { label: "Buyurtmalar", value: orders.length, icon: "🧾" },
          { label: "Yangi buyurtma", value: newOrders, icon: "🆕" },
          { label: "Daromad", value: formatPrice(totalRevenue), icon: "💰" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm text-[#8b92a8]">{s.icon} {s.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="mb-4 font-semibold text-white">Eng ko‘p sotilganlar</h3>
          {bestSellers.length === 0 ? (
            <p className="text-sm text-[#8b92a8]">Hali ma’lumot yo‘q</p>
          ) : (
            bestSellers.map(([name, qty]) => (
              <div key={name} className="flex justify-between border-b border-white/5 py-2 text-sm">
                <span className="text-white">{name}</span>
                <span className="text-[#00d4ff]">{qty} dona</span>
              </div>
            ))
          )}
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="mb-4 font-semibold text-white">Ombor: {totalStock} dona</h3>
          {products.slice(0, 6).map((p) => (
            <div key={p.id} className="flex items-center gap-3 border-b border-white/5 py-2">
              <img src={p.image} alt="" className="h-8 w-8 rounded object-cover" />
              <span className="flex-1 text-sm text-white">{p.name}</span>
              <span className="text-xs text-[#8b92a8]">{p.stock}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
