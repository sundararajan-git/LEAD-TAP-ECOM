import { Link } from "@/components/ui/link";
import { getCollections, getProductCount } from "@/lib/queries";
import Image from "next/image";
import { ArrowRight, ShoppingBag, Truck, Leaf, Star } from "lucide-react";

export const revalidate = 3600;

export default async function HomePage() {
  const [collections, productCount] = await Promise.all([
    getCollections(),
    getProductCount(),
  ]);

  const totalProducts = productCount.at(0)?.count ?? 0;

  const featuredCategories = collections
    .flatMap((c) => c.categories)
    .slice(0, 8);

  return (
    <div>
      <section
        className="relative min-h-[600px] overflow-hidden px-6 md:min-h-[680px]"
        style={{ backgroundColor: "hsl(157 50% 13%)" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_bottom,_rgba(180,240,180,0.08)_0%,_transparent_70%)]" />

        <div className="relative mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center md:min-h-[680px] md:flex-row md:items-center md:gap-16">
          <div className="flex-1 space-y-8 py-20 md:py-0">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/40">
                Eco Essentials · Planet-Friendly
              </p>
            </div>

            <h1 className="text-5xl font-bold leading-[1.06] text-white sm:text-6xl lg:text-7xl">
              Eco-Friendly <br />
              <em className="font-display font-normal not-italic text-white/85">
                Kitchenware{" "}
              </em>
              <br />
              for a greener home
            </h1>

            <p className="max-w-md text-base leading-relaxed text-white/60">
              Explore {totalProducts.toLocaleString()}+ curated ceramic and
              eco-friendly kitchen pieces — made with sustainable materials and
              timeless design.
            </p>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:opacity-90"
              >
                Shop now
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <span className="text-sm text-white/40">
                Free delivery on orders over $75
              </span>
            </div>
          </div>

        </div>
      </section>

      <div className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-6 md:grid-cols-4">
          {[
            { icon: Leaf, label: "Natural Finish", sub: "100% eco materials" },
            { icon: Truck, label: "Free Shipping", sub: "Orders over $75" },
            { icon: Star, label: "Top Rated", sub: "96% satisfaction" },
            {
              icon: ShoppingBag,
              label: "Easy Returns",
              sub: "30-day guarantee",
            },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 px-4 py-5 md:px-6"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              Eco Essentials Planet-Friendly
            </p>
            <h2 className="text-3xl sm:text-4xl">
              <span className="font-bold text-foreground">Bestselling </span>
              <span className="text-muted-foreground">✦ </span>
              <em className="font-display text-foreground">Products</em>
            </h2>
          </div>
          <Link
            href="/shop"
            className="group hidden items-center gap-1.5 rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted-foreground transition-all hover:border-primary hover:text-foreground sm:inline-flex"
          >
            More products{" "}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {featuredCategories.map((category, i) => (
            <Link
              key={category.name}
              href={`/products/${category.slug}`}
              prefetch
              className="group"
            >
              <div className="relative mb-3 aspect-square overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <Image
                  src={category.image_url ?? "/placeholder.svg"}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 45vw, 24vw"
                  priority={i < 4}
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
                {i === 0 && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold text-accent-foreground">
                    Promotion
                  </span>
                )}
                {i === 1 && (
                  <span className="absolute left-3 top-3 rounded-full border border-border bg-white px-2.5 py-0.5 text-[10px] font-semibold text-foreground">
                    New
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                {category.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="mx-4 overflow-hidden rounded-3xl px-10 py-16 sm:mx-6 md:px-16 md:py-20"
        style={{ backgroundColor: "hsl(157 50% 13%)" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">
              Our Promise
            </p>
            <p className="text-xl leading-relaxed text-white/80 sm:text-2xl">
              We craft <em className="font-display">kitchenware</em> you can
              trust for years to come — through everyday meals and{" "}
              <em className="font-display">evolving lifestyles.</em> Each piece
              is thoughtfully made with{" "}
              <em className="font-display">sustainable materials.</em>
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90"
            >
              Explore All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="border-t border-border bg-secondary/30 px-6 py-14 text-center">
        <div className="mx-auto max-w-xl space-y-5">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Ready to shop?
          </h2>
          <p className="text-muted-foreground">
            Browse our full collection of eco-friendly kitchen essentials.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            Browse All Collections <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}