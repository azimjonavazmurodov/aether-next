"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const {
    cartCount, favorites, user, logout, t,
    theme, setTheme, lang, setLang,
    notifications, unreadNotif, markNotifRead, compare,
  } = useApp();
  const [showNotif, setShowNotif] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold tracking-widest bg-gradient-to-r from-white to-[#00d4ff] bg-clip-text text-transparent">
          AETHER
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Theme */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5"
            title={t("theme")}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* Lang */}
          <button
            onClick={() => setLang(lang === "uz" ? "ru" : "uz")}
            className="rounded-xl px-2 py-2 text-xs font-bold text-[var(--muted)] hover:bg-white/5"
          >
            {lang === "uz" ? "RU" : "UZ"}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotif(!showNotif); markNotifRead(); }}
              className="relative rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5"
            >
              🔔
              {unreadNotif > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ff4d9e] text-[9px] font-bold text-white">
                  {unreadNotif}
                </span>
              )}
            </button>
            {showNotif && (
              <div className="absolute right-0 top-full z-50 mt-2 w-72 max-h-80 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-2 shadow-xl">
                {notifications.length === 0 ? (
                  <p className="p-3 text-sm text-[var(--muted)]">{t("notifications")}: —</p>
                ) : (
                  notifications.slice(0, 10).map((n) => (
                    <div key={n.id} className="border-b border-[var(--border)] px-3 py-2 text-sm last:border-0">
                      <p className="text-[var(--text)]">{n.text}</p>
                      <p className="text-[10px] text-[var(--muted)]">{n.date}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <Link href="/compare" className="relative hidden rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5 sm:inline">
            ⚖️
            {compare.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#00d4ff] text-[9px] font-bold text-black">
                {compare.length}
              </span>
            )}
          </Link>

          <Link href="/orders" className="hidden rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5 sm:inline">
            📦
          </Link>

          <Link href="/favorites" className="relative rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5">
            ❤️
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ff4d9e] text-[9px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative rounded-xl px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5">
            🛒
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#7c5cff] text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-1">
              {user.role === "admin" && (
                <Link href="/admin" className="rounded-xl bg-[#7c5cff]/20 px-2 py-1.5 text-xs text-[#00d4ff]">
                  {t("admin")}
                </Link>
              )}
              <button onClick={logout} className="rounded-xl px-2 py-2 text-xs text-[var(--muted)] hover:text-white">
                {t("logout")}
              </button>
            </div>
          ) : (
            <Link href="/login" className="rounded-full bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] px-3 py-1.5 text-xs font-semibold text-white">
              {t("login")}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
