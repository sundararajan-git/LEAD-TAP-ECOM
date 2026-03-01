import { getCart } from "@/lib/cart";

export async function Cart() {
  const cart = await getCart();
  const totalQuantity = (cart ?? []).reduce(
    (acc, item) => acc + item.quantity,
    0,
  );

  if (totalQuantity === 0) return null;

  return (
    <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground shadow-sm transition-transform group-hover:scale-110">
      {totalQuantity}
    </span>
  );
}