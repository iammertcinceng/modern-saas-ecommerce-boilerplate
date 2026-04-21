'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Package, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Sphere3D } from '@/app/components/ui/Sphere3D';

type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    category: { name: string; slug: string };
    stock: number;
    description?: string;
};

type Category = {
    id: string;
    name: string;
    slug: string;
};

type ProductGridViewProps = {
    currentProducts: Product[];
    columns: 2 | 3 | 4;
    currentPage: number;
    totalPages: number;
    selectedCategory: string;
    categories: Category[];
    onAddToCart: (productId: string) => void;
    onSearchOpen: () => void;
    onNextPage: () => void;
    onPrevPage: () => void;
};

export function ProductGridView({
    currentProducts,
    columns,
    currentPage,
    totalPages,
    selectedCategory,
    categories,
    onAddToCart,
    onSearchOpen,
    onNextPage,
    onPrevPage,
}: ProductGridViewProps) {
    return (
        <>
            {/* Product Grid - Minimal ve kompakt */}
            <div className={`grid gap-4 mb-6 ${columns === 2 ? "grid-cols-2" :
                columns === 3 ? "grid-cols-3" :
                    "grid-cols-4"
                }`}>
                <AnimatePresence mode="wait">
                    {currentProducts.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            {/* Minimal Product Card */}
                            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                                {/* Header - kategori & fiyat */}
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-0.5">{product.category.name}</p>
                                        <h3 className="text-sm font-black text-slate-900 leading-tight truncate">{product.name}</h3>
                                    </div>
                                    <div className="text-lg font-black text-slate-900 ml-2">{product.price}₺</div>
                                </div>

                                {/* Stars - küçük */}
                                <div className="flex items-center gap-0.5 mb-3">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-slate-900 text-slate-900" />)}
                                    <span className="text-[10px] text-slate-400 ml-1">4.8</span>
                                </div>

                                {/* Image - Kare ve standart background */}
                                <div className="relative aspect-square mb-3 bg-slate-50 rounded-2xl overflow-hidden">
                                    {product.imageUrl ? (
                                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-3" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center"><Package className="w-8 h-8 text-slate-300" /></div>
                                    )}
                                </div>

                                {/* Description - kısa */}
                                <p className="text-[11px] text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                                    {product.description?.slice(0, 60) || "Kaliteli ürün, hızlı kargo"}...
                                </p>

                                {/* Satıcı */}
                                <div className="text-[10px] text-slate-400 mb-3">
                                    <span className="font-semibold">Satıcı:</span> SaaS Core
                                </div>

                                {/* Button - kompakt */}
                                <Button
                                    className="w-full rounded-xl bg-primary text-white hover:bg-primary/90 font-bold py-2.5 text-xs shadow-md hover:shadow-lg transition-all mt-auto border-none"
                                    onClick={() => onAddToCart(product.id)}
                                >
                                    Sepete ekle
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Bottom Section: Sphere + Category Name + Arrows */}
            <div className="flex items-center justify-around mt-6">
                {/* Sphere - küçük */}
                <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-pointer"
                    onClick={onSearchOpen}
                >
                    <Sphere3D size={60} pulse={true} onClick={onSearchOpen} />
                </motion.div>

                {/* Category Title - Center */}
                <h2 className="text-xl font-bold text-slate-900">
                    {categories.find(c => c.slug === selectedCategory)?.name || "Tümü"}
                </h2>

                {/* Navigation Arrows - Right */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={onPrevPage}
                        disabled={currentPage === 0}
                        className={`w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-md flex items-center justify-center transition-all ${currentPage === 0
                            ? "text-slate-300 cursor-not-allowed"
                            : "text-slate-600 hover:text-slate-900 hover:scale-105"
                            }`}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={onNextPage}
                        disabled={currentPage >= totalPages - 1}
                        className={`w-10 h-10 rounded-full shadow-md flex items-center justify-center transition-all ${currentPage >= totalPages - 1
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : "bg-blue-400 text-white hover:bg-blue-500 hover:scale-105"
                            }`}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </>
    );
}
