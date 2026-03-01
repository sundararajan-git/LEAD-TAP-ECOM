import type { Metadata } from "next";
import "./globals.css";
import { SearchDropdownComponent } from "@/components/search-dropdown";
import { Suspense } from "react";
import { AuthServer } from "./auth.server";
import { Link } from "@/components/ui/link";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import { ShoppingBag } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, DM_Serif_Display } from "next/font/google";
import { Cart } from "@/components/cart";
import { WelcomeToast } from "./welcome-toast";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Crookeries",
    default: "Crookeries",
  },
  description: "Premium handmade ceramic store built with Next.js",
};

export const revalidate = 86400;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dmSerifDisplay.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
            <nav className="hidden items-center gap-7 text-[13px] font-medium text-primary-foreground/70 md:flex">
              <Link
                href="/"
                className="transition-colors hover:text-primary-foreground"
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="transition-colors hover:text-primary-foreground"
              >
                Shop
              </Link>
            </nav>

            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 font-display text-2xl italic tracking-wide text-primary-foreground sm:text-3xl"
            >
              Homedine
            </Link>

            <div className="ml-auto flex items-center gap-4">
              <div className="hidden w-52 md:block lg:w-64">
                <SearchDropdownComponent />
              </div>
              <Suspense fallback={null}>
                <AuthServer />
              </Suspense>
              <Link
                href="/order"
                className="group relative transition-all hover:scale-110"
              >
                <ShoppingBag className="h-6 w-6" />
                <Suspense fallback={null}>
                  <div className="absolute -right-2 -top-2">
                    <Cart />
                  </div>
                </Suspense>
              </Link>
            </div>
          </div>

          <div className="border-t border-white/10 px-4 pb-3 pt-2 md:hidden">
            <SearchDropdownComponent />
          </div>
        </header>

        <main>{children}</main>

        <footer className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <div className="space-y-3">
                <span className="font-display text-2xl italic text-primary-foreground">
                  Homedine
                </span>
                <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/60">
                  Eco-friendly kitchenware for a sustainable home. Natural.
                  Sustainable. Eco-conscious.
                </p>
              </div>

              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/50">
                  Explore
                </span>
                <ul className="space-y-2 text-sm">
                  {["Shop", "Bestsellers", "Gallery", "About"].map((l) => (
                    <li key={l}>
                      <Link
                        href="/"
                        className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/50">
                  Support
                </span>
                <ul className="space-y-2 text-sm">
                  {["FAQ", "Shipping", "Returns", "Contact"].map((l) => (
                    <li key={l}>
                      <span className="cursor-pointer text-primary-foreground/70 transition-colors hover:text-primary-foreground">
                        {l}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-primary-foreground/40 sm:flex-row">
              <span>
                &copy; {new Date().getFullYear()} Homedine. All rights reserved.
              </span>
              <Link
                href="https://github.com/ethanniser/NextFaster"
                target="_blank"
                className="transition-colors hover:text-primary-foreground/70"
              >
                Built with Next.js &rarr;
              </Link>
            </div>
          </div>
        </footer>

        <Suspense fallback={null}>
          <Toaster closeButton />
          <WelcomeToast />
        </Suspense>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}