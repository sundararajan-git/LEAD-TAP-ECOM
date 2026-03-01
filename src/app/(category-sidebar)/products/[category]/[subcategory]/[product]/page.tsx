import { ProductLink } from "@/components/ui/product-card";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartForm } from "@/components/add-to-cart-form";
import { Metadata } from "next";
import { Link } from "@/components/ui/link";

import { getProductDetails, getProductsForSubcategory } from "@/lib/queries";

export async function generateMetadata(props: {
  params: Promise<{ product: string; category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { product: productParam } = await props.params;
  const urlDecodedProduct = decodeURIComponent(productParam);

  const product = await getProductDetails(urlDecodedProduct);
  if (!product) return notFound();

  return {
    title: `${product.name} | Crookeries`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Crookeries`,
      description: product.description,
    },
  };
}

export default async function Page(props: {
  params: Promise<{
    product: string;
    subcategory: string;
    category: string;
  }>;
}) {
  const { product, subcategory, category } = await props.params;

  const urlDecodedProduct = decodeURIComponent(product);
  const urlDecodedSubcategory = decodeURIComponent(subcategory);

  const [productData, relatedUnshifted] = await Promise.all([
    getProductDetails(urlDecodedProduct),
    getProductsForSubcategory(urlDecodedSubcategory),
  ]);

  if (!productData) return notFound();

  const currentProductIndex = relatedUnshifted.findIndex(
    (p) => p.slug === productData.slug,
  );

  const related = [
    ...relatedUnshifted.slice(currentProductIndex + 1),
    ...relatedUnshifted.slice(0, currentProductIndex),
  ];

  return (
    <div className="space-y-20">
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
        <Link
          href={`/products/${category}/${subcategory}`}
          className="capitalize transition-colors hover:text-foreground"
        >
          {subcategory}
        </Link>
        <span>/</span>
        <span className="text-foreground">{productData.name}</span>
      </div>

      <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary p-10 shadow-sm ring-1 ring-border/40">
          <Image
            src={productData.image_url ?? "/placeholder.svg"}
            alt={productData.name}
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="flex flex-col justify-center space-y-7">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              {subcategory.replace(/-/g, " ")}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {productData.name}
            </h1>
          </div>

          <div className="text-3xl font-bold text-foreground">
            ${parseFloat(productData.price).toFixed(2)}
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">
            {productData.description}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-muted-foreground">
              In stock, ready to ship
            </span>
          </div>

          <div className="pt-2">
            <AddToCartForm productSlug={productData.slug} />
          </div>

          <div className="border-t border-border pt-6">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                ✦ Handcrafted with care
              </li>
              <li className="flex items-center gap-2">
                ✦ Ethically sourced materials
              </li>
              <li className="flex items-center gap-2">
                ✦ Free returns within 30 days
              </li>
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="space-y-10 border-t border-border pt-20">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                More like this
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                You May Also Like
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.slice(0, 4).map((product) => (
              <ProductLink
                key={product.name}
                loading="lazy"
                category_slug={category}
                subcategory_slug={subcategory}
                product={product}
                imageUrl={product.image_url}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}