import { db } from "@/db";
import { cookies } from "next/headers";
import { z } from "zod";

const cartSchema = z.array(
  z.object({
    productSlug: z.string(),
    quantity: z.number(),
  }),
);

export type CartItem = z.infer<typeof cartSchema>[number];

export async function updateCart(newItems: CartItem[]) {
  (await cookies()).set("cart", JSON.stringify(newItems), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getCart() {
  const cart = (await cookies()).get("cart");
  if (!cart) {
    return [];
  }
  try {
    return cartSchema.parse(JSON.parse(cart.value));
  } catch {
    console.error("Failed to parse cart cookie");
    return [];
  }
}

export async function detailedCart() {
  const cart = await getCart();
  if (cart.length === 0) {
    return [];
  }

  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const slugs = cart.map((item) => item.productSlug);
      console.log(`Cart Query Attempt ${attempts + 1}: Querying slugs:`, slugs);

      const products = await db.query.products.findMany({
        where: (products, { inArray }) =>
          inArray(
            products.slug,
            cart.map((item) => item.productSlug),
          ),
        with: {
          subcategory: {
            with: {
              subcollection: true,
            },
          },
        },
      });

      const withQuantity = products.map((product) => ({
        ...product,
        quantity:
          cart.find((item) => item.productSlug === product.slug)?.quantity ?? 0,
      }));
      return withQuantity;
    } catch (error: any) {
      attempts++;
      console.error(`Database attempt ${attempts} failed:`, error.message);

      if (attempts >= maxAttempts) {
        throw error;
      }

      // Delay before retrying (exponential backoff)
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempts));
    }
  }

  return [];
}
