"use client";

import { useEffect, useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X, Loader2, Search } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Link } from "@/components/ui/link";
import { useRouter } from "next/navigation";
import { ProductSearchResult } from "@/app/api/search/route";

export function SearchDropdownComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<ProductSearchResult>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchTerm) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(() => {
      setIsLoading(true);

      fetch(`/api/search?q=${searchTerm}`)
        .then((res) => res.json())
        .then((json) => {
          setResults(json);
          setIsLoading(false);
        });
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      setHighlightedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    }

    if (e.key === "ArrowUp") {
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    }

    if (e.key === "Enter" && highlightedIndex >= 0) {
      router.push(results[highlightedIndex].href);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full">
      <div className="group relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(e.target.value.length > 0);
            setHighlightedIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          className="w-full rounded-full border-border bg-background pl-10 pr-10 text-[13px] text-foreground shadow-inner transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm("");
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors hover:bg-muted"
          >
            <X className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute mt-3 w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl duration-200 animate-in fade-in slide-in-from-top-2">
          <ScrollArea className="max-h-[350px]">
            {isLoading ? (
              <div className="flex items-center justify-center py-10 text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </div>
            ) : results.length > 0 ? (
              results.map((item, index) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  prefetch
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 transition",
                    index === highlightedIndex && "bg-secondary",
                  )}
                >
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-background">
                    <Image
                      src={item.image_url ?? "/placeholder.svg"}
                      alt={item.name}
                      fill
                      sizes="40px"
                      className="object-contain"
                    />
                  </div>

                  <span className="text-sm font-medium text-foreground">
                    {item.name}
                  </span>
                </Link>
              ))
            ) : (
              <div className="py-10 text-center text-sm text-muted-foreground">
                No products found.
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
