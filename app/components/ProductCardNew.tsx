"use client";

import { motion } from "framer-motion";
import { Star, Heart, Scale, Share2, BadgeCheck } from "lucide-react";
import { ImageWithFallback } from "./errors/ImageWithFallback";
import Link from "next/link";
import { Button } from "./ui/button";

interface ProductCardNewProps {
  id: string | number;
  name: string;
  price: number;
  image: string;
  category?: string;
  brand?: string;
  rating?: number;
  reviewCount?: number;
  description?: string;
  onAddToCart?: (id: string | number) => void;
  oldPrice?: number;
  isNew?: boolean;
  aiTag?: string; // e.g., "Senin tarzında %92"
  compatibility?: string; // e.g., "iPhone 14 ile uyumlu"
  onCompareAdd?: (id: string | number) => void;
  onFavoriteToggle?: (id: string | number) => void;
  onShare?: (id: string | number) => void;
  image360?: string; // optional alternate view for hover
}

export function ProductCardNew({
  id,
  name,
  price,
  image,
  category,
  brand,
  rating = 4.2,
  reviewCount = 0,
  description,
  onAddToCart,
  oldPrice,
  isNew,
  aiTag,
  compatibility,
  onCompareAdd,
  onFavoriteToggle,
  onShare,
  image360,
}: ProductCardNewProps) {
  const discountPct = oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div className="bg-card backdrop-blur-xl rounded-3xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 shadow-xl">
        {/* Image Section */}
        <Link href={`/products/${id}`}>
          <div className="relative aspect-square overflow-hidden bg-muted">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {image360 ? (
              <ImageWithFallback
                src={image360}
                alt={`${name} 360`}
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            ) : (
              <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[10px] border border-border bg-background/90 backdrop-blur-sm text-muted-foreground">360°</div>
            )}
            {/* Hover Quick Actions (compact, always visible) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button
                aria-label="Karşılaştır"
                onClick={(e) => { e.preventDefault(); onCompareAdd?.(id); try { window.dispatchEvent(new CustomEvent("compare_add", { detail: { id } })); } catch {} }}
                className="pointer-events-auto h-9 w-9 rounded-full border border-border bg-background/95 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center shadow-sm"
              >
                <Scale className="w-4 h-4" />
              </button>
              <button
                aria-label="Favori"
                onClick={(e) => { e.preventDefault(); onFavoriteToggle?.(id); try { window.dispatchEvent(new CustomEvent("favorite_toggle", { detail: { id } })); } catch {} }}
                className="pointer-events-auto h-9 w-9 rounded-full border border-border bg-background/95 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center shadow-sm"
              >
                <Heart className="w-4 h-4" />
              </button>
              <button
                aria-label="Paylaş"
                onClick={(e) => { e.preventDefault(); onShare?.(id); try { window.dispatchEvent(new CustomEvent("share_click", { detail: { id } })); } catch {} }}
                className="pointer-events-auto h-9 w-9 rounded-full border border-border bg-background/95 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center shadow-sm"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            
            {/* Price Badge */}
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/20 text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <div className="text-white font-bold text-sm leading-none">{price.toLocaleString("tr-TR")}₺</div>
                {typeof discountPct !== "undefined" && (
                  <div className="inline-block bg-white/20 text-white border border-white/30 px-1 py-0.5 rounded-full text-[8px] font-medium">
                    %{discountPct}
                  </div>
                )}
              </div>
              {oldPrice && (
                <div className="text-white/70 text-[10px] leading-tight line-through">{oldPrice.toLocaleString("tr-TR")}₺</div>
              )}
            </div>

            {/* Brand/Category Badge */}
            {(brand || category) && (
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/20">
                <span className="text-white text-[10px] font-medium uppercase">
                  {brand || category}
                </span>
              </div>
            )}

            {/* NEW / AI badges */}
            {isNew && (
              <div className="absolute top-14 left-4 bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30 text-xs font-medium animate-[fadeIn_0.6s_ease]">
                Yeni
              </div>
            )}
            {/* {aiTag && (
              <div className="absolute top-4 left-32 bg-primary/15 text-primary px-2 py-0.5 rounded-full border border-primary/30 text-xs font-medium hidden md:block">
                <span className="inline-flex items-center gap-1"><BadgeCheck className="w-3.5 h-3.5" />{aiTag}</span>
              </div>
            )} */}
          </div>
        </Link>

        {/* Content Section */}
        <div className="p-5">
          {/* Title */}
          <Link href={`/products/${id}`}>
            <h3 className="text-foreground font-semibold text-lg mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
              {name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? "fill-warning text-warning"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">{rating.toFixed(1)}</span>
            {reviewCount > 0 && (
              <span className="text-muted-foreground text-xs">({reviewCount})</span>
            )}
          </div>

          {/* Compatibility / AI line */}
          {(compatibility || aiTag) && (
            <div className="text-xs text-muted-foreground mb-3 inline-flex items-center gap-2">
              {compatibility && <span className="px-2 py-1 rounded-full border border-border bg-muted/40 text-foreground/80">{compatibility}</span>}
              {aiTag && <span className="px-2 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary">{aiTag}</span>}
            </div>
          )}

          {/* Description */}
          {description && (
            <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{description}</p>
          )}

          {/* Store Info */}
          <div className="text-xs text-muted-foreground mb-4">
            Mağaza: <span className="text-primary font-medium">Gritty Karşıyaka</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(id);
                try { window.dispatchEvent(new CustomEvent("card_quick_add", { detail: { id } })); } catch {}
              }}
              className="flex-1 rounded-full font-medium transition-all duration-300"
            >
              Sepete ekle
            </Button>
            <Link href={`/products/${id}`} className="flex-1">
              <Button
                variant="outline"
                className="w-full rounded-full transition-all duration-300"
              >
                Detay
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
