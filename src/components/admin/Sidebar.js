"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/products", label: "Mahsulotlar", icon: "📦" },
  { href: "/admin/orders", label: "Buyurtmalar", icon: "🧾" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-white/10 bg-[#0a0c12]">
      <div className="flex h-14 items-center gap-2 border-b border-white/10 px-5">
        <span className="font-bold tracking-widest bg-gradient-to-r from-white to-[#00d4ff] bg-clip-text text-transparent">AETHER</span>
        <span className="rounded bg-[#7c5cff]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#7c5cff]">Admin</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {links.map((link) => {
          const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <Link key={link.href} href={link.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-[#7c5cff]/20 text-white" : "text-[#8b92a8] hover:bg-white/5 hover:text-white"
              }`}>
              <span>{link.icon}</span>{link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <Link href="/" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-[#8b92a8] hover:text-white">← Marketga</Link>
      </div>
    </aside>
  );
}
