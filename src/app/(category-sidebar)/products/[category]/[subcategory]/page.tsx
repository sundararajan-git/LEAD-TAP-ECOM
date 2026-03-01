import { notFound } from "next/navigation";
import { ProductLink } from "@/components/ui/product-card";
import type { Metadata } from "next";
import {
  getProductsForSubcategory,
  getSubcategory,
  getSubcategoryProductCount,
} from "@/lib/queries";
import { Link } from "@/components/ui/link";

export async function generateMetadata(props: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { subcategory: subcategoryParam } = await props.params;
  const urlDecoded = decodeURIComponent(subcategoryParam);

  const [subcategory, rows] = await Promise.all([
    getSubcategory(urlDecoded),
    getSubcategoryProductCount(urlDecoded),
  ]);

  if (!subcategory) return notFound();

  const description = rows[0]?.count
    ? `Explore ${rows[0]?.count} handcrafted pieces in ${subcategory.name} — designed with timeless simplicity and sustainability in mind.`
    : undefined;

  return {
    title: `${subcategory.name} | Crookeries`,
    description,
    openGraph: {
      title: `${subcategory.name} | Crookeries`,
      description,
    },
  };
}

export default async function Page(props: {
  params: Promise<{ subcategory: string; category: string }>;
}) {
  const { subcategory, category } = await props.params;
  const urlDecodedSubcategory = decodeURIComponent(subcategory);

  const [products, countRes, subcategoryData] = await Promise.all([
    getProductsForSubcategory(urlDecodedSubcategory),
    getSubcategoryProductCount(urlDecodedSubcategory),
    getSubcategory(urlDecodedSubcategory),
  ]);

  if (!products || !subcategoryData) return notFound();

  const finalCount = countRes[0]?.count ?? 0;

  return (
    <div className="space-y-14">
      <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/${category}`}
          className="capitalize transition-colors hover:text-foreground"
        >
          {category}
        </Link>
        <span>/</span>
        <span className="capitalize text-foreground">
          {subcategoryData.name}
        </span>
      </div>

      <div className="space-y-3 border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          Subcategory
        </p>
        <h1 className="text-5xl font-bold capitalize tracking-tight text-foreground sm:text-6xl">
          {subcategoryData.name}
        </h1>
        <p className="text-muted-foreground">
          {finalCount > 0
            ? `${finalCount} ${finalCount === 1 ? "product" : "products"} available`
            : "No products currently available."}
        </p>
      </div>

      {finalCount > 0 ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductLink
              key={product.name}
              loading="eager"
              category_slug={category}
              subcategory_slug={subcategory}
              product={product}
              imageUrl={product.image_url}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-card p-12 text-center text-muted-foreground">
          Products for this collection are coming soon.
        </div>
      )}
    </div>
  );
}