"use client";

import { useState } from "react";
import { Link } from "@/components/ui/link";
import { Menu, X, ChevronRight } from "lucide-react";

type Collection = {
  slug: string;
  name: string;
  categories: { slug: string; name: string; image_url?: string | null }[];
};

export function SidebarClient({
  allCollections,
}: {
  allCollections: Collection[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open collections"
      >
        <Menu className="h-4 w-4" />
        Collections
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform overflow-y-auto bg-card p-6 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Collections
          </span>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1">
          {allCollections.map((collection) => (
            <Link
              key={collection.slug}
              href={`/${collection.slug}`}
              prefetch
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
            >
              {collection.name}
              <ChevronRight className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          ))}
        </nav>
      </aside>

      <aside className="hidden w-52 shrink-0 lg:block">
        <div className="sticky top-24 space-y-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
              Collections
            </p>
            <div className="h-px bg-border" />
          </div>

          <nav className="space-y-0.5">
            {allCollections.map((collection) => (
              <Link
                key={collection.slug}
                href={`/${collection.slug}`}
                prefetch
                className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
              >
                {collection.name}
                <ChevronRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}