import { Metadata } from "next";
import { Suspense } from "react";
import { CartItems, TotalCost } from "./dynamic";
import { PlaceOrderAuth } from "../auth.server";
import { ShoppingBag, Truck, Shield } from "lucide-react";
import { Link } from "@/components/ui/link";

export const metadata: Metadata = {
  title: "Order",
};

export default async function Page() {
  return (
    <div className="min-h-screen bg-background/50">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="mb-14 space-y-2 border-b border-border/60 pb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-accent">
            Checkout Process
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Review{" "}
            <em className="font-display font-normal not-italic text-accent">
              Your Cart
            </em>
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse rounded-3xl bg-muted/40"
                    />
                  ))}
                </div>
              }
            >
              <div className="rounded-3xl border border-border/50 bg-card/40 p-1 shadow-sm backdrop-blur-sm">
                <CartItems />
              </div>
            </Suspense>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-border/50 bg-card shadow-xl ring-1 ring-black/[0.02]">
                <div className="bg-muted/30 px-8 py-6">
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Order Summary
                  </h2>
                </div>

                <div className="px-8 py-6">
                  <div className="space-y-4 border-b border-border/60 pb-6">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-muted-foreground">Subtotal</span>
                      <Suspense
                        fallback={
                          <span className="h-4 w-16 animate-pulse rounded bg-muted" />
                        }
                      >
                        <span className="font-semibold text-foreground">
                          <TotalCost />
                        </span>
                      </Suspense>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                        Free
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-muted-foreground">
                        Estimated Tax
                      </span>
                      <span className="italic text-foreground/40">—</span>
                    </div>
                  </div>

                  <div className="py-6">
                    <Suspense
                      fallback={
                        <div className="h-12 w-full animate-pulse rounded-full bg-muted" />
                      }
                    >
                      <PlaceOrderAuth />
                    </Suspense>
                  </div>

                  <Link
                    href="/shop"
                    className="flex w-full items-center justify-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-border/50 bg-card/60 p-6 shadow-sm backdrop-blur-sm">
                <div className="grid grid-cols-1 gap-5">
                  {[
                    {
                      icon: Truck,
                      label: "Free delivery",
                      sub: "Orders over $75",
                    },
                    {
                      icon: Shield,
                      label: "Secure checkout",
                      sub: "256-bit SSL encrypted",
                    },
                    {
                      icon: ShoppingBag,
                      label: "Easy returns",
                      sub: "30-day guarantee",
                    },
                  ].map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/5 text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-foreground">
                          {label}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
