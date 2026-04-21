import { RefreshCw, Package, CreditCard, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { PolicySection } from "@/app/components/common/PolicySection";

export default function ReturnPolicyPage() {
  const returnSteps = [
    {
      icon: Package,
      title: "İade Talebi",
      description: "Hesabınızdan iade talebinde bulunun",
    },
    {
      icon: RefreshCw,
      title: "Ürün İadesi",
      description: "Ürünü kargo ile bize gönderin",
    },
    {
      icon: CheckCircle,
      title: "Kontrol",
      description: "Ürün depomuzda kontrol edilir",
    },
    {
      icon: CreditCard,
      title: "Para İadesi",
      description: "Ödemeniz hesabınıza iade edilir",
    },
  ];

  const policySections = [
    {
      icon: CheckCircle,
      title: "İade Edilebilir Ürünler",
      items: [
        "Kullanılmamış ve orijinal ambalajında olan ürünler",
        "Etiketleri ve aksesuarları eksiksiz olan ürünler",
        "Fatura ve sevk irsaliyesi ile birlikte gönderilen ürünler",
        "14 gün içinde iade edilen ürünler",
      ],
    },
    {
      icon: AlertCircle,
      title: "İade Edilemeyen Ürünler",
      items: [
        "Hijyen kuralları gereği açılmış kozmetik ve kişisel bakım ürünleri",
        "Kullanılmış veya hasarlı ürünler",
        "Ambalajı açılmış yazılım ve dijital ürünler",
        "Özel olarak hazırlanmış veya kişiselleştirilmiş ürünler",
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            İade Koşulları
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            14 gün içinde koşulsuz iade hakkınız bulunmaktadır.
          </p>
        </div>

        {/* 14 Days Banner */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-8 text-white text-center mb-12">
          <RefreshCw className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">14 Gün İade Garantisi</h2>
          <p className="text-xl">Ürünü beğenmediyseniz kolayca iade edebilirsiniz!</p>
        </div>

        {/* Return Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            İade Süreci
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {returnSteps.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-green-600 font-bold mb-2">Adım {index + 1}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Return/Non-Return Products */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {policySections.map((section, index) => (
            <PolicySection
              key={index}
              icon={section.icon}
              title={section.title}
              items={section.items}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-amber-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              Önemli Notlar
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>• İade kargo ücreti tarafımızca karşılanır.</li>
              <li>• Ürün hasarlı veya eksik gelirse lütfen kargo görevlisinin önünde tutanak tutun.</li>
              <li>• İade sürecinde herhangi bir sorun yaşarsanız müşteri hizmetlerimizle iletişime geçin.</li>
              <li>• Kampanyalı ürünlerde hediye verildiyse, hediye de iade edilmelidir.</li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <h3 className="font-semibold text-gray-900 mb-3">Yardıma mı ihtiyacınız var?</h3>
            <p className="text-gray-600 mb-4">
              İade işlemi hakkında sorularınız için müşteri hizmetlerimizle iletişime geçebilirsiniz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-all font-medium"
              >
                Bize Ulaşın
              </a>
              <a
                href="/sss"
                className="inline-flex items-center justify-center px-6 py-3 border border-amber-600 text-amber-600 rounded-md hover:bg-amber-50 transition-all font-medium"
              >
                SSS
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
