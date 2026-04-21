"use client";

import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, Users, Plus, LogOut, Shield } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/components/ui/utils";
import { signOut } from "next-auth/react";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Ürünler", href: "/admin/products", icon: Package },
  { title: "Kategoriler", href: "/admin/categories", icon: Package },
  { title: "Kullanıcılar", href: "/admin/users", icon: Users },
  // { title: "Ürün Ekle", href: "/admin/add-product", icon: Plus },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <aside className="w-64 bg-background border-r border-border min-h-screen flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-foreground tracking-tight">SaaS OWNER</h2>
            <p className="text-[10px] uppercase font-black text-primary/60 tracking-widest leading-none">Admin Control</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.title}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start hover:text-error hover:bg-error/10"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Çıkış Yap
        </Button>
      </div>
    </aside>
  );
}
