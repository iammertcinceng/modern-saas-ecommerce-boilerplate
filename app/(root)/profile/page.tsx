"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { Loader2, Search, Package, User, ShoppingBag, LogOut, Shield, Smartphone, RefreshCw, Undo2, MapPin, CreditCard, Heart, Tags, MessageSquare, LifeBuoy, FileText, Lock, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/app/components/ui/button";

type OrderItem = {
  id: string;
  quantity: number;
  unitPrice: number;
  product: { name: string; imageUrl: string | null };
};

type Order = {
  id: string;
  status: string;
  totalPrice: number;
  createdAt: string;
  items: OrderItem[];
};

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    else if (session) fetchOrders();
  }, [session, status]);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders");
      setOrders(await response.json());
    } catch {
      toast.error("Siparişler yüklenemedi");
    } finally {
      setIsLoading(false);
    }
  };

  const statusStyles: Record<string, string> = {
    CART: "bg-gray-300 text-gray-800",
    PENDING: "bg-blue-600/20 text-blue-400",
    PAID: "bg-green-600/20 text-green-400",
    CANCELLED: "bg-red-600/20 text-red-400",
  };

  const getBadge = (s: string) => (
    <Badge className={statusStyles[s] || "bg-white/20 text-white"}>
      {s === "CART" ? "Sepet" : s === "PENDING" ? "Hazırlanıyor" : s === "PAID" ? "Ödendi" : "İptal"}
    </Badge>
  );

  const filtered = orders.filter(o =>
    o.items.some(i =>
      i.product.name.toLowerCase().includes(searchTerm.toLowerCase())
    ) || o.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const completed = filtered.filter(o => o.status === "PAID");
  const active = filtered.filter(o => o.status === "PENDING");

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-blue-400" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="relative z-10 min-h-screen">
        <div className="container mx-auto px-6 py-10">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-600/80 flex items-center justify-center shadow-xl">
                      <User className="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-semibold text-foreground">{session?.user?.name}</h1>
                      <div className="text-sm text-muted-foreground">{session?.user?.email}</div>
                      <div className="flex items-center gap-2 text-sm text-foreground mt-1">
                        <span>+90 ••• •• ••</span>
                        <Badge className="bg-success/20 text-success border border-success/30">Doğrulandı</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">Düzenle</Button>
                    <Button variant="secondary" size="sm" onClick={() => signOut({ callbackUrl: '/' })} className="items-center gap-2">
                      <LogOut className="w-4 h-4" />
                      Çıkış
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* TABS componente çevir */}
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList className="h-auto max-w-6xl grid grid-cols-3 md:grid-cols-6 gap-2 bg-background/60 backdrop-blur-md border border-border rounded-2xl p-3">
              <TabsTrigger value="active" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Package className="w-3 h-3 mr-1" /> Aktif Siparişler
              </TabsTrigger>
              <TabsTrigger value="orders" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <ShoppingBag className="w-3 h-3 mr-1" /> Tüm Siparişler
              </TabsTrigger>
              <TabsTrigger value="returns" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Undo2 className="w-3 h-3 mr-1" /> İade & Değişim
              </TabsTrigger>
              <TabsTrigger value="addresses" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <MapPin className="w-3 h-3 mr-1" /> Adreslerim
              </TabsTrigger>
              <TabsTrigger value="payments" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <CreditCard className="w-3 h-3 mr-1" /> Ödemeler
              </TabsTrigger>
              <TabsTrigger value="favorites" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Heart className="w-3 h-3 mr-1" /> Favoriler
              </TabsTrigger>
              <TabsTrigger value="coupons" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Tags className="w-3 h-3 mr-1" /> Kuponlar
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <MessageSquare className="w-3 h-3 mr-1" /> Değerlendirmelerim
              </TabsTrigger>
              <TabsTrigger value="support" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <LifeBuoy className="w-3 h-3 mr-1" /> Destek
              </TabsTrigger>
              <TabsTrigger value="documents" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <FileText className="w-3 h-3 mr-1" /> Belgeler
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Shield className="w-3 h-3 mr-1" /> Güvenlik
              </TabsTrigger>
              <TabsTrigger value="preferences" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-xl h-12 text-xs px-2">
                <Settings className="w-3 h-3 mr-1" /> Tercihler
              </TabsTrigger>
            </TabsList>

            {/* SEARCH */}
            <div className="relative max-w-md mb-6" aria-label="Sipariş arama">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Sipariş veya ürün adı ara..."
                className="pl-10 bg-background/60 border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* ACTIVE ORDERS */}
            <TabsContent value="active" className="space-y-6">
              {active.length === 0 ? (
                <Card className="bg-card/70 backdrop-blur-sm border-border p-10 text-center rounded-3xl">
                  <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Aktif siparişiniz bulunmuyor.</p>
                </Card>
              ) : (
                active.map(order => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl hover:border-primary/40 transition-all">
                      <CardHeader>
                        <div className="flex justify-between">
                          <div>
                            <CardTitle className="text-foreground text-lg">
                              Sipariş #{order.id.slice(0, 8)}
                            </CardTitle>
                            <p className="text-muted-foreground text-sm">
                              {new Date(order.createdAt).toLocaleString("tr-TR")}
                            </p>
                          </div>
                          {getBadge(order.status)}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {order.items.map(item => (
                            <div key={item.id} className="flex justify-between">
                              <div>
                                <p className="text-foreground">{item.product.name}</p>
                                <p className="text-muted-foreground text-sm">
                                  {item.quantity} × {item.unitPrice.toLocaleString("tr-TR")} ₺
                                </p>
                              </div>
                              <span className="text-foreground font-bold">
                                {(item.quantity * item.unitPrice).toLocaleString("tr-TR")} ₺
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </TabsContent>

            {/* RETURNS */}
            <TabsContent value="returns" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><Undo2 className="w-4 h-4" /> İade & Değişim</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <div>30 gün içinde iade. Bu alan demo amaçlıdır; akış backend bağlandıktan sonra çalışacaktır.</div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="rounded-xl border border-border p-3">Adım 1: Talep Oluştur</div>
                    <div className="rounded-xl border border-border p-3">Adım 2: Kargo</div>
                    <div className="rounded-xl border border-border p-3">Adım 3: İnceleme</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ADDRESSES */}
            <TabsContent value="addresses" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><MapPin className="w-4 h-4" /> Adreslerim</CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border p-4">
                    <div className="text-sm text-muted-foreground mb-2">Teslimat Adresi</div>
                    <div className="text-foreground">—</div>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <div className="text-sm text-muted-foreground mb-2">Fatura Adresi</div>
                    <div className="text-foreground">—</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* PAYMENTS */}
            <TabsContent value="payments" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><CreditCard className="w-4 h-4" /> Ödeme Yöntemleri</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div>Kayıtlı kart yok.</div>
                  <div>3D onay, cüzdan bakiyesi ve taksit tablosu için placeholder.</div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAVORITES */}
            <TabsContent value="favorites" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><Heart className="w-4 h-4" /> Favoriler & Karşılaştırma</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">Henüz favori yok. "Fiyat düşünce haber ver" ayarı için placeholder.</CardContent>
              </Card>
            </TabsContent>

            {/* COUPONS */}
            <TabsContent value="coupons" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><Tags className="w-4 h-4" /> Kuponlar & Kampanyalar</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">Aktif/geçmiş kuponlar ve önerilen kampanyalar için placeholder.</CardContent>
              </Card>
            </TabsContent>

            {/* REVIEWS */}
            <TabsContent value="reviews" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Değerlendirmelerim</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">Yorumlar, yıldızlar ve medya ekleme için placeholder.</CardContent>
              </Card>
            </TabsContent>

            {/* SUPPORT */}
            <TabsContent value="support" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><LifeBuoy className="w-4 h-4" /> Destek Talepleri</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">Geçmiş destekler, durum ve yeni talep açma için placeholder.</CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preferences" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><Settings className="w-4 h-4" /> Tercihlerim</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">Tercihlerim için placeholder.</CardContent>
              </Card>
            </TabsContent>

            {/* DOCUMENTS */}
            <TabsContent value="documents" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><FileText className="w-4 h-4" /> Faturalar & Belgeler</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">e-Fatura/e-Arşiv indirme, şirket bilgileri ve vergi no kayıtları için placeholder.</CardContent>
              </Card>
            </TabsContent>

            {/* COMPLETED ORDERS */}
            <TabsContent value="orders" className="space-y-6">
              {completed.length === 0 ? (
                <Card className="bg-card/70 backdrop-blur-sm border-border p-10 text-center rounded-3xl">
                  <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Tamamlanmış siparişiniz bulunmuyor.</p>
                </Card>
              ) : (
                completed.map(order => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl hover:border-purple-500/40 transition-all">
                      <CardHeader>
                        <div className="flex justify-between">
                          <div>
                            <CardTitle className="text-foreground text-lg">
                              Sipariş #{order.id.slice(0, 8)}
                            </CardTitle>
                            <p className="text-muted-foreground text-sm">
                              {new Date(order.createdAt).toLocaleString("tr-TR")}
                            </p>
                          </div>
                          {getBadge(order.status)}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {order.items.map(item => (
                            <div key={item.id} className="flex justify-between">
                              <div>
                                <p className="text-foreground">{item.product.name}</p>
                                <p className="text-muted-foreground text-sm">
                                  {item.quantity} × {item.unitPrice.toLocaleString("tr-TR")} ₺
                                </p>
                              </div>
                              <span className="text-foreground font-bold">
                                {(item.quantity * item.unitPrice).toLocaleString("tr-TR")} ₺
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </TabsContent>

            {/* SECURITY TAB (2FA UI only) */}
            <TabsContent value="security" className="space-y-6">
              <Card className="bg-card/70 backdrop-blur-sm border-border rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2"><Shield className="w-4 h-4" /> İki Aşamalı Doğrulama (2FA)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Hesabını daha güvenli hale getirmek için 2FA kullan. Bu görünüm demo amaçlıdır; işlem yapılmaz.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border p-4">
                      <div className="text-sm text-muted-foreground mb-2">Authenticator Uygulaması</div>
                      <div className="aspect-square w-40 bg-muted rounded-lg mb-3" aria-label="QR placeholder" />
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="default" aria-label="2FA'yı etkinleştir" disabled>Etkinleştir</Button>
                        <Button size="sm" variant="outline" aria-label="2FA'yı devre dışı bırak" disabled>Devre Dışı Bırak</Button>
                      </div>
                    </div>
                    <div className="rounded-xl border border-border p-4">
                      <div className="text-sm text-muted-foreground mb-2">Yedek Kodlar</div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {Array.from({ length: 6 }).map((_, i) => (
                          <li key={i} className="font-mono">••••-••••-••{i}</li>
                        ))}
                      </ul>
                      <Button size="sm" className="mt-3" aria-label="Yedek kodları yenile" disabled>
                        <RefreshCw className="w-4 h-4 mr-2" /> Yenile
                      </Button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <div className="text-sm text-muted-foreground mb-2">Güvenilir Cihazlar</div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><Smartphone className="w-4 h-4" /> iPhone 14 Pro • İstanbul • Son kullanım: 2 gün önce</div>
                      <Button size="sm" variant="outline" disabled>Oturumu Kapat</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>


    </div>
  );
}
