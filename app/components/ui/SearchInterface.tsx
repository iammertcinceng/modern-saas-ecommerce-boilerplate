"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sphere3D } from "./Sphere3D";
import { Input } from "./input";
import { Button } from "./button";

interface SearchInterfaceProps {
  isVisible: boolean;
  onClose?: () => void;
}

export function SearchInterface({ isVisible, onClose }: SearchInterfaceProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!isVisible) setSearchQuery("");
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose?.();
      };
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", handleEsc);
        document.body.style.overflow = "";
      };
    }
  }, [isVisible, onClose]);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      try {
        window.dispatchEvent(
          new CustomEvent("search_submit", {
            detail: { query: searchQuery.trim(), source: "hero" },
          })
        );
      } catch {}
      router.push(`/products?q=${encodeURIComponent(searchQuery)}`);
      onClose?.();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Search Box */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative w-full max-w-3xl px-4"
          >
            <form onSubmit={handleSearch}>
              <div className="mx-auto flex items-center gap-3 rounded-full bg-background/90 backdrop-blur-xl border border-border shadow-xl px-4 py-3">
                {/* Mic Button */}
                <Button type="button" variant="ghost" size="icon" className="rounded-full" aria-label="Mikrofon">
                  <Mic className="w-4 h-4" />
                </Button>

                {/* Input */}
                <Input
                  placeholder="Aradığınız ürünü yazın…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) handleSearch();
                  }}
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-lg text-foreground placeholder:text-muted-foreground"
                  autoFocus
                />

                {/* Submit Button */}
                <Button
                  className="rounded-full"
                  onClick={(e) => {
                    e.preventDefault();
                    if (searchQuery.trim()) handleSearch();
                  }}
                  disabled={!searchQuery.trim()}
                >
                  Ara
                </Button>
              </div>

              {/* Chips */}
              <div className="mt-3 flex flex-wrap gap-2 justify-center">
                {[
                  "Telefon Kılıfı",
                  "Sneaker",
                  "Parfüm",
                  "Kablo",
                  "Kadın Giyim",
                  "Kampanyalar",
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      try {
                        window.dispatchEvent(
                          new CustomEvent("search_submit", {
                            detail: { query: chip, source: "hero_chip" },
                          })
                        );
                      } catch {}
                      router.push(`/products?q=${encodeURIComponent(chip)}`);
                      onClose?.();
                    }}
                    className="px-3 py-1.5 rounded-full border border-border bg-card text-foreground text-sm hover:bg-muted transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
