"use client";

import Link from "next/link";
import { Package, Home, Search } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 overflow-hidden">
      
      {/* Background Aura */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-2xl px-6"
      >
        {/* Icon */}
        <div className="mb-10 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 bg-white/10 border border-white/20 rounded-full backdrop-blur-xl flex items-center justify-center shadow-xl">
              <Package className="w-16 h-16 text-blue-300" />
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-xl opacity-30" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-7xl font-extrabold text-white tracking-tight">404</h1>
        <h2 className="text-3xl font-semibold text-gray-300 mt-4">
          Sayfa Bulunamadı
        </h2>
        <p className="text-gray-400 mt-4 text-lg leading-relaxed">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
          <br />
          Ana sayfaya dönerek alışverişe devam edebilirsiniz.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link href="/">
            <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white gap-2 px-6 py-3">
              <Home className="w-5 h-5" />
              Ana Sayfaya Dön
            </Button>
          </Link>

          <Link href="/products">
            <Button
              variant="outline"
              className="rounded-full border-blue-400 text-blue-400 hover:bg-white/10 gap-2 px-6 py-3"
            >
              <Search className="w-5 h-5" />
              Ürünlere Göz At
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-gray-400">
            Bir sorun mu yaşıyorsunuz?{" "}
            <Link href="/" className="text-blue-400 hover:underline">
              Bize bildirin
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
