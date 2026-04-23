import { createContext, useContext, useMemo, useState, ReactNode, useCallback } from "react";
import type { FoodItem } from "@/data/quickbite";

export interface CartLine extends FoodItem {
  qty: number;
}

interface CartCtx {
  items: CartLine[];
  add: (f: FoodItem) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  count: number;
  subtotal: number;
}

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((f: FoodItem) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === f.id);
      if (existing) return prev.map((p) => (p.id === f.id ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...f, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const remove = useCallback((id: string) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setItems((p) => (qty <= 0 ? p.filter((i) => i.id !== id) : p.map((i) => (i.id === id ? { ...i, qty } : i)))),
    []
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      add,
      remove,
      setQty,
      clear,
      open,
      setOpen,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
    }),
    [items, open, add, remove, setQty, clear]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};
