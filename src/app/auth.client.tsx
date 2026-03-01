"use client";

import { Package, LogOut, User, Mail, ChevronRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ActionState } from "@/lib/middleware";
import { signIn, signUp, signOut } from "./(login)/actions";
import { placeOrder } from "@/lib/actions";
import { useActionState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function CheckoutButton() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleCheckout = () => {
    startTransition(async () => {
      await placeOrder();
      toast.success("Order placed successfully!");
      router.push("/order-history");
    });
  };

  return (
    <Button
      onClick={handleCheckout}
      disabled={isPending}
      className="w-full rounded-full bg-primary py-6 text-sm font-bold text-primary-foreground transition hover:opacity-90"
    >
      {isPending ? "Processing..." : "Complete Purchase"}
    </Button>
  );
}

export function LoginForm() {
  const [signInState, signInFormAction, signInPending] = useActionState<
    ActionState,
    FormData
  >(signIn, { error: "" });

  const [signUpState, signUpFormAction, signUpPending] = useActionState<
    ActionState,
    FormData
  >(signUp, { error: "" });

  const pending = signInPending || signUpPending;
  const state = signInState.error ? signInState : signUpState;

  return (
    <form className="mt-6 flex flex-col gap-4">
      <Input
        id="username"
        name="username"
        type="text"
        required
        maxLength={50}
        placeholder="Username"
        autoComplete="username"
        className="h-11 rounded-lg border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-ring"
      />

      <Input
        id="password"
        name="password"
        type="password"
        required
        maxLength={100}
        placeholder="Password"
        autoComplete="current-password"
        className="h-11 rounded-lg border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-ring"
      />

      <Button
        type="submit"
        formAction={signInFormAction}
        disabled={pending}
        className="h-11 rounded-full bg-primary text-primary-foreground transition hover:opacity-90"
      >
        {pending ? "Processing..." : "Log In"}
      </Button>

      <Button
        type="submit"
        variant="outline"
        formAction={signUpFormAction}
        disabled={pending}
        className="h-11 rounded-full border-border"
      >
        Create Account
      </Button>

      {state?.error && (
        <div className="mt-1 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </div>
      )}
    </form>
  );
}

export function SignInSignUp() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground outline-none ring-offset-background transition-all hover:scale-105 hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring">
          <User className="h-5 w-5" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        className="w-80 rounded-2xl border border-border bg-card p-6 shadow-2xl"
        align="end"
      >
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-foreground">
            Welcome Back
          </h3>
          <p className="text-sm text-muted-foreground">
            Sign in to manage your orders and preferences.
          </p>
        </div>

        <LoginForm />
      </PopoverContent>
    </Popover>
  );
}

export function SignOut({ username }: { username: string }) {
  const initials = username.charAt(0).toUpperCase();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[13px] font-bold text-accent-foreground outline-none ring-offset-background transition-all hover:scale-105 hover:ring-2 hover:ring-accent/50 focus-visible:ring-2 focus-visible:ring-ring">
          {initials}
          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-primary bg-emerald-500" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        className="w-72 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-2xl"
        align="end"
      >
        <div className="bg-muted/30 p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-foreground shadow-sm">
              {initials}
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold text-foreground">
                {username}
              </span>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Mail className="h-3 w-3" />
                <span className="truncate">
                  {username.includes("@")
                    ? username
                    : `${username}@example.com`}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-2">
          <div className="space-y-1">
            <Link
              href="/order-history"
              className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Package className="h-4 w-4" />
                </div>
                Order History
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-2 border-t border-border pt-2">
            <form>
              <Button
                formAction={signOut}
                variant="ghost"
                className="w-full justify-start gap-3 rounded-xl px-3 py-6 text-sm font-medium text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <LogOut className="h-4 w-4" />
                </div>
                Sign Out
              </Button>
            </form>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
