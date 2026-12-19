"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { products as initialProducts } from "@/data/products";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aether_products");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      }
    } catch (_) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_products", JSON.stringify(products));
  }, [products, ready]);

  const addProduct = (data) => {
    const id = String(Date.now());
    const product = {
      id,
      name: data.name,
      price: Number(data.price) || 0,
      oldPrice: data.oldPrice ? Number(data.oldPrice) : null,
      image: data.image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&h=600&fit=crop",
      category: data.category || "Boshqa",
      rating: 0,
      reviewsCount: 0,
      stock: Number(data.stock) || 0,
      description: data.description || "",
      comments: [],
    };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const getProduct = (id) => products.find((p) => p.id === String(id));

  return (
    <ProductsContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, getProduct, ready }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be inside ProductsProvider");
  return ctx;
}
