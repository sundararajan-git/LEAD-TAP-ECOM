import { getCollections, getProductCount } from "@/lib/queries";
import { Link } from "@/components/ui/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Shop — Browse Collections",
  description:
    "Browse all eco-friendly kitchen collections and find your perfect piece.",
};

export const revalidate = 3600;

export default async function ShopPage() {
  const [collections, productCount] = await Promise.all([
    getCollections(),
    getProductCount(),
  ]);

  const totalProducts = productCount.at(0)?.count ?? 0;

  return (
    <div className="space-y-16">
      <div className="space-y-3 border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Eco Essentials · Planet-Friendly
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          Shop
          <em className="font-display ml-3 font-normal">Collections</em>
        </h1>
        <p className="text-muted-foreground">
          {totalProducts.toLocaleString()}+ handcrafted eco-friendly pieces,
          ready to ship.
        </p>
      </div>

      {collections.map((collection) => (
        <section
          key={collection.name}
          id={collection.slug}
          className="scroll-mt-28"
        >
          <div className="mb-8 flex items-end justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Collection
              </p>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                {collection.name}
              </h2>
            </div>
            <Link
              href={`/products/${collection.categories[0]?.slug ?? ""}`}
              className="group hidden items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:flex"
            >
              View all{" "}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {collection.categories.map((category, i) => (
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
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 22vw"
                    priority={i < 4}
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                    {category.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Explore range →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}