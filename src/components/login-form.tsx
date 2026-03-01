"use client";

import { useState } from "react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="flex flex-col gap-6">

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Email
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="w-full rounded-lg border border-border bg-background px-4 py-3 pr-16 text-sm outline-none transition focus:ring-2 focus:ring-ring"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-muted-foreground">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
          />
          Stay logged in
        </label>

        <button
          type="button"
          className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
        >
          Reset Password
        </button>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
      >
        Log In
      </button>

      <button
        type="button"
        className="w-full rounded-full border border-border py-3 text-sm font-medium text-foreground transition hover:bg-secondary"
      >
        Create Account
      </button>
    </form>
  );
}