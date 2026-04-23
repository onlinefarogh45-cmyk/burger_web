import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export const CartDrawer = () => {
  const { items, open, setOpen, setQty, remove, subtotal, clear } = useCart();
  const fee = items.length ? 2.99 : 0;
  const total = subtotal + fee;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-0 bg-foreground/40 backdrop-blur-sm z-[60] transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:max-w-md bg-background z-[61] shadow-soft border-l border-border flex flex-col transition-transform duration-500 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        <header className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-xl">Your Cart</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close cart">
            <X className="w-5 h-5" />
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full grid place-items-center text-center py-20">
              <div>
                <div className="mx-auto w-16 h-16 rounded-full bg-secondary grid place-items-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-muted-foreground" />
                </div>
                <p className="font-semibold">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Add something delicious to get started.</p>
              </div>
            </div>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-4 items-center bg-card border border-border rounded-2xl p-3 animate-fade-in">
                <img src={i.image} alt={i.name} width={80} height={80} className="w-16 h-16 rounded-xl object-contain bg-secondary p-1" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{i.name}</p>
                  <p className="text-xs text-muted-foreground">${i.price.toFixed(2)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="w-7 h-7 rounded-full border border-border grid place-items-center hover:bg-secondary" aria-label="Decrease">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="w-7 h-7 rounded-full bg-primary text-primary-foreground grid place-items-center hover:scale-110 transition-transform" aria-label="Increase">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button onClick={() => remove(i.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-border p-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery fee</span>
              <span className="font-semibold">${fee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base pt-2 border-t border-border">
              <span className="font-bold">Total</span>
              <span className="font-display font-extrabold text-xl">${total.toFixed(2)}</span>
            </div>
            <Button size="lg" className="w-full h-12 rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              Checkout
            </Button>
            <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-destructive transition-colors">
              Clear cart
            </button>
          </footer>
        )}
      </aside>
    </>
  );
};
