"use client";

import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

const titles = {
  "/admin": "Dashboard",
  "/admin/products": "Mahsulotlar",
  "/admin/orders": "Buyurtmalar",
};

export default function Header() {
  const pathname = usePathname();
  const { user } = useApp();
  const title = titles[pathname] || "Admin";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#05060a]/90 px-6 backdrop-blur">
      <h1 className="font-semibold text-white">{title}</h1>
      <span className="text-sm text-[#8b92a8]">{user?.name || "Admin"}</span>
    </header>
  );
}
