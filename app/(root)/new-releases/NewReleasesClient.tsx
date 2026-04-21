"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProductCardNew } from "@/app/components/ProductCardNew";
import { LoadingSpinner } from "@/app/components/common/LoadingSpinner";
import { EmptyState } from "@/app/components/common/EmptyState";
import { Sparkles, Package } from "lucide-react";
import { useCart } from "@/lib/hooks/useCart";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/app/components/ui/button";

 type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  category: { name: string; slug: string };
  stock: number;
  description?: string;
  createdAt?: string;
};

 type TabType = "for-you" | "all";

export default function NewReleasesClient() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("for-you");
  const [count30d, setCount30d] = useState<number>(0);
  const [sort, setSort] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState(""); // 0-500,500-1000,1000+
  const [storeName, setStoreName] = useState("");
  const [shipping, setShipping] = useState(""); // today, free
  const [stockOnly, setStockOnly] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [rating, setRating] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setCategory(sp.get("cat") || "");
    setPriceRange(sp.get("price_range") || "");
    setStoreName(sp.get("store") || "");
    setShipping(sp.get("ship") || "");
    setStockOnly(sp.get("stock") === "1");
    setOnSale(sp.get("sale") === "1");
    setRating(sp.get("rating") || "");
    setSort(sp.get("sort") || "newest");
    setPage(Number(sp.get("page") || 1));
    fetchProducts(1, false);
    try { window.dispatchEvent(new CustomEvent("new_products_view", { detail: { tab: activeTab } })); } catch {}
  }, [activeTab]);

  const fetchProducts = async (targetPage: number = 1, append: boolean = false) => {
    if (!append) setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("isNew", "true");
      params.set("page", String(targetPage));
      params.set("sort", sort);
      if (category) params.set("cat", category);
      if (priceRange) params.set("price_range", priceRange);
      if (storeName) params.set("store", storeName);
      if (shipping) params.set("ship", shipping);
      if (stockOnly) params.set("stock", "1");
      if (onSale) params.set("sale", "1");
      if (rating) params.set("rating", rating);

      const response = await fetch(`/api/products?${params.toString()}`);
      const data = await response.json();
      const list: Product[] = data.products || data;
      const now = Date.now();
      const in30d = list.filter(p => {
        const d = p.createdAt ? new Date(p.createdAt).getTime() : now;
        return now - d <= 30 * 24 * 60 * 60 * 1000;
      });
      setCount30d(in30d.length);

      if (append) setProducts(prev => [...prev, ...list]);
      else setProducts(list);
      setHasMore(list.length >= 12);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="min-h-screen">
        <div className="container mx-auto px-6 py-8">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-8 h-8 text-purple-400" />
              <h1 className="text-4xl font-bold text-foreground">Yeni Çıkanlar</h1>
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <p className="text-muted-foreground">En yeni ürünleri keşfedin</p>
              <div className="text-sm text-muted-foreground">Son 30 günde eklenen {count30d} yeni ürün</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
            <div className="flex items-end justify-between gap-4 border-b border-border pb-2">
              <div className="flex gap-4">
                <button onClick={() => setActiveTab("for-you")} className={cn("relative px-6 py-3 rounded-t-lg font-medium transition-all duration-300", activeTab === "for-you" ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {activeTab === "for-you" && (
                    <motion.div layoutId="activeTabIndicator" className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-t-lg border-t-2 border-purple-500" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  <span className="relative z-10">Senin İçin</span>
                </button>
                <button onClick={() => setActiveTab("all")} className={cn("relative px-6 py-3 rounded-t-lg font-medium transition-all duration-300", activeTab === "all" ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {activeTab === "all" && (
                    <motion.div layoutId="activeTabIndicator" className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-t-lg border-t-2 border-purple-500" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                  )}
                  <span className="relative z-10">Tümü</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="default" onClick={() => { if (activeTab === "for-you") setActiveTab("all"); else setActiveTab("for-you"); }}>{activeTab === "for-you" ? "Keşfet" : "Senin İçin"}</Button>
                <select value={sort} onChange={(e) => { setSort(e.target.value); fetchProducts(1, false); try { window.dispatchEvent(new CustomEvent("sort_change_new_products", { detail: { sort: e.target.value } })); } catch {} }} className="h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" aria-label="Sıralama">
                  <option value="newest">En Yeni</option>
                  <option value="views_desc">En Çok Görüntülenen</option>
                  <option value="add_to_cart_desc">En Çok Sepete Eklenen</option>
                  <option value="best_sellers">En Çok Satan</option>
                  <option value="price_asc">Fiyat ↑</option>
                  <option value="price_desc">Fiyat ↓</option>
                </select>
                <Button variant="outline" onClick={() => setFiltersOpen(true)}>Filtreler</Button>
              </div>
            </div>
          </motion.div>

          {/* Active filter chips */}
          <div className="mb-4 flex flex-wrap gap-2">
            {category && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setCategory("")}>Kategori: {category} ✕</button>)}
            {priceRange && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setPriceRange("")}>Fiyat: {priceRange} ✕</button>)}
            {storeName && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setStoreName("")}>Mağaza: {storeName} ✕</button>)}
            {shipping && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setShipping("")}>Kargo: {shipping} ✕</button>)}
            {stockOnly && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setStockOnly(false)}>Stokta ✕</button>)}
            {onSale && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setOnSale(false)}>İndirimli ✕</button>)}
            {rating && (<button className="px-2.5 py-1 rounded-full border border-border bg-card text-foreground text-sm" onClick={() => setRating("")}>Puan: {rating}+ ✕</button>)}
          </div>

          {/* Filter Drawer */}
          {filtersOpen && (
            <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-labelledby="filters-title">
              <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
              <div className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-background border-l border-border p-4 overflow-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 id="filters-title" className="text-lg font-semibold text-foreground">Filtreler</h3>
                  <Button variant="ghost" onClick={() => setFiltersOpen(false)} aria-label="Filtreleri kapat">Kapat</Button>
                </div>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Kategori</label>
                    <select className="w-full h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" value={category} onChange={(e)=>setCategory(e.target.value)}>
                      <option value="">Tümü</option>
                      <option value="Elektronik">Elektronik</option>
                      <option value="Moda">Moda</option>
                      <option value="Kozmetik">Kozmetik</option>
                      <option value="Spor">Spor</option>
                      <option value="Ev & Yaşam">Ev & Yaşam</option>
                      <option value="Aksesuar">Aksesuar</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Fiyat</label>
                    <select className="w-full h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" value={priceRange} onChange={(e)=>setPriceRange(e.target.value)}>
                      <option value="">Tümü</option>
                      <option value="0-500">0–500₺</option>
                      <option value="500-1000">500–1000₺</option>
                      <option value="1000+">1000₺+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Mağaza</label>
                    <input className="w-full h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" placeholder="Örn. Gritty Karşıyaka" value={storeName} onChange={(e)=>setStoreName(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Teslimat</label>
                    <select className="w-full h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" value={shipping} onChange={(e)=>setShipping(e.target.value)}>
                      <option value="">Seç</option>
                      <option value="today">Bugün Kargo</option>
                      <option value="free">Ücretsiz Kargo</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <label className="flex items-center gap-2 text-sm text-foreground">
                      <input type="checkbox" checked={stockOnly} onChange={(e)=>setStockOnly(e.target.checked)} />
                      Sadece Stokta Olanlar
                    </label>
                    <label className="flex items-center gap-2 text-sm text-foreground">
                      <input type="checkbox" checked={onSale} onChange={(e)=>setOnSale(e.target.checked)} />
                      İndirimde Olanlar
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Puan</label>
                    <select className="w-full h-9 rounded-md border border-border bg-background text-foreground px-2 text-sm" value={rating} onChange={(e)=>setRating(e.target.value)}>
                      <option value="">Seç</option>
                      <option value="4">4+</option>
                      <option value="3">3+</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <Button variant="outline" onClick={()=>{ setCategory(""); setPriceRange(""); setStoreName(""); setShipping(""); setStockOnly(false); setOnSale(false); setRating(""); }}>Temizle</Button>
                    <Button onClick={()=>{
                      const params = new URLSearchParams(window.location.search);
                      if (activeTab) params.set("tab", activeTab);
                      if (category) params.set("cat", category); else params.delete("cat");
                      if (priceRange) params.set("price_range", priceRange); else params.delete("price_range");
                      if (storeName) params.set("store", storeName); else params.delete("store");
                      if (shipping) params.set("ship", shipping); else params.delete("ship");
                      if (stockOnly) params.set("stock", "1"); else params.delete("stock");
                      if (onSale) params.set("sale", "1"); else params.delete("sale");
                      if (rating) params.set("rating", rating); else params.delete("rating");
                      if (sort) params.set("sort", sort);
                      params.set("page", "1");
                      const qs = params.toString();
                      router.push(qs ? `/new-releases?${qs}` : "/new-releases");
                      setFiltersOpen(false);
                      setPage(1);
                      try { window.dispatchEvent(new CustomEvent("filter_apply_new_products", { detail: { category, priceRange, storeName, shipping, stockOnly, onSale, rating } })); } catch {}
                      fetchProducts(1, false);
                    }}>Uygula</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center items-center py-20"><LoadingSpinner size="lg" /></div>
          ) : products.length === 0 ? (
            <EmptyState icon={Package} title="Ürün Bulunamadı" description="Bu bölümde henüz ürün bulunmuyor." actionLabel="Mağazaya Git" onAction={() => (window.location.href = "/products")} />
          ) : (
            <>
              <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} onClick={()=>{ try { window.dispatchEvent(new CustomEvent("new_product_click", { detail: { id: product.id } })); } catch {} if (activeTab === "for-you") { try { window.dispatchEvent(new CustomEvent("assistant_recommendation_click", { detail: { id: product.id } })); } catch {} } }}>
                    <ProductCardNew id={product.id} name={product.name} price={product.price} image={product.imageUrl || "/placeholder.png"} category={product.category.name} description={product.description} onAddToCart={(p)=>{ addToCart(p); try { window.dispatchEvent(new CustomEvent("add_to_cart_new", { detail: { id: product.id } })); } catch {} }} isNew={true} oldPrice={Math.round(product.price * 1.15)} aiTag={activeTab === "for-you" ? "Senin tarzında %92" : undefined} onCompareAdd={(id)=>{ try { window.dispatchEvent(new CustomEvent("compare_new", { detail: { id } })); } catch {} }} onFavoriteToggle={(id)=>{ try { window.dispatchEvent(new CustomEvent("favorite_new", { detail: { id } })); } catch {} }} onShare={(id)=>{ try { window.dispatchEvent(new CustomEvent("share_new", { detail: { id } })); } catch {} }} />
                  </motion.div>
                ))}
              </motion.div>
              {hasMore && (<div className="flex justify-center mt-8"><Button onClick={()=>{ const next = page + 1; setPage(next); fetchProducts(next, true); try { window.dispatchEvent(new CustomEvent("infinite_scroll_load_more", { detail: { page: next } })); } catch {} }}>Daha fazla yükle</Button></div>)}

              <div className="mt-12">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Yeni gelen markalar</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {["Core Moda","Core Tech","Marka 1","Marka 2","Marka 3","Marka 4"].map((brand)=> (
                    <div key={brand} className="rounded-2xl border border-border bg-card p-4 text-center hover:border-primary/40 transition-colors">
                      <div className="text-foreground font-medium">{brand}</div>
                      <div className="text-muted-foreground text-xs">Yeni koleksiyonlar</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-semibold text-foreground mb-4">En çok beğenilen yeni ürünler</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.slice(0, 8).map((product) => (
                    <ProductCardNew key={`liked-${product.id}`} id={product.id} name={product.name} price={product.price} image={product.imageUrl || "/placeholder.png"} category={product.category.name} description={product.description} isNew={true} oldPrice={Math.round(product.price * 1.1)} />
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Senin için seçtiklerimiz</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.slice(4, 12).map((product) => (
                    <ProductCardNew key={`foryou-${product.id}`} id={product.id} name={product.name} price={product.price} image={product.imageUrl || "/placeholder.png"} category={product.category.name} description={product.description} aiTag={"Asistan öneriyor"} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      
    </div>
  );
}
