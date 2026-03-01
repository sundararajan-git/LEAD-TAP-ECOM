"use server";

import { revalidatePath } from "next/cache";
import { getCart, updateCart, detailedCart } from "./cart";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { getUser } from "./queries";

export async function addToCart(prevState: unknown, formData: FormData) {
  const prevCart = await getCart();
  const productSlug = formData.get("productSlug");
  if (typeof productSlug !== "string") {
    return;
  }
  const itemAlreadyExists = prevCart.find(
    (item) => item.productSlug === productSlug,
  );
  if (itemAlreadyExists) {
    const newQuantity = itemAlreadyExists.quantity + 1;
    const newCart = prevCart.map((item) => {
      if (item.productSlug === productSlug) {
        return {
          ...item,
          quantity: newQuantity,
        };
      }
      return item;
    });
    await updateCart(newCart);
  } else {
    const newCart = [
      ...prevCart,
      {
        productSlug,
        quantity: 1,
      },
    ];
    await updateCart(newCart);
  }

  revalidatePath("/order");
  return "Item added to cart";
}

export async function removeFromCart(formData: FormData) {
  const prevCart = await getCart();
  const productSlug = formData.get("productSlug");
  if (typeof productSlug !== "string") {
    return;
  }
  const itemAlreadyExists = prevCart.find(
    (item) => item.productSlug === productSlug,
  );
  if (!itemAlreadyExists) {
    return;
  }
  const newCart = prevCart.filter((item) => item.productSlug !== productSlug);
  await updateCart(newCart);
  revalidatePath("/order");
}

export async function placeOrder() {
  const user = await getUser();
  if (!user) {
    throw new Error("Must be logged in to place an order");
  }

  const items = await detailedCart();
  if (items.length === 0) {
    return;
  }

  const totalCost = items
    .reduce((acc, item) => acc + item.quantity * Number(item.price), 0)
    .toString();

  const [newOrder] = await db
    .insert(orders)
    .values({
      userId: user.id,
      totalCost,
    })
    .returning();

  if (!newOrder) {
    throw new Error("Failed to create order");
  }

  const orderItemsData = items.map((item) => ({
    orderId: newOrder.id,
    productSlug: item.slug,
    quantity: item.quantity,
    priceAtTime: item.price.toString(),
  }));

  await db.insert(orderItems).values(orderItemsData);

  await updateCart([]);
  revalidatePath("/order");
  revalidatePath("/order-history");
}
