import { Metadata } from "next";
import { Suspense } from "react";
import { OrderHistoryDynamic } from "./dynamic";

export const metadata: Metadata = {
  title: "Order History",
};

export default async function Page() {
  return (
    <div className="min-h-screen bg-background/50">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="mb-14 space-y-2 border-b border-border/60 pb-10 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-accent">
            Customer Account
          </p>
          <h1 className="text-left text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Purchase{" "}
            <em className="font-display font-normal not-italic text-accent">
              History
            </em>
          </h1>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-border/50 bg-card shadow-sm backdrop-blur-sm">
            <Suspense
              fallback={
                <div className="p-12">
                  <div className="h-64 animate-pulse rounded-2xl bg-muted/30" />
                </div>
              }
            >
              <OrderHistoryDynamic />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
