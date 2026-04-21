import { Trash2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { ImageWithFallback } from "@/app/components/errors/ImageWithFallback";

type Product = {
  id: string;
  name: string;
  imageUrl: string | null;
  price: number;
  stock: number;
};

interface CartItemProps {
  productId: string;
  productName: string;
  productImage: string | null;
  price: number;
  quantity: number;
  isRemoving: boolean;
  onRemove: () => void;
  onQtyChange?: (nextQty: number) => void;
  onFavoriteToggle?: () => void;
  shippingBadge?: string; // e.g., "Bugün Kargo" / "Ücretsiz Kargo"
  etaText?: string; // e.g., "Tahmini teslim: Yarın"
}

export function CartItem({
  productId,
  productName,
  productImage,
  price,
  quantity,
  isRemoving,
  onRemove,
  onQtyChange,
  onFavoriteToggle,
  shippingBadge,
  etaText,
}: CartItemProps) {
  return (
    <Card className="bg-card backdrop-blur-sm border-border">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <ImageWithFallback
            src={productImage || "/placeholder.png"}
            alt={productName}
            width={100}
            height={100}
            className="rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-2">{productName}</h3>
            {shippingBadge && (
              <span className="inline-block mr-2 mb-2 px-2 py-0.5 rounded-full text-xs border border-orange-500/30 bg-orange-500/10 text-orange-400">
                {shippingBadge}
              </span>
            )}
            {etaText && (
              <span className="inline-block mb-2 px-2 py-0.5 rounded-full text-xs border border-border text-muted-foreground">
                {etaText}
              </span>
            )}
            <div className="flex items-center gap-3 mb-2">
              <div className="inline-flex items-center border border-border rounded-full overflow-hidden">
                <button
                  className="px-2 py-1 text-foreground hover:bg-muted"
                  aria-label="Azalt"
                  onClick={() => onQtyChange?.(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span className="px-3 py-1 text-foreground text-sm">{quantity}</span>
                <button
                  className="px-2 py-1 text-foreground hover:bg-muted"
                  aria-label="Arttır"
                  onClick={() => onQtyChange?.(quantity + 1)}
                >
                  +
                </button>
              </div>
              <span className="text-sm text-muted-foreground">Birim: {price.toLocaleString("tr-TR")} ₺</span>
              <span className="text-[11px] text-muted-foreground border border-border rounded-full px-2 py-0.5" title="Fiyat geçmişi">
                %
              </span>
            </div>
          </div>
          <div className="text-right flex flex-col justify-between">
            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={onFavoriteToggle}
                className="text-primary hover:bg-muted"
                aria-label="Favori"
              >
                ♥
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onRemove}
                disabled={isRemoving}
                className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                aria-label="Kaldır"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <p className="font-semibold text-foreground">{(price * quantity).toLocaleString("tr-TR")} ₺</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
