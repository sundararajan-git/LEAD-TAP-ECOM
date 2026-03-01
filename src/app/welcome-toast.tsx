
"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export function WelcomeToast() {
  useEffect(() => {
    if (window.innerHeight < 850) return;

    const hasSeen = document.cookie.includes("crookeries-welcome=1");
    if (hasSeen) return;

    const id = "crookeries-welcome";

    toast("Welcome to Crookeries", {
      id,
      duration: 8000,
      description: (
        <div className="text-sm leading-relaxed text-muted-foreground">
          <p>
            Thoughtfully crafted ceramic pieces designed to bring warmth,
            simplicity, and sustainability into everyday living.
          </p>

          <div className="mt-3 text-xs text-muted-foreground/80">
            Built with modern Next.js performance architecture.
          </div>
        </div>
      ),
      onDismiss: () => {
        document.cookie = `${id}=1; path=/; max-age=31536000`;
      },
    });
  }, []);

  return null;
}