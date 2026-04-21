import { Truck, Package, MapPin, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

export default function ShippingPage() {
  const shippingSteps = [
    {
      icon: CheckCircle,
      title: "Sipariş Onayı",
      description: "Siparişiniz onaylandıktan sonra hazırlık sürecine alınır.",
    },
    {
      icon: Package,
      title: "Paketleme",
      description: "Ürünleriniz özenle paketlenir ve kargoya hazır hale getirilir.",
    },
    {
      icon: Truck,
      title: "Kargoya Teslim",
      description: "Paketiniz kargo firmasına teslim edilir ve yola çıkar.",
    },
    {
      icon: MapPin,
      title: "Teslimat",
      description: "Ürününüz adresinize güvenle teslim edilir.",
    },
  ];

  const cargoCompanies = [
    { name: "Aras Kargo", time: "1-3 iş günü" },
    { name: "Yurtiçi Kargo", time: "1-3 iş günü" },
    { name: "MNG Kargo", time: "1-3 iş günü" },
    { name: "PTT Kargo", time: "2-4 iş günü" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kargo Bilgisi
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Siparişleriniz hızlı ve güvenli bir şekilde adresinize ulaşır.
          </p>
        </div>

        {/* Free Shipping Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg p-8 text-white text-center mb-12">
          <Truck className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Ücretsiz Kargo</h2>
          <p className="text-xl">150 TL ve üzeri tüm siparişlerde!</p>
        </div>

        {/* Shipping Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Kargo Süreci
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingSteps.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <div className="text-amber-600 font-bold mb-2">Adım {index + 1}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cargo Companies */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Kargo Firmaları
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cargoCompanies.map((company, index) => (
              <Card key={index}>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{company.name}</h3>
                    <p className="text-sm text-gray-600">Teslimat: {company.time}</p>
                  </div>
                  <Truck className="w-8 h-8 text-amber-600" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Shipping Info */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-amber-600" />
                Teslimat Süreleri
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Standart Teslimat</h4>
                <p className="text-gray-600">
                  Siparişiniz onaylandıktan sonra 1-2 iş günü içinde kargoya verilir. 
                  Kargo teslimat süresi bölgenize göre 1-3 iş günü arasında değişir.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Aynı Gün Kargo</h4>
                <p className="text-gray-600">
                  İstanbul içi siparişlerde, saat 14:00'e kadar verilen siparişler 
                  aynı gün kargoya verilir. (Sadece stokta olan ürünler için geçerlidir)
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Hafta Sonu Teslimatı</h4>
                <p className="text-gray-600">
                  Cumartesi günleri de teslimat yapılmaktadır. Pazar günleri teslimat yoktur.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-6 h-6 text-amber-600" />
                Kargo Ücretleri
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-semibold">
                  ✓ 150 TL ve üzeri siparişlerde kargo ÜCRETSİZ
                </p>
              </div>
              <div>
                <p className="text-gray-600">
                  150 TL altı siparişlerde kargo ücreti: <strong>29,90 TL</strong>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  * Kargo ücreti sepet tutarına eklenir ve ödeme sırasında görüntülenir.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-6 h-6 text-amber-600" />
                Teslimat Bölgeleri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Türkiye'nin tüm illerine teslimat yapıyoruz. Bazı uzak bölgelerde 
                teslimat süresi 1-2 gün daha uzayabilir.
              </p>
              <div className="bg-amber-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Not:</strong> Adres bilgilerinizin eksiksiz ve doğru olduğundan 
                  emin olun. Yanlış adres nedeniyle oluşan gecikmelerden sorumlu değiliz.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Kargo Takibi</h3>
            <p className="text-gray-600 mb-4">
              Siparişiniz kargoya verildikten sonra size e-posta ile kargo takip numarası 
              gönderilir. Bu numara ile kargo firmasının web sitesinden veya mobil 
              uygulamasından paketinizi takip edebilirsiniz.
            </p>
            <p className="text-gray-600">
              Ayrıca hesabınıza giriş yaparak{" "}
              <a href="/profile" className="text-amber-600 hover:underline font-medium">
                Siparişlerim
              </a>{" "}
              bölümünden de takip edebilirsiniz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
