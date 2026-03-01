import { cache } from "react";
import { detailedCart } from "@/lib/cart";
import { Link } from "@/components/ui/link";
import Image from "next/image";
import { removeFromCart } from "@/lib/actions";
import { ShoppingBag, X, Package } from "lucide-react";

const getCartItems = cache(() => detailedCart());
type CartItem = Awaited<ReturnType<typeof getCartItems>>[number];

export async function CartItems() {
  const cart = await getCartItems();
  return (
    <div className="flex flex-col">
      {cart.length > 0 ? (
        <div className="divide-y divide-border/60">
          {cart.map((item) => (
            <CartItem key={item.slug} product={item} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted/30">
            <ShoppingBag className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            Your cart is empty
          </p>
          <Link
            href="/shop"
            className="mt-4 text-xs font-bold uppercase tracking-widest text-accent hover:underline"
          >
            Go Shopping
          </Link>
        </div>
      )}
    </div>
  );
}

function CartItem({ product }: { product: CartItem }) {
  if (!product) return null;
  const cost = (Number(product.price) * product.quantity).toFixed(2);

  return (
    <div className="group flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center">
      <Link
        prefetch={true}
        href={`/products/${product.subcategory.subcollection.category_slug}/${product.subcategory.slug}/${product.slug}`}
        className="relative aspect-square h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-muted/30 ring-1 ring-border/40 transition-shadow hover:shadow-md"
      >
        <Image
          loading="eager"
          decoding="sync"
          src={product.image_url ?? "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between self-stretch">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-4">
            <Link
              href={`/products/${product.subcategory.subcollection.category_slug}/${product.subcategory.slug}/${product.slug}`}
              className="font-display text-lg font-medium text-foreground transition-colors hover:text-accent"
            >
              {product.name}
            </Link>
            <p className="font-semibold text-foreground">${cost}</p>
          </div>
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-border/60 bg-background/50 px-3 py-1 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Qty
              </span>
              <span className="text-sm font-bold text-foreground">
                {product.quantity}
              </span>
            </div>
            <p className="text-[11px] font-medium text-muted-foreground">
              ${Number(product.price).toFixed(2)} each
            </p>
          </div>

          <form action={removeFromCart}>
            <input type="hidden" name="productSlug" value={product.slug} />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground/60 transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export async function TotalCost() {
  const cart = await getCartItems();

  const totalCost = cart.reduce(
    (acc, item) => acc + item.quantity * Number(item.price),
    0,
  );

  return <span> ${totalCost.toFixed(2)}</span>;
}
