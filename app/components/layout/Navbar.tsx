"use client";

import { ShoppingCart, User, Package, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { ThemeToggle } from '../layout/ThemeToggle';

interface NavbarProps {
  cartItemCount?: number;
}

export function Navbar({ cartItemCount = 0 }: NavbarProps) {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur-md sticky top-0 z-50 shadow-sm px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-20">
          <button 
            onClick={() => router.push("/")}
            className="flex items-center gap-3 hover:opacity-90 transition-all hover:scale-[1.02] group"
          >
            <div className="w-10 h-10 bg-primary/10 border-2 border-primary rounded-full flex items-center justify-center text-primary font-bold italic shadow-inner group-hover:rotate-12 transition-transform">
              SB
            </div>
            <span className="text-xl font-black text-foreground tracking-tighter">KURUMSAL SaaS</span>
          </button>
          
          <div className="flex items-center gap-8">
            <ThemeToggle />
            <button 
              onClick={() => router.push("/dashboard")}
              className="text-muted-foreground hover:text-primary transition-all font-semibold text-sm uppercase tracking-widest hover:scale-105"
            >
              PANEL
            </button>
            <button 
              onClick={() => router.push("/docs")}
              className="text-muted-foreground hover:text-primary transition-all font-semibold text-sm uppercase tracking-widest hover:scale-105"
            >
              BELGELER
            </button>
            
            {status === "loading" ? (
              <div className="w-20 h-9 bg-muted animate-pulse rounded-full" />
            ) : session?.user ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push("/profile")}
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded-full hover:bg-muted transition-all cursor-pointer shadow-sm"
                >
                  <User className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-foreground">
                    {session.user.name}
                  </span>
                </button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="hover:text-destructive hover:bg-destructive/10 rounded-full transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => router.push("/login")}
                  className="hover:text-primary hover:bg-primary/5 rounded-full font-bold px-6"
                >
                  GİRİŞ YAP
                </Button>
                <Button 
                  size="sm"
                  onClick={() => router.push("/register")}
                  className="rounded-full shadow-lg shadow-primary/20 font-bold px-6 transition-all hover:scale-105"
                >
                  HEMEN BAŞLA
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
