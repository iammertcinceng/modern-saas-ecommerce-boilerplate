"use client";

import { useEffect, useState } from "react";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { DataTable, Column } from "@/app/components/admin/DataTable";
import { toast } from "sonner";

type Category = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/categories");
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      toast.error("Kategoriler yüklenemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      toast.error("Kategori adı gerekli");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCategoryName }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Kategori eklenemedi");
        return;
      }

      toast.success("Kategori eklendi");
      setNewCategoryName("");
      setCategories((prev) => [data, ...prev]);
    } catch (error) {
      toast.error("Bir hata oluştu");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = async (category: Category) => {
    if (!confirm(`${category.name} kategorisini silmek istediğinize emin misiniz?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/categories/${category.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        toast.error(data.error || "Kategori silinemedi");
        return;
      }

      toast.success("Kategori silindi");
      setCategories((prev) => prev.filter((item) => item.id !== category.id));
    } catch (error) {
      toast.error("Bir hata oluştu");
    }
  };

  const columns: Column<Category>[] = [
    {
      key: "name",
      label: "Kategori Adı",
      className: "font-medium",
    },
    {
      key: "slug",
      label: "Slug",
      className: "text-gray-600",
    },
    {
      key: "createdAt",
      label: "Oluşturulma Tarihi",
      render: (category) => (
        <span className="text-sm text-gray-500">
          {new Date(category.createdAt).toLocaleDateString("tr-TR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Kategori Yönetimi</h1>
          <p className="text-gray-600">Kategorileri listeleyin, ekleyin ve yönetin</p>
        </div>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-amber-600" />
            Yeni Kategori Ekle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Kategori adı"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="flex-1"
            />
            <Button
              type="submit"
              className="bg-amber-600 hover:bg-amber-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Ekleniyor...
                </>
              ) : (
                "Kategori Ekle"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
        </div>
      ) : (
        <DataTable
          data={categories}
          columns={columns}
          onDelete={handleDeleteCategory}
          emptyMessage="Henüz kategori bulunmuyor. Yeni kategori ekleyerek başlayın."
        />
      )}
    </div>
  );
}
