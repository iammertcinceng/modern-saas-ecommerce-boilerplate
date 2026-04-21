"use client";

import { Home, BarChart3, Shield, User, CreditCard, LifeBuoy, ShoppingCart, Sparkles } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "../ui/utils";
import { ThemeToggle } from "./ThemeToggle";

interface SidebarProps {
  isOpen?: boolean;
}

export function Sidebar({ isOpen = true }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const menuItems = [
    { icon: Home, label: "Panel", href: "/" },
    { icon: BarChart3, label: "Analiz", href: "/analytics" },
    { icon: Shield, label: "Güvenlik", href: "/security" },
    {
      icon: User,
      label: session?.user ? "Hesabım" : "Giriş Yap",
      href: session?.user ? "/profile" : "/login",
    },
    { icon: CreditCard, label: "Faturalama", href: "/billing" },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Logo */}
      <div className="w-[190px] rounded-full bg-background/70 backdrop-blur-xl shadow-xl border-2 border-primary/20 p-2 overflow-hidden flex justify-center items-center h-[70px]">
        <button onClick={() => router.push("/")} className="flex items-center gap-2 hover:scale-105 transition-transform" aria-label="Ana Sayfa">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center p-1 border-2 border-white shadow-lg overflow-hidden">
             <img src="/mertcin-anonym-logo.png" alt="Boilerplate" className="w-full h-full object-contain" />
          </div>
          <span className="text-xs font-black text-foreground tracking-tighter uppercase leading-none">SaaS<br/>Panel</span>
        </button>
      </div>
      {/* Menu Area */}
      <div className="w-[190px] rounded-[40px] bg-background/70 backdrop-blur-xl shadow-xl border border-border p-4 flex flex-col gap-2">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href || (item.href === "/profile" && pathname?.startsWith("/profile"));
          const Icon = item.icon;

          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition whitespace-nowrap",
                isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" : "hover:bg-muted text-muted-foreground"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          );
        })}
      </div>
      {/* Mağaza Önizleme */}
      <div className="w-[190px] rounded-[40px] bg-primary shadow-xl p-4 flex flex-col gap-2 group hover:scale-[1.02] transition-transform">
        <p className="text-[10px] font-black text-primary-foreground/60 uppercase tracking-widest px-2">Mağaza Önizleme</p>
        <button
          onClick={() => router.push("/products")}
          className={cn(
            "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition whitespace-nowrap",
            pathname === "/products" ? "bg-white text-primary shadow-lg" : "hover:bg-white/10 text-primary-foreground"
          )}
        >
          <ShoppingCart size={18} className="flex-shrink-0" />
          <span className="flex-1 text-left">Canlı Mağaza</span>
        </button>
        <button
          onClick={() => router.push("/new-releases")}
          className={cn(
            "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition whitespace-nowrap",
            pathname === "/new-releases" ? "bg-white text-primary shadow-lg" : "hover:bg-white/10 text-primary-foreground"
          )}
        >
          <Sparkles size={18} className="flex-shrink-0" />
          <span className="flex-1 text-left">Yeni Çıkanlar</span>
        </button>
      </div>

      {/* Menu / Destek */}
      <div className="w-[190px] rounded-[30px] bg-background/50 backdrop-blur-md border border-border p-3 flex items-center justify-between">
        <ThemeToggle />
        <button
          aria-label="Destek"
          className="inline-flex items-center justify-center rounded-xl h-10 w-10 border border-border bg-background hover:bg-muted transition-colors shadow-sm"
          onClick={() => router.push("/support")}
        >
          <LifeBuoy className="w-4 h-4 text-foreground" />
        </button>
      </div>
    </div>
  );
}
