"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";

function LoginForm() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { login, register, user } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  if (user) {
    if (typeof window !== "undefined") {
      router.replace(user.role === "admin" ? "/admin" : redirect);
    }
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (mode === "login") {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(res.role === "admin" ? "/admin" : redirect);
    } else {
      const res = register(email, password, name);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirect);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
      <h1 className="mb-2 text-center text-2xl font-bold text-white">
        {mode === "login" ? "Kirish" : "Ro‘yxatdan o‘tish"}
      </h1>
      <p className="mb-6 text-center text-sm text-[#8b92a8]">
        Email va parol kiriting
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div>
            <label className="mb-1.5 block text-sm text-[#8b92a8]">Ism</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ismingiz"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#7c5cff]"
            />
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-sm text-[#8b92a8]">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@mail.com"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#7c5cff]"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-[#8b92a8]">Parol</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#7c5cff]"
            required
          />
        </div>

        {error && (
          <p className="rounded-xl bg-red-500/15 px-4 py-2 text-sm text-red-400">{error}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-[#7c5cff] to-[#5a3fd4] py-3 font-semibold text-white"
        >
          {mode === "login" ? "Kirish" : "Ro‘yxatdan o‘tish"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[#8b92a8]">
        {mode === "login" ? (
          <>
            Hisob yo‘q?{" "}
            <button type="button" onClick={() => { setMode("register"); setError(""); }} className="text-[#00d4ff] hover:underline">
              Ro‘yxatdan o‘tish
            </button>
          </>
        ) : (
          <>
            Allaqachon bor?{" "}
            <button type="button" onClick={() => { setMode("login"); setError(""); }} className="text-[#00d4ff] hover:underline">
              Kirish
            </button>
          </>
        )}
      </p>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs text-[#8b92a8]">
        <p className="mb-1 font-semibold text-white">Demo akkauntlar:</p>
        <p>User: <span className="text-[#00d4ff]">user@mail.com</span> / 123456</p>
        <p>Admin: <span className="text-[#00d4ff]">admin@mail.com</span> / admin123</p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <Suspense fallback={<div className="text-center text-[#8b92a8]">Yuklanmoqda...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
