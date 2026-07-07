import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cable,
  Camera,
  Cpu,
  Gamepad2,
  Headphones,
  Home,
  Laptop,
  ShieldCheck,
  Sparkles,
  Truck,
  Watch,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/ProductCard";
import { categories, featuredProducts, latestProducts } from "@/data/products";
import heroImg from "@/assets/hero.jpg";

const iconMap: Record<string, typeof Cpu> = {
  Cpu,
  Headphones,
  Watch,
  Laptop,
  Home,
  Gamepad2,
  Camera,
  Cable,
};

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up text-primary-foreground">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-primary-foreground">
              <Sparkles className="h-4 w-4" /> New season, new tech
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Your universe of{" "}
              <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                premium tech
              </span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-primary-foreground/85">
              Discover curated electronics, audio and wearables — with live search,
              instant wishlists, and effortless checkout.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-white text-primary shadow-glow hover:bg-white/90">
                <Link to="/products">
                  Shop now <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/40 bg-white/10 text-primary-foreground hover:bg-white/20"
              >
                <Link to="/about">Learn more</Link>
              </Button>
            </div>
            <div className="mt-10 flex gap-8">
              {[
                { n: "10k+", l: "Products" },
                { n: "50k+", l: "Happy customers" },
                { n: "4.9★", l: "Avg. rating" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-2xl font-bold">{s.n}</p>
                  <p className="text-sm text-primary-foreground/75">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-in">
            <div className="animate-float overflow-hidden rounded-4xl border border-white/30 shadow-glow">
              <img
                src={heroImg}
                alt="Floating glassmorphism shopping bags with premium tech"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 rounded-3xl border border-border/60 bg-card p-6 shadow-card sm:grid-cols-3 -mt-8 relative z-10">
          {[
            { icon: Truck, t: "Free shipping", d: "On orders over $50" },
            { icon: RotateCcw, t: "30-day returns", d: "Hassle-free refunds" },
            { icon: ShieldCheck, t: "Secure checkout", d: "Encrypted & protected" },
          ].map((b) => (
            <div key={b.t} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-semibold">{b.t}</p>
                <p className="text-sm text-muted-foreground">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Shop by category</h2>
            <p className="mt-1 text-muted-foreground">Find exactly what you're looking for.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((c) => {
            const Icon = iconMap[c.icon] ?? Cpu;
            return (
              <Link
                key={c.id}
                to="/products"
                search={{ category: c.id }}
                className="group flex flex-col items-center gap-3 rounded-3xl border border-border/60 bg-card p-5 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-medium">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured products</h2>
            <p className="mt-1 text-muted-foreground">Hand-picked favorites this week.</p>
          </div>
          <Button asChild variant="ghost" className="rounded-full">
            <Link to="/products">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-4xl bg-gradient-hero px-8 py-14 text-center text-primary-foreground shadow-glow">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <h2 className="relative text-3xl font-bold sm:text-4xl">Summer Mega Sale — up to 40% off</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Limited time only. Refresh your setup with the season's best deals across every category.
          </p>
          <Button asChild size="lg" className="relative mt-7 rounded-full bg-white text-primary hover:bg-white/90">
            <Link to="/products">Explore deals <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Latest */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Latest arrivals</h2>
          <p className="mt-1 text-muted-foreground">Fresh drops, just landed.</p>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {latestProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
