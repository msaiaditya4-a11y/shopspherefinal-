import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingCart, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/shop/StarRating";
import { ProductCard } from "@/components/shop/ProductCard";
import { useShop } from "@/lib/shop-store";
import { getProduct, getCategory, products } from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$productId")({
  head: ({ params }) => {
    const p = getProduct(params.productId);
    if (!p) return { meta: [{ title: "Product not found — ShopSphere" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.name} — ShopSphere` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.name} — ShopSphere` },
        { property: "og:description", content: p.description },
        { property: "og:image", content: p.image },
        { name: "twitter:image", content: p.image },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => <NotFound />,
});

function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Product not found</h1>
      <p className="mt-2 text-muted-foreground">This product may have sold out or been removed.</p>
      <Button asChild className="mt-6 rounded-full bg-gradient-brand">
        <Link to="/products">Back to shop</Link>
      </Button>
    </div>
  );
}

function ProductPage() {
  const { productId } = Route.useParams();
  const router = useRouter();
  const product = getProduct(productId);
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const [qty, setQty] = useState(1);

  if (!product) return <NotFound />;

  const category = getCategory(product.category);
  const saved = inWishlist(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <button
        onClick={() => router.history.back()}
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-4xl border border-border/60 bg-card shadow-card">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" width={800} height={800} />
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded-full bg-gradient-brand px-3 py-1 text-sm font-semibold text-primary-foreground">
              -{discount}%
            </span>
          )}
        </div>

        <div>
          {category && (
            <Link to="/products" search={{ category: category.id }}>
              <Badge variant="secondary" className="rounded-full">{category.name}</Badge>
            </Link>
          )}
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-muted-foreground">by {product.brand}</p>

          <div className="mt-4 flex items-center gap-3">
            <StarRating rating={product.rating} className="[&_svg]:h-5 [&_svg]:w-5" />
            <span className="text-sm text-muted-foreground">
              {product.rating} · {product.reviews.toLocaleString()} reviews
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-bold text-gradient">${product.price}</span>
            {product.oldPrice && (
              <span className="text-xl text-muted-foreground line-through">${product.oldPrice}</span>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
            <Check className="h-4 w-4" /> In stock — {product.stock} available
          </div>

          <Separator className="my-6" />

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button
              size="lg"
              className="flex-1 rounded-full bg-gradient-brand shadow-glow"
              onClick={() => addToCart(product.id, qty)}
            >
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              <Heart className={cn("h-5 w-5", saved && "fill-destructive text-destructive")} />
            </Button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Truck, t: "Free shipping" },
              { icon: RotateCcw, t: "30-day returns" },
              { icon: ShieldCheck, t: "2-year warranty" },
            ].map((b) => (
              <div key={b.t} className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card p-3 text-sm shadow-card">
                <b.icon className="h-4 w-4 text-primary" /> {b.t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
