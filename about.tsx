import { createFileRoute, Link } from "@tanstack/react-router";
import { Gem, Globe, Heart, Rocket, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ShopSphere — Premium Tech, Reimagined" },
      { name: "description", content: "ShopSphere is a modern tech marketplace built on curation, craft and delightful shopping experiences." },
      { property: "og:title", content: "About ShopSphere" },
      { property: "og:description", content: "Premium tech, reimagined. Learn our story and values." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-center text-primary-foreground">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4">
          <h1 className="text-4xl font-bold sm:text-5xl">Premium tech, reimagined</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">
            ShopSphere began with a simple belief: shopping for technology should feel as beautiful as the products themselves.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { n: "50k+", l: "Customers worldwide" },
            { n: "10k+", l: "Curated products" },
            { n: "4.9★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="rounded-3xl border border-border/60 bg-card p-8 text-center shadow-card">
              <p className="text-4xl font-bold text-gradient">{s.n}</p>
              <p className="mt-2 text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <h2 className="mb-8 text-center text-3xl font-bold">What we stand for</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Gem, t: "Curation over clutter", d: "Every product is hand-selected for quality, design and value." },
            { icon: ShieldCheck, t: "Trust & security", d: "Encrypted checkout and buyer protection on every order." },
            { icon: Rocket, t: "Effortless experience", d: "Live search, instant wishlists and lightning-fast pages." },
            { icon: Heart, t: "Customer obsession", d: "Human support that genuinely cares about your experience." },
            { icon: Globe, t: "Global reach", d: "Fast, reliable delivery to customers around the world." },
            { icon: Users, t: "Community first", d: "Real reviews from real people you can actually trust." },
          ].map((v) => (
            <div key={v.t} className="rounded-3xl border border-border/60 bg-card p-6 shadow-card transition-transform hover:-translate-y-1">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                <v.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="rounded-4xl bg-gradient-hero px-8 py-14 text-center text-primary-foreground shadow-glow">
          <h2 className="text-3xl font-bold">Ready to explore?</h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/85">Join thousands who upgraded their tech with ShopSphere.</p>
          <Button asChild size="lg" className="mt-6 rounded-full bg-white text-primary hover:bg-white/90">
            <Link to="/products">Shop the collection</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
