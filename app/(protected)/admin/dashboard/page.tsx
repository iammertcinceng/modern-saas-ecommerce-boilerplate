"use client";

import { useState, useEffect } from "react";
import { Package, Users, ShoppingCart, TrendingUp } from "lucide-react";
import { LoadingSpinner } from "@/app/components/common/LoadingSpinner";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

type DashboardStats = {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  revenue: number;
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/dashboard");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">İstatistikler yüklenemedi</p>
      </div>
    );
  }

  const cards = [
    { title: "Toplam Ürün", value: stats.totalProducts, icon: Package, color: "text-blue-600", bgColor: "bg-blue-100" },
    { title: "Toplam Kullanıcı", value: stats.totalUsers, icon: Users, color: "text-green-600", bgColor: "bg-green-100" },
    { title: "Toplam Sipariş", value: stats.totalOrders, icon: ShoppingCart, color: "text-amber-600", bgColor: "bg-amber-100" },
    { title: "Toplam Gelir", value: `${stats.revenue.toLocaleString("tr-TR")} ₺`, icon: TrendingUp, color: "text-purple-600", bgColor: "bg-purple-100" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Paneli</h1>
        <p className="text-gray-600">Hoş geldiniz! İşte genel bakış:</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => (
          <Card 
            key={i}
            className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{c.title}</CardTitle>
              <div className={`w-12 h-12 ${c.bgColor} rounded-lg flex items-center justify-center transition-transform hover:scale-110`}>
                <c.icon className={`w-6 h-6 ${c.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{c.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
