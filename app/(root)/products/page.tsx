"use client";

export const dynamic = "force-dynamic";

import { Suspense, useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { LoadingSpinner } from "@/app/components/common/LoadingSpinner";
import { Package, ChevronRight, Search, Filter, ChevronLeft, Star } from "lucide-react";
import { useCart } from "@/lib/hooks/useCart";
import { Button } from "@/app/components/ui/button";
import { Sphere3D } from "@/app/components/ui/Sphere3D";
import { motion, AnimatePresence } from "framer-motion";
import { ProductGridView } from "@/app/components/products/ProductGridView";
import { ProductReviewMode } from "@/app/components/products/ProductReviewMode";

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

function ProductsPageContent() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [columns, setColumns] = useState<2 | 3 | 4>(3);
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProductForReview, setSelectedProductForReview] = useState<Product | null>(null);

  // Filter states
  const [brand, setBrand] = useState<string>("");
  const [priceMin, setPriceMin] = useState<string>("");
  const [priceMax, setPriceMax] = useState<string>("");
  const [rating, setRating] = useState<string>("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const categoryScrollRef = useRef<HTMLDivElement | null>(null);

  // Extra filters
  const [ship, setShip] = useState<string>("");
  const [compat, setCompat] = useState<string>("");
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [storeName, setStoreName] = useState<string>("");
  const [discountGte, setDiscountGte] = useState<string>("");
  const [stockOnly, setStockOnly] = useState<boolean>(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const searchQuery = searchParams.get("q") || searchParams.get("search") || "";

  // Pagination logic
  const itemsPerPage = columns || 3;
  const totalPages = products.length > 0 ? Math.ceil(products.length / itemsPerPage) : 0;
  const currentProducts = products.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  // Reset to first page when columns change
  useEffect(() => {
    setCurrentPage(0);
  }, [columns]);

  // Reset review mode when category changes
  useEffect(() => {
    setSelectedProductForReview(null);
  }, [selectedCategory]);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories");
        const data = await response.json();
        setCategories([{ id: "all", name: "Tümü", slug: "all" }, ...data]);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Close drawers with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFiltersOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Sync URL -> State
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const cat = sp.get("cat") || sp.get("category") || undefined;
    if (cat) setSelectedCategory(cat);
    setBrand(sp.get("brand") || "");
    setPriceMin(sp.get("price_min") || "");
    setPriceMax(sp.get("price_max") || "");
    setRating(sp.get("rating") || "");
    setSort(sp.get("sort") || "featured");
    setShip(sp.get("ship") || "");
    setCompat(sp.get("compat") || "");
    setSize(sp.get("size") || "");
    setColor(sp.get("color") || "");
    setStoreName(sp.get("store") || "");
    setDiscountGte(sp.get("discount_gte") || "");
    setStockOnly(sp.get("stock") === "1");
    setPage(1);
    setCurrentPage(0);
    fetchProducts(false, 1);
  }, [selectedCategory, searchQuery, sort]);

  const fetchProducts = async (append: boolean = false, targetPage?: number) => {
    if (append) setIsLoadingMore(true); else setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== "all") params.append("cat", selectedCategory);
      if (searchQuery) params.append("q", searchQuery);
      if (sort && sort !== "featured") params.append("sort", sort);
      if (brand) params.append("brand", brand);
      if (priceMin) params.append("price_min", priceMin);
      if (priceMax) params.append("price_max", priceMax);
      if (rating) params.append("rating", rating);
      if (ship) params.append("ship", ship);
      if (compat) params.append("compat", compat);
      if (size) params.append("size", size);
      if (color) params.append("color", color);
      if (storeName) params.append("store", storeName);
      if (discountGte) params.append("discount_gte", discountGte);
      if (stockOnly) params.append("stock", "1");
      params.append("page", String(targetPage ?? page));

      const response = await fetch(`/api/products?${params}`);
      const data = await response.json();

      const list = data.products ?? data;
      if (append) {
        setProducts((prev) => [...prev, ...list]);
      } else {
        setProducts(list);
      }
      const count = Array.isArray(list) ? list.length : 0;
      if (!append) setHasMore(count >= 20);
      else if (count < 20) setHasMore(false);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      if (append) setIsLoadingMore(false); else setIsLoading(false);
    }
  };

  // Infinite Scroll for sidebar
  useEffect(() => {
    if (!hasMore) return;
    const el = loadMoreRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !isLoadingMore) {
        const next = page + 1;
        setPage(next);
        fetchProducts(true, next);
      }
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [page, hasMore, isLoadingMore]);

  // Handlers for Tags
  const toggleFilter = (key: string, val: string, currentVal: string, setFunc: (v: string) => void) => {
    const newVal = currentVal === val ? "" : val;
    setFunc(newVal);
    setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (newVal) params.set(key, newVal); else params.delete(key);
      router.push(`/products?${params.toString()}`);
    }, 0);
  };

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = 300;
      categoryScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 font-sans selection:bg-blue-100">
      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-white rounded-[2rem] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Hızlı Arama</h2>
                <button onClick={() => setSearchOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">✕</button>
              </div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                <input
                  type="text"
                  placeholder="Ne arıyorsunuz?"
                  className="w-full text-xl bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-4 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = (e.target as HTMLInputElement).value;
                      router.push(`/products?q=${val}`);
                      setSearchOpen(false);
                    }
                  }}
                  autoFocus
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full sm:w-[400px] bg-white p-6 overflow-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-800">Filtreler</h3>
                <Button variant="ghost" size="icon" onClick={() => setFiltersOpen(false)} className="rounded-full hover:bg-slate-100">✕</Button>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Marka</label>
                  <input className="w-full p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 transition-all" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Marka ara..." />
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Fiyat Aralığı</label>
                  <div className="flex gap-3">
                    <input className="w-1/2 p-3 bg-slate-50 border-none rounded-xl" type="number" placeholder="Min" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} />
                    <input className="w-1/2 p-3 bg-slate-50 border-none rounded-xl" type="number" placeholder="Max" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} />
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="w-full py-6 text-lg rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20" onClick={() => {
                    const params = new URLSearchParams(window.location.search);
                    if (brand) params.set("brand", brand); else params.delete("brand");
                    if (priceMin) params.set("price_min", priceMin); else params.delete("price_min");
                    if (priceMax) params.set("price_max", priceMax); else params.delete("price_max");
                    router.push(`/products?${params.toString()}`);
                    setFiltersOpen(false);
                  }}>Sonuçları Göster</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 py-6 max-w-[1700px]">
        {/* Header: Title + Filter Button */}
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Mağaza</h1>
          <Button
            variant="outline"
            className="rounded-full px-5 py-2 text-sm border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-white shadow-sm"
            onClick={() => setFiltersOpen(true)}
          >
            Filtreler
          </Button>
        </div>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
          <a href="/" className="hover:text-slate-900 transition-colors">Ana Sayfa</a>
          <ChevronRight className="w-3 h-3 text-slate-300" />
          <span className="text-slate-900">Mağaza</span>
        </nav>

        {/* Tags + Controls Row */}
        <div className="flex justify-between items-center mb-5">
          {/* Left: Tags */}
          <div className="flex items-center gap-2">
            {[
              { label: "Bugün Kargo", active: ship === "today", onClick: () => toggleFilter("ship", "today", ship, setShip) },
              { label: "Ücretsiz Kargo", active: ship === "free", onClick: () => toggleFilter("ship", "free", ship, setShip) },
              { label: "%30 İndirim", active: discountGte === "30", onClick: () => toggleFilter("discount_gte", "30", discountGte, setDiscountGte) },
              { label: "Yeni", active: sort === "newest", onClick: () => toggleFilter("sort", "newest", sort, setSort) },
              { label: "Çok Satanlar", active: sort === "best_sellers", onClick: () => toggleFilter("sort", "best_sellers", sort, setSort) },
            ].map((tag, i) => (
              <button
                key={i}
                onClick={tag.onClick}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${tag.active
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white/80 backdrop-blur-sm text-slate-600 hover:bg-white border border-slate-200"
                  }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Right: Sort + Grid Controls */}
          <div className={`flex items-center gap-3 ${selectedProductForReview ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            {/* grid - hidden when review mode */}
            <div className={`flex items-center gap-0.5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-lg p-0.5 transition-all`}>
              {[2, 3, 4].map(n => (
                <button
                  key={n}
                  onClick={() => setColumns(n as any)}
                  className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold transition-all ${columns === n ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:bg-slate-100"
                    }`}
                >
                  {n}x
                </button>
              ))}
            </div>

            {/* sıralama selectbox */}
            <select
              className="px-3 py-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              value={sort}
              defaultValue={""}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sırala</option>
              <option value="featured">Öne Çıkanlar</option>
              <option value="price_asc">Fiyat Artan</option>
              <option value="price_desc">Fiyat Azalan</option>
            </select>

          </div>
        </div>

        {/* Main Section with Sidebar */}
        <div className="flex gap-6">
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Category Bar - Ürün grid genişliğinde */}
            <div className="mb-6">
              <div className="relative bg-white/70 backdrop-blur-md rounded-full shadow-md py-2 px-3 flex items-center gap-2">
                {/* Left Arrow - İçeride */}
                <button
                  onClick={() => scrollCategories('left')}
                  className="flex-shrink-0 w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all z-10"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Category Pills - Scrollable */}
                <div
                  ref={categoryScrollRef}
                  className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-hide"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-2 ${selectedCategory === cat.slug
                        ? "bg-slate-900 text-white shadow-lg"
                        : "text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      <Package className={`w-4 h-4 ${selectedCategory === cat.slug ? "text-slate-300" : "text-slate-400"}`} />
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* Right Arrow - İçeride */}
                <button
                  onClick={() => scrollCategories('right')}
                  className="flex-shrink-0 w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all z-10"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-40"><LoadingSpinner size="lg" /></div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-40 text-center">
                <Package className="w-16 h-16 text-slate-200 mb-4" />
                <h3 className="text-xl font-bold text-slate-900">Ürün Bulunamadı</h3>
                <p className="text-slate-500">Arama kriterlerinize uygun ürün yok.</p>
              </div>
            ) : selectedProductForReview ? (
              /* Review Mode */
              <ProductReviewMode
                product={selectedProductForReview}
                onClose={() => setSelectedProductForReview(null)}
                onAddToCart={(productId) => {
                  addToCart(productId);
                  setSelectedProductForReview(null);
                }}
              />
            ) : (
              /* Grid View Mode */
              <ProductGridView
                currentProducts={currentProducts}
                columns={columns}
                currentPage={currentPage}
                totalPages={totalPages}
                selectedCategory={selectedCategory}
                categories={categories}
                onAddToCart={(productId) => addToCart(productId)}
                onSearchOpen={() => setSearchOpen(true)}
                onNextPage={handleNextPage}
                onPrevPage={handlePrevPage}
              />
            )}
          </div>

          {/* Right Sidebar - kompakt */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-md sticky top-6">
              <div className="w-20 h-0.5 bg-slate-200 rounded-full mx-auto mb-3" />

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900">Bu Kategoride</h3>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{products.length}</span>
              </div>

              <div className="space-y-1.5 max-h-[650px] overflow-y-auto custom-scrollbar pr-1">
                {products.map((product) => (
                  <div
                    key={`sidebar-${product.id}`}
                    className="flex items-center gap-2.5 p-2 hover:bg-slate-150 rounded-xl transition-colors cursor-pointer active:bg-slate-200"
                    onClick={() => setSelectedProductForReview(product)}
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-50 overflow-hidden flex-shrink-0">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} className="w-full h-full object-cover mix-blend-multiply" alt={product.name} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><Package className="w-3 h-3 text-slate-300" /></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold text-slate-900 truncate">{product.name}</div>
                      <div className="text-[9px] text-slate-400 truncate">SaaS Core</div>
                    </div>
                    <div className="font-bold text-xs text-slate-900">{product.price}₺</div>
                  </div>
                ))}
                {isLoadingMore && <div className="text-center py-3"><LoadingSpinner size="sm" /></div>}
                <div ref={loadMoreRef} className="h-2" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen" />}>
      <ProductsPageContent />
    </Suspense>
  );
}
