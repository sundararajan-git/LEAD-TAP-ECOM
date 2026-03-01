"use client";
import { Link } from "@/components/ui/link";
import NextImage from "next/image";
import { getImageProps } from "next/image";
import { Product } from "@/db/schema";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";

export function getProductLinkImageProps(
  imageUrl: string,
  productName: string,
) {
  return getImageProps({
    width: 300,
    height: 300,
    quality: 80,
    src: imageUrl,
    alt: `A picture of ${productName}`,
  });
}

export function ProductLink(props: {
  imageUrl?: string | null;
  category_slug: string;
  subcategory_slug: string;
  loading: "eager" | "lazy";
  product: Product;
}) {
  const { category_slug, subcategory_slug, product, imageUrl } = props;

  const prefetchProps = getImageProps({
    height: 400,
    quality: 80,
    width: 400,
    src: imageUrl ?? "/placeholder.svg?height=400&width=400",
    alt: `A picture of ${product.name}`,
  });

  useEffect(() => {
    try {
      const iprops = prefetchProps.props;
      const img = new Image();
      img.fetchPriority = "low";
      img.decoding = "async";
      if (iprops.sizes) img.sizes = iprops.sizes;
      if (iprops.srcSet) img.srcset = iprops.srcSet;
      if (iprops.src) img.src = iprops.src;
    } catch (e) {
      console.error("failed to preload", prefetchProps.props.src, e);
    }
  }, [prefetchProps]);

  return (
    <Link
      prefetch={true}
      className="group flex flex-col"
      href={`/products/${category_slug}/${subcategory_slug}/${product.slug}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
        <NextImage
          loading={props.loading}
          src={imageUrl ?? "/placeholder.svg?height=300&width=300"}
          alt={`A picture of ${product.name}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          quality={75}
          className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 space-y-1 px-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
            {product.name}
          </p>
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </div>
        <p className="line-clamp-1 text-xs text-muted-foreground">
          {product.description}
        </p>
        {product.price && (
          <p className="text-sm font-bold text-foreground">
            ${parseFloat(product.price).toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}