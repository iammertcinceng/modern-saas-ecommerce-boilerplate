"use client";

import { motion } from "framer-motion";
import { Badge } from "lucide-react";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: any;
}

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}

const categoryIcons: Record<string, any> = {
  default: Badge,
};

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="relative">
      {/* Scrollable Container */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 pb-2 min-w-max px-4">
          {categories.map((category) => {
            const isActive = activeCategory === category.slug;
            const Icon = categoryIcons[category.slug] || categoryIcons.default;

            return (
              <motion.button
                key={category.id}
                onClick={() => onCategoryChange(category.slug)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative flex items-center gap-3 px-6 py-3 rounded-2xl transition-all duration-300",
                  "border backdrop-blur-sm whitespace-nowrap shadow",
                  isActive
                    ? "bg-white text-blue-600 border-white/60"
                    : "bg-white/70 border-white/50 text-neutral-700 hover:bg-white"
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-3">
                  <div
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      isActive ? "bg-purple-500/30" : "bg-slate-700/50"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm">{category.name}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Gradient Fade Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-900 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-900 to-transparent pointer-events-none" />
    </div>
  );
}
