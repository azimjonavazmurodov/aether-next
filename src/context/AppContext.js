"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/data/i18n";

const AppContext = createContext(null);

const DEMO_USERS = [
  { email: "user@mail.com", password: "123456", name: "User", role: "user" },
  { email: "admin@mail.com", password: "admin123", name: "Admin", role: "admin" },
];

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [compare, setCompare] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("uz");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const keys = {
        aether_cart: setCart,
        aether_fav: setFavorites,
        aether_user: setUser,
        aether_orders: setOrders,
        aether_compare: setCompare,
        aether_notif: setNotifications,
      };
      Object.entries(keys).forEach(([k, setter]) => {
        const v = localStorage.getItem(k);
        if (v) setter(JSON.parse(v));
      });
      const th = localStorage.getItem("aether_theme");
      const lg = localStorage.getItem("aether_lang");
      if (th) setTheme(th);
      if (lg) setLang(lg);
    } catch (_) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_cart", JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_fav", JSON.stringify(favorites));
  }, [favorites, ready]);
  useEffect(() => {
    if (!ready) return;
    if (user) localStorage.setItem("aether_user", JSON.stringify(user));
    else localStorage.removeItem("aether_user");
  }, [user, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_orders", JSON.stringify(orders));
  }, [orders, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_compare", JSON.stringify(compare));
  }, [compare, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_notif", JSON.stringify(notifications));
  }, [notifications, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme, ready]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("aether_lang", lang);
  }, [lang, ready]);

  const t = (key) => translations[lang]?.[key] || translations.uz[key] || key;

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...product, qty }];
    });
  };
  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };
  const clearCart = () => setCart([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };
  const isFavorite = (id) => favorites.includes(id);

  const toggleCompare = (id) => {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };
  const isCompare = (id) => compare.includes(id);
  const clearCompare = () => setCompare([]);

  const login = (email, password) => {
    const found = DEMO_USERS.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Email yoki parol noto‘g‘ri" };
    setUser({ email: found.email, name: found.name, role: found.role });
    return { ok: true, role: found.role };
  };
  const register = (email, password, name) => {
    if (DEMO_USERS.find((u) => u.email === email.trim().toLowerCase()))
      return { ok: false, error: "Bu email allaqachon bor" };
    if (password.length < 4) return { ok: false, error: "Parol kamida 4 belgi" };
    const newUser = {
      email: email.trim().toLowerCase(),
      password,
      name: name || email.split("@")[0],
      role: "user",
    };
    DEMO_USERS.push(newUser);
    setUser({ email: newUser.email, name: newUser.name, role: "user" });
    return { ok: true };
  };
  const logout = () => setUser(null);

  const placeOrder = (orderData) => {
    const order = {
      id: "ORD-" + Date.now().toString().slice(-6),
      ...orderData,
      items: [...cart],
      status: "Yangi",
      date: new Date().toLocaleDateString("uz-UZ"),
      createdAt: Date.now(),
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    addNotification("Buyurtma qabul qilindi: " + order.id);
    return order;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const addNotification = (text) => {
    setNotifications((prev) => [
      { id: Date.now(), text, read: false, date: new Date().toLocaleString("uz-UZ") },
      ...prev,
    ].slice(0, 30));
  };
  const markNotifRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const unreadNotif = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        cart, favorites, user, orders, compare, notifications,
        theme, setTheme, lang, setLang, t,
        addToCart, removeFromCart, updateQty, clearCart,
        toggleFavorite, isFavorite,
        toggleCompare, isCompare, clearCompare,
        login, register, logout,
        placeOrder, updateOrderStatus,
        addNotification, markNotifRead, unreadNotif,
        cartCount, cartTotal, ready,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
