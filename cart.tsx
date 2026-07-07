import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Tag, Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — ShopSphere" }, { name: "robots", content: "noindex" }] }),
  component: CartPage,
});

function CartPage() {
  const { cartDetailed, setQty, removeFromCart, cartTotal } = useShop();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(0);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "SPHERE10") {
      setApplied(0.1);
      toast.success("Coupon applied — 10% off!");
    } else if (code === "WELCOME20") {
      setApplied(0.2);
      toast.success("Coupon applied — 20% off!");
    } else {
      setApplied(0);
      toast.error("Invalid coupon code");
    }
  };

  const shipping = cartTotal > 50 || cartTotal === 0 ? 0 : 6.99;
  const discount = cartTotal * applied;
  const total = cartTotal - discount + shipping;

  if (cartDetailed.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-glow">
          <ShoppingBag className="h-9 w-9" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Discover something you'll love.</p>
        <Button asChild className="mt-6 rounded-full bg-gradient-brand">
          <Link to="/products">Start shopping <ArrowRight className="ml-1 h-4 w-4" /></Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cartDetailed.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-3xl border border-border/60 bg-card p-4 shadow-card">
              <Link to="/product/$productId" params={{ productId: item.id }} className="shrink-0">
                <img src={item.product.image} alt={item.product.name} className="h-24 w-24 rounded-2xl object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link to="/product/$productId" params={{ productId: item.id }} className="line-clamp-1 font-display font-semibold hover:text-primary">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.product.brand}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} aria-label="Remove item" className="text-muted-foreground transition-colors hover:text-destructive">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-border">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease">
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="w-9 text-center text-sm font-semibold">{item.qty}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase">
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  <span className="font-bold text-gradient">${(item.product.price * item.qty).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-3xl border border-border/60 bg-card p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold">Order Summary</h2>
          <div className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="rounded-full pl-9" />
            </div>
            <Button variant="outline" className="rounded-full" onClick={applyCoupon}>Apply</Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Try <span className="font-semibold">SPHERE10</span> or <span className="font-semibold">WELCOME20</span></p>

          <Separator className="my-5" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            {discount > 0 && (
              <div className="flex justify-between text-primary"><span>Discount</span><span>-${discount.toFixed(2)}</span></div>
            )}
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
          </div>
          <Separator className="my-5" />
          <div className="flex items-baseline justify-between">
            <span className="font-display font-semibold">Total</span>
            <span className="text-2xl font-bold text-gradient">${total.toFixed(2)}</span>
          </div>
          <Button className="mt-6 w-full rounded-full bg-gradient-brand shadow-glow" size="lg" onClick={() => toast.info("Checkout is coming in the next build phase!")}>
            Proceed to checkout
          </Button>
          <Button asChild variant="ghost" className="mt-2 w-full rounded-full">
            <Link to="/products">Continue shopping</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
