"use client";

import { useState } from "react";
import { useProducts } from "@/context/ProductsContext";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/data/products";

const CATEGORIES = ["Elektronika", "Aksessuar", "Kiyim", "Uy", "Sport", "Go‘zallik", "Boshqa"];
const empty = { name: "", price: "", oldPrice: "", image: "", category: "Elektronika", stock: "10", description: "" };

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { addNotification } = useApp();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const openAdd = () => {
    setEditId(null);
    setForm(empty);
    setError("");
    setOpen(true);
  };

  const openEdit = (p) => {
    setEditId(p.id);
    setForm({
      name: p.name,
      price: String(p.price),
      oldPrice: p.oldPrice ? String(p.oldPrice) : "",
      image: p.image,
      category: p.category,
      stock: String(p.stock),
      description: p.description || "",
    });
    setError("");
    setOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Nom majburiy");
    if (!form.price || Number(form.price) <= 0) return setError("Narx noto‘g‘ri");
    if (!form.image.trim()) return setError("Rasm URL kiriting");
    try { new URL(form.image); } catch { return setError("URL noto‘g‘ri"); }

    const data = {
      name: form.name.trim(),
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      image: form.image.trim(),
      category: form.category,
      stock: Number(form.stock) || 0,
      description: form.description.trim(),
    };

    if (editId) {
      updateProduct(editId, data);
      addNotification(`Yangilandi: ${data.name}`);
    } else {
      addProduct(data);
      addNotification(`Yangi mahsulot: ${data.name}`);
    }
    setOpen(false);
    setForm(empty);
    setEditId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Mahsulotlar ({products.length})</h2>
        <button onClick={openAdd} className="rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-4 py-2 text-sm font-semibold text-white">
          + Qo‘shish
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0c12] p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">
              {editId ? "Tahrirlash" : "Yangi mahsulot"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input value={form.name} onChange={set("name")} placeholder="Nomi *" required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={form.price} onChange={set("price")} placeholder="Narx *" required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
                <input type="number" value={form.oldPrice} onChange={set("oldPrice")} placeholder="Eski narx"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
              </div>
              <input value={form.image} onChange={set("image")} placeholder="Rasm URL (https://...) *" required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
              {form.image && (
                <img src={form.image} alt="preview" className="h-24 w-24 rounded-xl object-cover" onError={(e) => { e.target.style.display = "none"; }} />
              )}
              <div className="grid grid-cols-2 gap-3">
                <select value={form.category} onChange={set("category")}
                  className="w-full rounded-xl border border-white/10 bg-[#0a0c12] px-4 py-2.5 text-white">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input type="number" value={form.stock} onChange={set("stock")} placeholder="Ombor"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
              </div>
              <textarea value={form.description} onChange={set("description")} placeholder="Tavsif" rows={3}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none" />
              {error && <p className="text-sm text-red-400">{error}</p>}
              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] py-2.5 font-semibold text-white">
                  Saqlash
                </button>
                <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-white/10 px-5 py-2.5 text-[#8b92a8]">
                  Bekor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-[#8b92a8]">
              <th className="px-4 py-3">Mahsulot</th>
              <th className="px-4 py-3">Kategoriya</th>
              <th className="px-4 py-3">Narx</th>
              <th className="px-4 py-3">Ombor</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <span className="font-medium text-white">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[#8b92a8]">{p.category}</td>
                <td className="px-4 py-3 text-white">{formatPrice(p.price)}</td>
                <td className="px-4 py-3 text-[#8b92a8]">{p.stock}</td>
                <td className="px-4 py-3 space-x-2">
                  <button onClick={() => openEdit(p)} className="text-xs text-[#00d4ff] hover:underline">Tahrir</button>
                  <button onClick={() => { if (confirm("O‘chirilsinmi?")) deleteProduct(p.id); }} className="text-xs text-red-400 hover:underline">O‘chirish</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
