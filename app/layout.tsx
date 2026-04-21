import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/app/components/ui/sonner";
import { LayoutWrapper } from "@/app/components/layout/LayoutWrapper";
import { SessionProvider } from "@/app/providers/SessionProvider";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Enterprise SaaS Boilerplate - Ready for Scale",
  description: "A powerful, secure, and modern boilerplate for building enterprise-grade SaaS applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <SessionProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <Suspense fallback={null}>
              <LayoutWrapper>{children}</LayoutWrapper>
            </Suspense>
            <Toaster />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
