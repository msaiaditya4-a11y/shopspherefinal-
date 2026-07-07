import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { products, type Product } from "@/data/products";

export interface CartItem {
  id: string;
  qty: number;
}

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  cartCount: number;
  cartTotal: number;
  cartDetailed: (CartItem & { product: Product })[];
}

const ShopContext = createContext<ShopState | null>(null);

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Read persisted state after mount to avoid SSR/hydration mismatch.
  useEffect(() => {
    setCart(load<CartItem[]>("shopsphere:cart", []));
    setWishlist(load<string[]>("shopsphere:wishlist", []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("shopsphere:cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("shopsphere:wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const value = useMemo<ShopState>(() => {
    const addToCart = (id: string, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === id);
        if (existing) {
          return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
        }
        return [...prev, { id, qty }];
      });
      const p = products.find((x) => x.id === id);
      toast.success(`${p?.name ?? "Item"} added to cart`);
    };

    const removeFromCart = (id: string) => setCart((prev) => prev.filter((i) => i.id !== id));

    const setQty = (id: string, qty: number) =>
      setCart((prev) =>
        prev
          .map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
          .filter((i) => i.qty > 0),
      );

    const clearCart = () => setCart([]);

    const toggleWishlist = (id: string) => {
      setWishlist((prev) => {
        const has = prev.includes(id);
        const p = products.find((x) => x.id === id);
        toast[has ? "message" : "success"](
          has ? `${p?.name ?? "Item"} removed from wishlist` : `${p?.name ?? "Item"} saved to wishlist`,
        );
        return has ? prev.filter((x) => x !== id) : [...prev, id];
      });
    };

    const cartDetailed = cart
      .map((i) => {
        const product = products.find((p) => p.id === i.id);
        return product ? { ...i, product } : null;
      })
      .filter(Boolean) as (CartItem & { product: Product })[];

    return {
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      toggleWishlist,
      inWishlist: (id: string) => wishlist.includes(id),
      cartCount: cart.reduce((sum, i) => sum + i.qty, 0),
      cartTotal: cartDetailed.reduce((sum, i) => sum + i.product.price * i.qty, 0),
      cartDetailed,
    };
  }, [cart, wishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}

// Simple theme (dark mode) toggle with persistence.
export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = (window.localStorage.getItem("shopsphere:theme") as "light" | "dark" | null) ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(stored);
    document.documentElement.classList.toggle("dark", stored === "dark");
  }, []);

  const toggle = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("shopsphere:theme", next);
      return next;
    });
  };

  return { theme, toggle };
}