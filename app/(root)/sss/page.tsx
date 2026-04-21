"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";

export default function SSSPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "Sipariş ve Teslimat",
      questions: [
        {
          q: "Siparişim ne zaman kargoya verilir?",
          a: "Siparişiniz onaylandıktan sonra 1-2 iş günü içinde kargoya verilir. Stokta olmayan ürünler için bu süre 3-5 iş günü olabilir.",
        },
        {
          q: "Kargo ücreti ne kadardır?",
          a: "150 TL ve üzeri alışverişlerinizde kargo ücretsizdir. 150 TL altı siparişlerde kargo ücreti 29,90 TL'dir.",
        },
        {
          q: "Siparişimi nasıl takip edebilirim?",
          a: "Hesabınıza giriş yaparak 'Siparişlerim' bölümünden siparişinizin durumunu ve kargo takip numarasını görebilirsiniz.",
        },
        {
          q: "Hangi kargo firması ile çalışıyorsunuz?",
          a: "Aras Kargo, Yurtiçi Kargo ve MNG Kargo ile çalışmaktayız. Kargo firması siparişinizin ağırlığına ve bölgenize göre otomatik olarak belirlenir.",
        },
      ],
    },
    {
      category: "İade ve Değişim",
      questions: [
        {
          q: "İade sürem ne kadar?",
          a: "Ürünü teslim aldıktan sonra 14 gün içinde iade edebilirsiniz. Ürün kullanılmamış ve orijinal ambalajında olmalıdır.",
        },
        {
          q: "İade işlemi nasıl yapılır?",
          a: "Hesabınıza giriş yaparak 'Siparişlerim' bölümünden iade talebinde bulunabilirsiniz. Kargo ücreti tarafımızca karşılanır.",
        },
        {
          q: "İade bedelim ne zaman hesabıma geçer?",
          a: "İade edilen ürün depomıza ulaştıktan ve kontrol edildikten sonra 3-5 iş günü içinde ödeme yönteminize iade edilir.",
        },
        {
          q: "Değişim yapabilir miyim?",
          a: "Evet, ürününüzü farklı bir ürün ile değiştirebilirsiniz. İade işlemi başlattıktan sonra yeni siparişinizi verebilirsiniz.",
        },
      ],
    },
    {
      category: "Ödeme",
      questions: [
        {
          q: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
          a: "Kredi kartı, banka kartı, havale/EFT ve kapıda ödeme seçeneklerini kullanabilirsiniz.",
        },
        {
          q: "Taksit seçenekleri var mı?",
          a: "Evet, tüm kredi kartlarına 3, 6, 9 ve 12 taksit imkanı sunuyoruz. Bazı bankalara özel kampanyalarımız da bulunmaktadır.",
        },
        {
          q: "Ödeme güvenli mi?",
          a: "Evet, tüm ödemeler 256-bit SSL sertifikası ile şifrelenir. Kredi kartı bilgileriniz kesinlikle saklanmaz.",
        },
        {
          q: "Fatura nasıl alınır?",
          a: "E-faturanız siparişiniz kargoya verildikten sonra e-posta adresinize gönderilir. Ayrıca hesabınızdan da indirebilirsiniz.",
        },
      ],
    },
    {
      category: "Hesap ve Üyelik",
      questions: [
        {
          q: "Üye olmadan alışveriş yapabilir miyim?",
          a: "Hayır, güvenliğiniz ve sipariş takibi için üye olmanız gerekmektedir. Üyelik işlemi çok hızlı ve ücretsizdir.",
        },
        {
          q: "Şifremi unuttum, ne yapmalıyım?",
          a: "Giriş sayfasında 'Şifremi Unuttum' linkine tıklayarak e-posta adresinize şifre sıfırlama linki gönderebilirsiniz.",
        },
        {
          q: "Hesap bilgilerimi nasıl güncellerim?",
          a: "Hesabınıza giriş yaparak 'Hesap Ayarları' bölümünden tüm bilgilerinizi güncelleyebilirsiniz.",
        },
        {
          q: "Hesabımı silebilir miyim?",
          a: "Evet, hesap ayarlarından hesabınızı kalıcı olarak silebilirsiniz. Bu işlem geri alınamaz.",
        },
      ],
    },
    {
      category: "Ürün ve Garanti",
      questions: [
        {
          q: "Ürünler orijinal mi?",
          a: "Evet, sattığımız tüm ürünler %100 orijinal ve yetkili distribütörlerden temin edilmektedir.",
        },
        {
          q: "Garanti süresi ne kadar?",
          a: "Ürünlere göre değişmekle birlikte genellikle 2 yıl resmi distribütör garantisi sunulmaktadır.",
        },
        {
          q: "Garanti kapsamı nedir?",
          a: "Üretim hatalarından kaynaklanan arızalar garanti kapsamındadır. Kullanıcı hatası, düşürme, ıslanma gibi durumlar kapsam dışıdır.",
        },
        {
          q: "Stokta olmayan ürünü sipariş edebilir miyim?",
          a: "Stokta olmayan ürünler için 'Gelince Haber Ver' özelliğini kullanabilirsiniz. Ürün stoğa girdiğinde size e-posta ile bildirim göndeririz.",
        },
      ],
    },
  ];

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let questionIndex = 0;

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sıkça Sorulan Sorular
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Aklınıza takılan soruların cevaplarını burada bulabilirsiniz.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto space-y-8">
          {faqs.map((category, catIndex) => (
            <div key={catIndex}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-8 bg-amber-600 rounded"></span>
                {category.category}
              </h2>
              <div className="space-y-3">
                {category.questions.map((faq) => {
                  const currentIndex = questionIndex++;
                  const isOpen = openIndex === currentIndex;
                  
                  return (
                    <Card
                      key={currentIndex}
                      className="cursor-pointer hover:shadow-md transition-all"
                      onClick={() => toggleQuestion(currentIndex)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-semibold text-gray-900 flex-1">
                            {faq.q}
                          </h3>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-amber-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </div>
                        {isOpen && (
                          <p className="text-gray-600 mt-3 leading-relaxed">
                            {faq.a}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="max-w-4xl mx-auto mt-12 bg-amber-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Sorunuz cevap bulamadınız mı?
          </h3>
          <p className="text-gray-600 mb-6">
            Müşteri hizmetlerimiz size yardımcı olmak için burada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-all font-medium"
            >
              Bize Ulaşın
            </a>
            <a
              href="tel:+902125550123"
              className="inline-flex items-center justify-center px-6 py-3 border border-amber-600 text-amber-600 rounded-md hover:bg-amber-50 transition-all font-medium"
            >
              +90 (212) 555 0123
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
