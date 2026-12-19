"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { id: number; name: string; price: number; img: string; color: string; qty: number };
export type User = { name: string; email: string };

type Store = {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  wishlist: number[];
  user: User | null;
  drawerOpen: boolean;
  toast: string | null;
  setDrawerOpen: (v: boolean) => void;
  addToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  changeQty: (id: number, color: string, delta: number) => void;
  removeFromCart: (id: number, color: string) => void;
  clearCart: () => void;
  toggleWish: (id: number) => void;
  login: (u: User) => void;
  logout: () => void;
  notify: (msg: string) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "stride-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // load saved data once on the client
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        setCart(d.cart ?? []);
        setWishlist(d.wishlist ?? []);
        setUser(d.user ?? null);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart, wishlist, user }));
    } catch {}
  }, [cart, wishlist, user, hydrated]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart: Store["addToCart"] = useCallback((item, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id && p.color === item.color);
      if (found) return prev.map((p) => (p === found ? { ...p, qty: p.qty + qty } : p));
      return [...prev, { ...item, qty }];
    });
    setToast(`${item.name} added to cart`);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const changeQty = useCallback((id: number, color: string, delta: number) => {
    setCart((prev) => prev.map((p) => (p.id === id && p.color === color ? { ...p, qty: Math.max(1, p.qty + delta) } : p)));
  }, []);

  const removeFromCart = useCallback((id: number, color: string) => {
    setCart((prev) => prev.filter((p) => !(p.id === id && p.color === color)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback((id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const login = useCallback((u: User) => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);

  const value = useMemo<Store>(
    () => ({
      cart,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      subtotal: cart.reduce((n, i) => n + i.qty * i.price, 0),
      wishlist, user, drawerOpen, toast,
      setDrawerOpen, addToCart, changeQty, removeFromCart, clearCart, toggleWish, login, logout, notify,
    }),
    [cart, wishlist, user, drawerOpen, toast, addToCart, changeQty, removeFromCart, clearCart, toggleWish, login, logout, notify]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}
