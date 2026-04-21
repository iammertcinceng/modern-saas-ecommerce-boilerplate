"use client";

import { useRouter, usePathname } from "next/navigation";
import { Home, BarChart3, LayoutGrid, CreditCard, User } from "lucide-react";

export function MobileNav() {
  const router = useRouter();
  const pathname = usePathname();

  const Item = ({ icon: Icon, label, href, onClick }: { icon: any; label: string; href?: string; onClick?: () => void }) => {
    const active = href ? (href === "/" ? pathname === "/" : pathname?.startsWith(href)) : false;
    return (
      <button
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${active ? "text-primary scale-110 font-bold" : "text-muted-foreground opacity-70"}`}
        aria-label={label}
        onClick={() => {
          if (onClick) return onClick();
          if (href) router.push(href);
        }}
      >
        <Icon className="w-5 h-5 mb-1" />
        <span className="text-[10px] uppercase tracking-wider">{label}</span>
      </button>
    );
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-around h-16">
        <Item icon={Home} label="Panel" href="/" />
        <Item icon={BarChart3} label="Analiz" href="/analytics" />
        <Item icon={LayoutGrid} label="Panel" href="/dashboard" />
        <Item icon={CreditCard} label="Faturalar" href="/billing" />
        <Item icon={User} label="Hesabım" href="/profile" />
      </div>
    </nav>
  );
}
