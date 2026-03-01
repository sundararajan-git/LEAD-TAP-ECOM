import { getUser } from "@/lib/queries";
import {
  LoginForm,
  SignInSignUp,
  SignOut,
  CheckoutButton,
} from "./auth.client";

export async function AuthServer() {
  const user = await getUser();
  if (!user) {
    return <SignInSignUp />;
  }
  return <SignOut username={user.username} />;
}

export async function PlaceOrderAuth() {
  const user = await getUser();
  if (user) {
    return <CheckoutButton />;
  }
  return (
    <>
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-accent">
        Log in to place an order
      </p>
      <LoginForm />
    </>
  );
}
