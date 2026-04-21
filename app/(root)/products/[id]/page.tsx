"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ShoppingCart, Star, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { ImageWithFallback } from "@/app/components/errors/ImageWithFallback";
import { LoadingSpinner } from "@/app/components/common/LoadingSpinner";
import { toast } from "sonner";
import { useCart } from "@/lib/hooks/useCart";
import { motion } from "framer-motion";

type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  description: string | null;
  category: { name: string; slug: string };
  stock: number;
};

export default function Page() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      if (!response.ok) {
        toast.error("Ürün bulunamadı");
        router.push("/products");
        return;
      }
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      toast.error("Ürün yüklenirken hata oluştu");
      router.push("/products");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product || product.stock === 0) {
      toast.error("Ürün stokta yok");
      return;
    }

    await addToCart(product.id, 1);
  };

  const features = ["Ücretsiz kargo", "Kolay iade", "2 yıl garanti", "Güvenli ödeme"];

  if (isLoading) {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  if (!product) {
    return null;
  }

  return (
    <div className="relative min-h-screen">
      <div className="min-h-screen">
        <div className="container mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              variant="ghost"
              className="mb-6 text-foreground hover:bg-muted"
              onClick={() => router.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Geri Dön
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Görsel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="aspect-square bg-card backdrop-blur-sm border border-border rounded-3xl overflow-hidden"
            >
              <ImageWithFallback 
                src={product.imageUrl || "/placeholder.png"} 
                alt={product.name} 
                className="w-full h-full object-cover" 
              />
            </motion.div>

            {/* Bilgiler */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card backdrop-blur-sm border border-border rounded-3xl p-8"
            >
              <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90">
                {product.category.name}
              </Badge>
              <h1 className="text-4xl font-bold text-foreground mb-6">{product.name}</h1>
              
              <div className="mb-6 text-4xl font-bold text-primary">
                {product.price.toLocaleString("tr-TR")} ₺
              </div>
              
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                {product.description || "Ürün açıklaması bulunmamaktadır."}
              </p>

              <ul className="space-y-3 mb-8">
                {features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <Check className="w-5 h-5 text-primary" /> {f}
                  </li>
                ))}
              </ul>

              <Button 
                size="lg" 
                className="w-full rounded-full text-lg py-6"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {product.stock === 0 ? "Stokta Yok" : "Sepete Ekle"}
              </Button>

              {product.stock > 0 && (
                <p className="text-success mt-4 flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" /> 
                  {product.stock > 10 
                    ? "10'dan fazla stok vardır" 
                    : `${product.stock} adet stok kalmıştır`
                  }
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
