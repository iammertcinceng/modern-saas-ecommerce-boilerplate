'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Star, X, Info, Scale, Heart } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useRouter } from 'next/navigation';

type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    category: { name: string; slug: string };
    stock: number;
    description?: string;
};

type ProductReviewModeProps = {
    product: Product;
    onClose: () => void;
    onAddToCart: (productId: string) => void;
};

export function ProductReviewMode({ product, onClose, onAddToCart }: ProductReviewModeProps) {
    const router = useRouter();
    const [activePanel, setActivePanel] = useState<0 | 1 | 2>(0);

    const panels = [
        { id: 0 as const, label: 'Özellikler' },
        { id: 1 as const, label: 'Değerlendirmeler' },
        { id: 2 as const, label: 'Satıcı S&C' },
    ];

    return (
        <div className="flex gap-6">
            {/* Sol Paneller */}
            <div className="w-80 flex-shrink-0 flex items-center">
                <div className="relative flex gap-3">
                    <div className="flex flex-col items-center justify-center gap-3 py-6">
                        {panels.map((panel) => (
                            <button
                                key={panel.id}
                                onClick={() => setActivePanel(panel.id)}
                                className={`rounded-full transition-all duration-300 ${activePanel === panel.id
                                    ? 'bg-primary w-2.5 h-8'
                                    : 'bg-slate-300 w-2.5 h-2.5 hover:bg-slate-400'
                                    }`}
                                aria-label={panel.label}
                            />
                        ))}
                    </div>

                    <div className="flex-1 bg-white rounded-[2rem] p-6 shadow-2xl min-w-[300px] ">
                        <AnimatePresence mode="wait">
                            {/* Panel 0: Ürün Özellikleri */}
                            {activePanel === 0 && (
                                <motion.div
                                    key="specs"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-sm font-bold text-slate-900 mb-4">Ürün Özellikleri</h3>
                                    <div className="space-y-2.5">
                                        <div className="flex items-center text-xs text-slate-600">
                                            <span className="font-semibold min-w-[70px]">Kategori:</span> {product.category.name}
                                        </div>
                                        <div className="flex items-center text-xs text-slate-600">
                                            <span className="font-semibold min-w-[70px]">Stok:</span> {product.stock > 0 ? `${product.stock} adet` : 'Tükendi'}
                                        </div>
                                        <div className="flex items-center text-xs text-slate-600">
                                            <span className="font-semibold min-w-[70px]">Durum:</span> Yeni
                                        </div>
                                        <div className="flex items-center text-xs text-slate-600">
                                            <span className="font-semibold min-w-[70px]">Garanti:</span> 2 Yıl
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => router.push(`/products/${product.id}`)}
                                        className="w-full mt-4 text-xs text-primary hover:text-primary/80 font-semibold"
                                    >
                                        Tüm Özellikleri Gör →
                                    </button>
                                </motion.div>
                            )}

                            {/* Panel 1: Kullanıcı Yorumları */}
                            {activePanel === 1 && (
                                <motion.div
                                    key="reviews"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-sm font-bold text-slate-900 mb-4">Kullanıcı Yorumları</h3>
                                    <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="border-b border-slate-100 pb-3">
                                                <div className="flex items-center gap-1 mb-1">
                                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />)}
                                                    <span className="text-[10px] text-slate-400 ml-1">4.8</span>
                                                </div>
                                                <p className="text-xs font-semibold text-slate-700 mb-1">Kullanıcı {i}</p>
                                                <p className="text-[10px] text-slate-500 line-clamp-3">
                                                    Çok memnunum, kaliteli ve hızlı kargo...
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => router.push(`/products/${product.id}`)}
                                        className="w-full mt-4 text-xs text-primary hover:text-primary/80 font-semibold"
                                    >
                                        Tüm Yorumları Gör →
                                    </button>
                                </motion.div>
                            )}

                            {/* Panel 2: Satıcı Soru & Cevap */}
                            {activePanel === 2 && (
                                <motion.div
                                    key="seller-qa"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="mb-3">
                                        <span className="text-xs font-semibold text-slate-600">Satıcı:</span>
                                        <span className="text-xs font-bold text-slate-900 ml-1">SaaS Core</span>
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-4">Soru & Cevaplar</h3>
                                    <div className="space-y-3 max-h-[280px] overflow-y-auto custom-scrollbar pr-1">
                                        <div className="border-b border-slate-100 pb-3">
                                            <p className="text-xs font-semibold text-slate-700 mb-1">S: Kargo ücreti var mı?</p>
                                            <p className="text-[10px] text-slate-500">C: Hayır, tüm siparişlerde kargo ücretsizdir.</p>
                                        </div>
                                        <div className="border-b border-slate-100 pb-3">
                                            <p className="text-xs font-semibold text-slate-700 mb-1">S: İade süresi kaç gün?</p>
                                            <p className="text-[10px] text-slate-500">C: Ürünü teslim aldıktan sonra 14 gün içinde iade edebilirsiniz.</p>
                                        </div>
                                        <div className="pb-3">
                                            <p className="text-xs font-semibold text-slate-700 mb-1">S: Garanti kapsamı nedir?</p>
                                            <p className="text-[10px] text-slate-500">C: 2 yıl resmi distribütör garantisi kapsamındadır.</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => router.push(`/products/${product.id}`)}
                                        className="w-full mt-4 text-xs text-primary hover:text-primary/80 font-semibold"
                                    >
                                        Tüm Soruları Gör →
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Review Box - 2 Sütun */}
            <div className="flex-1 min-w-0">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[2.5rem] p-6 shadow-2xl relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all shadow-md z-10"
                    >
                        <X className="w-4 h-4 text-slate-600" />
                    </button>

                    <div className="grid grid-cols-2 gap-6">
                        {/* Sol Sütun */}
                        <div className="flex flex-col">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                                {product.category.name}
                            </p>
                            <h2 className="text-xl font-black text-slate-900 mb-3 leading-tight">
                                {product.name}
                            </h2>
                            <div className="flex items-center gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-slate-900 text-slate-900" />)}
                                <span className="text-xs text-slate-400 ml-1">5.0</span>
                            </div>
                            <div className="text-3xl font-black text-slate-900 mb-3">{product.price}₺</div>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                                {product.description || "Akıllı telefon 64 gb 8 gb ram"}
                            </p>

                            {/* Detaylar */}
                            <div className="space-y-1.5 mb-5">
                                <div className="flex items-center text-xs text-slate-600">
                                    <span className="font-semibold min-w-[60px]">Kargo:</span> Ücretsiz Kargo
                                </div>
                                <div className="flex items-center text-xs text-slate-600">
                                    <span className="font-semibold min-w-[60px]">Teslimat:</span> 1-3 iş günü
                                </div>
                            </div>

                            {/* İşlem İkonları */}
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    className="flex-1 h-10 rounded-xl border-slate-200 hover:bg-slate-50 shadow-sm"
                                    onClick={() => router.push(`/products/${product.id}`)}
                                    title="Detaylar"
                                >
                                    <Info className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1 h-10 rounded-xl border-slate-200 hover:bg-slate-50 shadow-sm"
                                    title="Karşılaştır"
                                >
                                    <Scale className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1 h-10 rounded-xl border-slate-200 hover:bg-slate-50 shadow-sm"
                                    title="Favorilere Ekle"
                                >
                                    <Heart className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Sağ Sütun - Dik Dörtgen Görsel */}
                        <div className="flex items-center justify-center">
                            <div className="w-48 h-64 bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl overflow-hidden shadow-xl">
                                {product.imageUrl ? (
                                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <Package className="w-16 h-16 text-slate-300" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sepete Ekle - Full Width (grid dışında) */}
                    <Button
                        className="w-full mt-4 rounded-xl bg-primary text-white hover:bg-primary/90 font-bold py-3 text-sm shadow-lg hover:shadow-xl transition-all border-none"
                        onClick={() => onAddToCart(product.id)}
                    >
                        Sepete Ekle
                    </Button>
                </motion.div>
            </div>
        </div>
    );
}
