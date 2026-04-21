"use client";

import { useState, useEffect } from "react";
import { Plus, Loader2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { DataTable, Column } from "@/app/components/admin/DataTable";
import { ImageWithFallback } from "@/app/components/errors/ImageWithFallback";
import { EditProductModal } from "@/app/components/admin/EditProductModal";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  price: number;
  category: { name: string };
  imageUrl: string | null;
  stock: number;
};

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      // Handle new pagination response format
      setProducts(data.products || data);
    } catch (error) {
      toast.error("Ürünler yüklenemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = () => {
    router.push("/admin/add-product");
  };

  const handleEdit = (id: string) => {
    setSelectedProductId(id);
    setIsEditModalOpen(true);
  };

  const handleModalClose = () => {
    setIsEditModalOpen(false);
    setSelectedProductId(null);
  };

  const handleEditSuccess = () => {
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu ürünü silmek istediğinizden emin misiniz?")) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Ürün silindi");
        fetchProducts();
      } else {
        toast.error("Ürün silinemedi");
      }
    } catch (error) {
      toast.error("Bir hata oluştu");
    }
  };

  const columns: Column<Product>[] = [
    {
      key: "image",
      label: "Görsel",
      render: (product) => (
        <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={product.imageUrl || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      ),
    },
    {
      key: "name",
      label: "Ürün Adı",
      className: "font-medium",
    },
    {
      key: "category",
      label: "Kategori",
      render: (product) => product.category.name,
      className: "text-gray-600",
    },
    {
      key: "stock",
      label: "Stok",
      render: (product) => (
        <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
          {product.stock > 0 ? `${product.stock} adet` : "Tükendi"}
        </span>
      ),
    },
    {
      key: "price",
      label: "Fiyat",
      render: (product) => (
        <span className="font-semibold text-amber-600">
          {product.price.toLocaleString("tr-TR")} ₺
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ürün Yönetimi</h1>
          <p className="text-gray-600">Ürünlerinizi yönetin ve düzenleyin</p>
        </div>
        <Button 
          onClick={handleAdd} 
          className="bg-amber-600 hover:bg-amber-700 transition-all hover:shadow-lg"
        >
          <Plus className="w-4 h-4 mr-2" />
          Yeni Ürün Ekle
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
        </div>
      ) : (
        <DataTable
          data={products}
          columns={columns}
          onEdit={(product) => handleEdit(product.id)}
          onDelete={(product) => handleDelete(product.id)}
          emptyMessage="Henüz ürün bulunmuyor. Yeni ürün ekleyerek başlayın."
        />
      )}

      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={handleModalClose}
        productId={selectedProductId}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
}
