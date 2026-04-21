"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { DataTable, Column } from "@/app/components/admin/DataTable";
import { Badge } from "@/app/components/ui/badge";

interface User {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/admin/users");
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const columns: Column<User>[] = [
    {
      key: "name",
      label: "Ad Soyad",
      className: "font-medium",
    },
    {
      key: "email",
      label: "E-posta",
      className: "text-gray-600",
    },
    {
      key: "role",
      label: "Rol",
      render: (user) => (
        <Badge
          className={
            user.role === "ADMIN"
              ? "bg-purple-100 text-purple-700 hover:bg-purple-100"
              : "bg-blue-100 text-blue-700 hover:bg-blue-100"
          }
        >
          {user.role === "ADMIN" ? "Admin" : "Kullanıcı"}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      label: "Kayıt Tarihi",
      render: (user) => new Date(user.createdAt).toLocaleDateString("tr-TR"),
      className: "text-gray-600",
    },
  ];

  const handleDelete = async (user: User) => {
    if (!confirm(`${user.name} kullanıcısını silmek istediğinizden emin misiniz?`)) {
      return;
    }
    
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "DELETE",
      });
      
      if (response.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== user.id));
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Kullanıcı Yönetimi</h1>
        <p className="text-gray-600">Kayıtlı kullanıcıları görüntüleyin ve yönetin</p>
      </div>

      <DataTable
        data={users}
        columns={columns}
        onDelete={handleDelete}
        emptyMessage="Henüz kullanıcı bulunmuyor."
      />
    </div>
  );
}
