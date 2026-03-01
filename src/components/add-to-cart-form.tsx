"use client";

import { useActionState } from "react";
import { addToCart } from "@/lib/actions";

export function AddToCartForm({ productSlug }: { productSlug: string }) {
  const [message, formAction, isPending] = useActionState(addToCart, null);

  return (
    <form className="space-y-4" action={formAction}>
      <input type="hidden" name="productSlug" value={productSlug} />

      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-muted-foreground">
          Quantity
        </label>
        <input
          type="number"
          name="quantity"
          min="1"
          defaultValue="1"
          className="w-20 rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-semibold text-background transition-all duration-300 hover:bg-accent disabled:opacity-60"
      >
        {isPending ? "Adding..." : "Add to Cart →"}
      </button>

      {!isPending && message && (
        <div className="rounded-md bg-secondary px-4 py-2 text-sm text-foreground">
          {message}
        </div>
      )}
    </form>
  );
}