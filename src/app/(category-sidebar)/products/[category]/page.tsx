import Image from "next/image";
import { Link } from "@/components/ui/link";
import { notFound } from "next/navigation";
import { getCategory, getCategoryProductCount } from "@/lib/queries";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return await db.select({ category: categories.slug }).from(categories);
}

export default async function Page(props: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await props.params;
  const urlDecoded = decodeURIComponent(category);

  const cat = await getCategory(urlDecoded);
  if (!cat) return notFound();

  const countRes = await getCategoryProductCount(urlDecoded);
  const finalCount = countRes[0]?.count;

  return (
    <div className="space-y-16">
      <div className="flex items-center gap-2 text-[12px] font-medium text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <span className="capitalize text-foreground">{urlDecoded}</span>
      </div>

      <div className="space-y-3 border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          Category
        </p>
        <h1 className="text-5xl font-bold capitalize tracking-tight text-foreground sm:text-6xl">
          {urlDecoded}
        </h1>
        {finalCount && (
          <p className="text-muted-foreground">
            {finalCount} {finalCount === 1 ? "product" : "products"} available
          </p>
        )}
      </div>

      <div className="space-y-14">
        {cat.subcollections.map((subcollection, index) => (
          <section key={index} className="space-y-8">
            <div className="flex items-center gap-6">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {subcollection.name}
              </h2>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {subcollection.subcategories.map(
                (subcategory, subcategoryIndex) => (
                  <Link
                    key={subcategoryIndex}
                    href={`/products/${category}/${subcategory.slug}`}
                    prefetch
                    className="group flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-accent/40"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <Image
                        src={subcategory.image_url ?? "/placeholder.svg"}
                        alt={subcategory.name}
                        fill
                        sizes="64px"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                        {subcategory.name}
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                        View range
                        <ArrowRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </div>
                    </div>
                  </Link>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}