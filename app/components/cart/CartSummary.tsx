import { Loader2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  total: number;
  isCheckingOut: boolean;
  isGuest?: boolean;
  onCheckout: () => void;
  onApplyCoupon?: (code: string) => void;
}

export function CartSummary({
  subtotal,
  shipping,
  total,
  isCheckingOut,
  isGuest = false,
  onCheckout,
  onApplyCoupon,
}: CartSummaryProps) {
  let couponCode = "";
  return (
    <Card className="sticky top-24 bg-card backdrop-blur-sm border-border">
      <CardContent className="p-6 space-y-3">
        <h2 className="text-foreground mb-4">Sipariş Özeti</h2>

        <div className="flex justify-between text-muted-foreground">
          <span>Ara Toplam</span>
          <span>{subtotal.toLocaleString("tr-TR")} ₺</span>
        </div>

        <div className="flex justify-between text-muted-foreground">
          <span>Kargo</span>
          <span>{shipping ? `${shipping} ₺` : "Ücretsiz"}</span>
        </div>

        <div className="border-t border-border pt-4 flex justify-between text-foreground font-semibold">
          <span>Toplam</span>
          <span>{total.toLocaleString("tr-TR")} ₺</span>
        </div>

        {/* Coupon */}
        <div className="mt-4 space-y-2">
          <div className="flex gap-2">
            <Input placeholder="Kupon kodu" onChange={(e) => (couponCode = e.target.value)} aria-label="Kupon kodu" />
            <Button variant="outline" onClick={() => onApplyCoupon?.(couponCode)} aria-label="Kuponu uygula">Uygula</Button>
          </div>
          <div className="text-xs text-muted-foreground">Öneriler: <button className="underline" onClick={() => onApplyCoupon?.("WELCOME10")}>WELCOME10</button> • <button className="underline" onClick={() => onApplyCoupon?.("FREESHIP")}>FREESHIP</button></div>
        </div>

        <Button
          onClick={onCheckout}
          disabled={isCheckingOut}
          className="w-full rounded-full shadow-xl transition-all duration-300 hover:scale-105"
        >
          {isCheckingOut ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              İşleniyor...
            </>
          ) : (
            "Satın Al"
          )}
        </Button>

        {isGuest && (
          <p className="text-sm text-muted-foreground text-center mt-4">
            Ödeme için giriş yapmanız gerekecek
          </p>
        )}
      </CardContent>
    </Card>
  );
}
