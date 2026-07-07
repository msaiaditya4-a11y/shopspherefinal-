import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal, Search as SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { ProductCard } from "@/components/shop/ProductCard";
import { categories, products } from "@/data/products";

interface ProductSearch {
  q?: string;
  category?: string;
  sort?: string;
  page?: number;
}

const PAGE_SIZE = 8;
const MAX_PRICE = 1500;

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
    sort: typeof search.sort === "string" ? search.sort : undefined,
    page: typeof search.page === "number" ? search.page : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop All Products — ShopSphere" },
      {
        name: "description",
        content: "Browse the full ShopSphere catalog. Filter by category and price, sort, and find your next favorite gadget.",
      },
      { property: "og:title", content: "Shop All Products — ShopSphere" },
      { property: "og:description", content: "Filter, sort and discover premium tech at ShopSphere." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = search.category ?? "all";
  const sort = search.sort ?? "featured";
  const page = search.page ?? 1;
  const query = search.q ?? "";

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchQuery =
        !query ||
        `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase());
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchCat && matchQuery && matchPrice;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list = [...list].sort((a, b) => b.createdAt - a.createdAt);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [activeCategory, query, sort, priceRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const update = (patch: Partial<ProductSearch>) =>
    navigate({ search: (prev: ProductSearch) => ({ ...prev, page: 1, ...patch }) });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="mt-1 text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
          {activeCategory !== "all" && ` in ${categories.find((c) => c.id === activeCategory)?.name}`}
          {query && ` for “${query}”`}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar filters */}
        <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <div className="sticky top-24 space-y-6 rounded-3xl border border-border/60 bg-card p-5 shadow-card">
            <div>
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => update({ q: e.target.value || undefined })}
                  placeholder="Search..."
                  className="rounded-full pl-9"
                />
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-display font-semibold">Categories</h3>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => update({ category: undefined })}
                  className={`rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    activeCategory === "all" ? "bg-gradient-brand text-primary-foreground" : "hover:bg-secondary"
                  }`}
                >
                  All categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => update({ category: c.id })}
                    className={`rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      activeCategory === c.id ? "bg-gradient-brand text-primary-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-display font-semibold">Price range</h3>
              <Slider
                value={priceRange}
                onValueChange={(v) => setPriceRange(v as [number, number])}
                min={0}
                max={MAX_PRICE}
                step={10}
              />
              <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <Button
              variant="outline"
              className="rounded-full lg:hidden"
              onClick={() => setShowFilters((s) => !s)}
            >
              <SlidersHorizontal className="mr-1 h-4 w-4" /> Filters
            </Button>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-sm text-muted-foreground sm:inline">Sort by</span>
              <Select value={sort} onValueChange={(v) => update({ sort: v })}>
                <SelectTrigger className="w-44 rounded-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="rounded-3xl border border-border/60 bg-card p-16 text-center shadow-card">
              <p className="text-lg font-semibold">No products found</p>
              <p className="mt-1 text-muted-foreground">Try adjusting your filters or search.</p>
              <Button className="mt-4 rounded-full bg-gradient-brand" onClick={() => { update({ category: undefined, q: undefined }); setPriceRange([0, MAX_PRICE]); }}>
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination className="mt-10">
              <PaginationContent>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <PaginationItem key={i}>
                    <Button
                      variant={current === i + 1 ? "default" : "outline"}
                      size="icon"
                      className={`rounded-full ${current === i + 1 ? "bg-gradient-brand" : ""}`}
                      onClick={() => navigate({ search: (prev: ProductSearch) => ({ ...prev, page: i + 1 }) })}
                    >
                      {i + 1}
                    </Button>
                  </PaginationItem>
                ))}
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </div>
  );
}
