"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/app/components/layout/Navbar";
import { Footer } from "@/app/components/layout/Footer";
import { useCart } from "@/lib/hooks/useCart";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { MobileNav } from "@/app/components/layout/MobileNav";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");
  const { cartCount } = useCart();

  // Routes that use the new UI with sidebar (no navbar/footer)
  const newUIRoutes = ["/", "/products", "/new-releases", "/profile", "/cart", "/login", "/not-found"];
  const isNewUIRoute = Boolean(
    pathname &&
      (newUIRoutes.includes(pathname) ||
        pathname.startsWith("/products/") ||
        pathname.startsWith("/profile"))
  );

  if (isAdminRoute) {
    // Admin section manages its own sidebar/layout
    return <>{children}</>;
  }

  if (isNewUIRoute) {
    // New UI: sticky Sidebar column + main content (prevents footer overlap & keeps sidebar visible)
    return (
      <div className="min-h-screen">
        <div className="container mx-auto">
          <div className="flex gap-6">
            <aside className="hidden md:block w-[200px] pt-6">
              <div className="sticky top-8">
                <Sidebar isOpen={true} />
              </div>
            </aside>
            <main className="flex-1 min-h-screen pt-6 pr-2 md:pr-0">
              {children}
            </main>
          </div>
        </div>
        <MobileNav />
        <Footer />
      </div>
    );
  }

  return (
    <>
      {/* <Navbar cartItemCount={cartCount} /> */}
      {children}
      <Footer />
    </>
  );
}
