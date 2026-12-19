"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";

export default function AdminLayout({ children }) {
  const { user, ready } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (ready && (!user || user.role !== "admin")) {
      router.replace("/login?redirect=/admin");
    }
  }, [user, ready, router]);

  if (!ready || !user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-[#8b92a8]">
        <p>Admin uchun kirish talab qilinadi...</p>
        <p className="text-xs">admin@mail.com / admin123</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060a]">
      {/* Hide main navbar on admin - full admin layout */}
      <style>{`body > nav { display: none !important; }`}</style>
      <Sidebar />
      <div className="pl-60">
        <Header />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
