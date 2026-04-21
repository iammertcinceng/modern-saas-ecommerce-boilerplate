"use client";

import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { LoadingSpinner } from "@/app/components/common/LoadingSpinner";
import { CartItem } from "@/app/components/cart/CartItem";
import { CartSummary } from "@/app/components/cart/CartSummary";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  imageUrl: string | null;
  price: number;
  stock: number;
};

type GuestCartItem = {
  productId: string;
  quantity: number;
  product?: Product;
};

type CartItem = {
  id: string;
  quantity: number;
  unitPrice: number;
  product: Product;
};

type Cart = {
  id: string;
  items: CartItem[];
  totalPrice: number;
};

export default function Page() {
  const router = useRouter();
  const { data: session } = useSession();
  const [cart, setCart] = useState<Cart | null>(null);
  const [guestCart, setGuestCart] = useState<GuestCartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);

  useEffect(() => {
    if (session) {
      fetchCart();
    } else {
      loadGuestCart();
    }
    try { window.dispatchEvent(new CustomEvent("cart_view")); } catch {}

    // Listen for cart updates (e.g., after login merge)
    const handleCartUpdate = () => {
      if (session) {
        fetchCart();
      } else {
        loadGuestCart();
      }
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, [session]);

  const loadGuestCart = async () => {
    try {
      const localCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      
      if (localCart.length === 0) {
        setGuestCart([]);
        setIsLoading(false);
        return;
      }

      // Fetch product details for each item
      const cartWithProducts = await Promise.all(
        localCart.map(async (item: GuestCartItem) => {
          try {
            const response = await fetch(`/api/products/${item.productId}`);
            const product = await response.json();
            return { ...item, product };
          } catch {
            return item;
          }
        })
      );

      setGuestCart(cartWithProducts);
    } catch (error) {
      console.error("Failed to load guest cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await fetch("/api/cart");
      const data = await response.json();
      setCart(data);
    } catch (error) {
      toast.error("Sepet yüklenemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveGuestItem = (productId: string) => {
    const updatedCart = guestCart.filter(item => item.productId !== productId);
    setGuestCart(updatedCart);
    localStorage.setItem('guestCart', JSON.stringify(updatedCart.map(item => ({ productId: item.productId, quantity: item.quantity }))));
    toast.success("Ürün sepetten kaldırıldı");
    window.dispatchEvent(new Event('cartUpdated'));
    try { window.dispatchEvent(new CustomEvent("cart_item_remove", { detail: { productId } })); } catch {}
  };

  const handleRemoveItem = async (itemId: string) => {
    if (!session) {
      handleRemoveGuestItem(itemId);
      return;
    }

    setRemovingItemId(itemId);
    try {
      const response = await fetch(`/api/cart/remove?itemId=${itemId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Ürün kaldırılamadı");
        return;
      }

      toast.success("Ürün sepetten kaldırıldı");
      fetchCart();
      window.dispatchEvent(new Event('cartUpdated'));
      try { window.dispatchEvent(new CustomEvent("cart_item_remove", { detail: { itemId } })); } catch {}
    } catch (error) {
      toast.error("Bir hata oluştu");
    } finally {
      setRemovingItemId(null);
    }
  };

  const handleCheckout = async () => {
    if (!session) {
      toast.info("Ödeme için giriş yapmanız gerekiyor");
      router.push("/login?from=cart");
      return;
    }
    try { window.dispatchEvent(new CustomEvent("checkout_start")); } catch {}
    router.push("/checkout");
  };

  const handleQtyChangeGuest = (productId: string, nextQty: number) => {
    const updated = guestCart.map(it => it.productId === productId ? { ...it, quantity: nextQty } : it);
    setGuestCart(updated);
    localStorage.setItem('guestCart', JSON.stringify(updated.map(i => ({ productId: i.productId, quantity: i.quantity }))));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleApplyCoupon = (code: string) => {
    if (!code) return;
    toast.success(`Kupon uygulandı: ${code}`);
    try { window.dispatchEvent(new CustomEvent("coupon_applied", { detail: { code } })); } catch {}
  };

  // Calculate totals for both guest and logged users
  const items = session ? (cart?.items || []) : guestCart;
  const subtotal = session 
    ? items.reduce((s: number, i: any) => s + Number(i.unitPrice) * i.quantity, 0)
    : guestCart.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 29.9;
  const total = subtotal + shipping;

  if (isLoading) {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  return (
    <div className="relative min-h-screen">
      <div className="min-h-screen">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Sepetim</h1>

          {items.length === 0 ? (
            <div className="bg-card/70 backdrop-blur-sm border border-border rounded-3xl p-12 text-center">
              <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-foreground mb-2">Sepetiniz Boş</h2>
              <p className="text-muted-foreground mb-6">Alışverişe başlamak için ürünlere göz atın</p>
              <Button onClick={() => router.push("/products")} className="bg-blue-600 hover:bg-blue-700 rounded-full">
                Ürünleri Gör
              </Button>
            </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Ürünler */}
            <div className="lg:col-span-2 space-y-4">
              {session ? (
                // Logged user cart
                cart?.items.map((item) => (
                  <CartItem
                    key={item.id}
                    productId={item.product.id}
                    productName={item.product.name}
                    productImage={item.product.imageUrl}
                    price={Number(item.unitPrice)}
                    quantity={item.quantity}
                    isRemoving={removingItemId === item.id}
                    onRemove={() => handleRemoveItem(item.id)}
                    onQtyChange={(next) => {/* optimistic UI only */}}
                    shippingBadge={shipping === 0 ? "Ücretsiz Kargo" : undefined}
                    etaText={"Tahmini teslim: 2-3 gün"}
                  />
                ))
              ) : (
                // Guest cart
                guestCart.map((item) => item.product && (
                  <CartItem
                    key={item.productId}
                    productId={item.productId}
                    productName={item.product.name}
                    productImage={item.product.imageUrl}
                    price={item.product.price}
                    quantity={item.quantity}
                    isRemoving={removingItemId === item.productId}
                    onRemove={() => handleRemoveItem(item.productId)}
                    onQtyChange={(next) => handleQtyChangeGuest(item.productId, next)}
                    shippingBadge={shipping === 0 ? "Ücretsiz Kargo" : undefined}
                    etaText={"Tahmini teslim: 2-3 gün"}
                  />
                ))
              )}
            </div>

            {/* Özet */}
            <CartSummary
              subtotal={subtotal}
              shipping={shipping}
              total={total}
              isCheckingOut={isCheckingOut}
              isGuest={!session}
              onCheckout={handleCheckout}
              onApplyCoupon={handleApplyCoupon}
            />
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
