"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function MobileNav() {
  const pathname = usePathname();
  const { cartCount, favorites, t } = useApp();
  if (pathname?.startsWith("/admin")) return null;

  const items = [
    { href: "/", icon: "🏠", label: t("home") },
    { href: "/favorites", icon: "❤️", label: t("favorites"), badge: favorites.length },
    { href: "/cart", icon: "🛒", label: t("cart"), badge: cartCount },
    { href: "/orders", icon: "📦", label: t("orders") },
    { href: "/login", icon: "👤", label: t("login") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md sm:hidden">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] ${
              active ? "text-[#00d4ff]" : "text-[var(--muted)]"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
            {item.badge > 0 && (
              <span className="absolute right-1/4 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#7c5cff] text-[9px] text-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
