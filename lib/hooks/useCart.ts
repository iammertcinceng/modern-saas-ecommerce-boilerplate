import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useCart() {
  const router = useRouter();
  const { data: session } = useSession();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    updateCartCount();

    // Listen for cart updates
    const handleCartUpdate = () => updateCartCount();
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, [session]);

  const updateCartCount = () => {
    if (session?.user) {
      fetchCartCount();
    } else {
      getGuestCartCount();
    }
  };

  const fetchCartCount = async () => {
    try {
      const response = await fetch("/api/cart");
      if (response.ok) {
        const data = await response.json();
        const total = data.items?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0;
        setCartCount(total);
      }
    } catch (error) {
      console.error("Failed to fetch cart count:", error);
    }
  };

  const getGuestCartCount = () => {
    const localCart = localStorage.getItem('guestCart');
    if (localCart) {
      const cart = JSON.parse(localCart);
      const total = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(total);
    } else {
      setCartCount(0);
    }
  };

  const addToCart = async (productId: string | number, quantity: number = 1) => {
    try {
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });

      if (response.status === 401) {
        // Guest user - add to localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
        const existingItem = guestCart.find((item: any) => item.productId === productId);
        
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          guestCart.push({ productId, quantity });
        }
        
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        toast.success("Ürün sepete eklendi! Ödeme için giriş yapmanız gerekecek.");
        window.dispatchEvent(new Event('cartUpdated'));
        return true;
      }

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Ürün sepete eklenemedi");
        return false;
      }

      toast.success("Ürün sepete eklendi!");
      window.dispatchEvent(new Event('cartUpdated'));
      return true;
    } catch (error) {
      toast.error("Bir hata oluştu");
      return false;
    }
  };

  return {
    cartCount,
    addToCart,
    updateCartCount,
  };
}
