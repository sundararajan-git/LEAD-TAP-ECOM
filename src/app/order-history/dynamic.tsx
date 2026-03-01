import { getUser } from "@/lib/queries";
import { db } from "@/db";
import { Package } from "lucide-react";
import { Link } from "@/components/ui/link";
import Image from "next/image";

export async function OrderHistoryDynamic() {
  const user = await getUser();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted/60">
          <Package className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <p className="font-semibold text-foreground">Login required</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Please log in to view your order history.
        </p>
      </div>
    );
  }

  const userOrders = await db.query.orders.findMany({
    where: (orders, { eq }) => eq(orders.userId, user.id),
    orderBy: (orders, { desc }) => desc(orders.createdAt),
    with: {
      items: {
        with: {
          product: {
            with: {
              subcategory: {
                with: {
                  subcollection: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return (
    <div className="min-w-full">
      <table className="w-full text-left">
        <thead className="bg-muted/30">
          <tr className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <th className="px-8 py-5">Product Details</th>
            <th className="px-8 py-5">Last Order Date</th>
            <th className="px-8 py-5">Purchase ID</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {userOrders.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-8 py-24 text-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted/30">
                    <Package className="h-10 w-10 text-muted-foreground/30" />
                  </div>
                  <h3 className="font-display text-lg font-medium italic text-foreground">
                    No orders yet
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Your purchase journey hasn't started yet. Browse our curated
                    collections and find your next favorite piece.
                  </p>
                  <Link
                    href="/shop"
                    className="mt-6 rounded-full bg-primary px-8 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Start Shopping
                  </Link>
                </div>
              </td>
            </tr>
          ) : (
            userOrders.map((order) =>
              order.items.map((item) => {
                const product = item.product;
                const cost = Number(item.priceAtTime).toFixed(2);
                const orderDate = new Date(order.createdAt).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  },
                );
                const productUrl = `/products/${product.subcategory.subcollection.category_slug}/${product.subcategory.slug}/${product.slug}`;

                return (
                  <tr
                    key={`${order.id}-${item.id}`}
                    className="group text-sm transition-colors hover:bg-muted/10"
                  >
                    <td className="px-8 py-6">
                      <Link
                        href={productUrl}
                        className="flex items-center gap-4"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted/30 ring-1 ring-border/40 transition-shadow group-hover:shadow-sm">
                          <Image
                            src={product.image_url ?? "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-2 mix-blend-multiply"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-display font-medium text-foreground transition-colors group-hover:text-accent">
                            {product.name}
                          </span>
                          <span className="text-[11px] font-bold text-muted-foreground">
                            QTY: {item.quantity} × ${cost}
                          </span>
                        </div>
                      </Link>
                    </td>
                    <td className="px-8 py-6 font-medium text-muted-foreground">
                      {orderDate}
                    </td>
                    <td className="px-8 py-6">
                      <div className="inline-flex rounded-md border border-border/50 bg-background/50 px-2.5 py-1 text-[11px] font-bold text-muted-foreground shadow-sm">
                        ORD-{order.id.toString().padStart(6, "0")}
                      </div>
                    </td>
                  </tr>
                );
              }),
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
