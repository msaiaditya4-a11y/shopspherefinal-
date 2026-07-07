import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, ShoppingBag, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/products" as const },
      { label: "Featured", to: "/products" as const },
      { label: "Wishlist", to: "/wishlist" as const },
      { label: "Cart", to: "/cart" as const },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" as const },
      { label: "Contact", to: "/contact" as const },
      { label: "Careers", to: "/about" as const },
      { label: "Blog", to: "/about" as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-gradient-hero text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 backdrop-blur">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold">ShopSphere</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/80">
            Your universe of premium tech. Curated products, effortless checkout, and delight in every detail.
          </p>
          <div className="mt-5 flex gap-2">
            {[Twitter, Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors hover:bg-white/25"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-display font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              {col.links.map((l, i) => (
                <li key={i}>
                  <Link to={l.to} className="transition-colors hover:text-primary-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-display font-semibold">Stay in the loop</h4>
          <p className="mt-4 text-sm text-primary-foreground/80">
            Subscribe for drops, deals, and new arrivals.
          </p>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="you@email.com"
              className="rounded-full border-white/20 bg-white/15 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button type="submit" className="rounded-full bg-white text-primary hover:bg-white/90">
              Join
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-primary-foreground/70 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p>Crafted with care · Modern glassmorphism</p>
        </div>
      </div>
    </footer>
  );
}