import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ProductsProvider } from "@/context/ProductsContext";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AETHER Market — Online do‘kon",
  description: "Zamonaviy marketplace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className="h-full antialiased" data-theme="dark">
      <body className={`${inter.className} min-h-full bg-[var(--background)] text-[var(--text)] pb-16 sm:pb-0`}>
        <AppProvider>
          <ProductsProvider>
            <Navbar />
            <main className="min-h-[calc(100vh-56px)]">{children}</main>
            <MobileNav />
          </ProductsProvider>
        </AppProvider>
      </body>
    </html>
  );
}
