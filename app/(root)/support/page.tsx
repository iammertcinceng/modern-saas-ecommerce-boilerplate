import { LifeBuoy, MessageSquare, Book, Hash, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";

export default function SupportPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-black tracking-tighter text-foreground uppercase italic">Mühendislik Desteği</h1>
        <p className="text-muted-foreground text-lg">Teknik bir sorun mu yaşıyorsunuz? Global ekibimiz size yardımcı olmak için hazır.</p>
        <div className="flex justify-center gap-4">
           <Button className="rounded-full px-8 h-12 font-bold shadow-lg shadow-primary/20">Destek Bileti Aç</Button>
           <Button variant="outline" className="rounded-full px-8 h-12 font-bold border-2">Canlı Sohbet</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         <SupportCard 
           icon={Book} 
           title="Dokümantasyon" 
           description="API entegrasyonu ve SDK kullanımları hakkında her şeyi içeren rehberimiz." 
           linkText="Belgelere Git"
         />
         <SupportCard 
           icon={Hash} 
           title="Topluluk Forumu" 
           description="Diğer mühendislerle fikir alışverişinde bulunun ve çözümleri paylaşın." 
           linkText="Foruma Katıl"
         />
         <SupportCard 
           icon={Mail} 
           title="E-posta Desteği" 
           description="Acil olmayan teknik sorularınız için mertcin0@outlook.com adresine yazın." 
           linkText="E-posta Gönder"
         />
      </div>

      <Card className="rounded-[3rem] border-2 border-primary/20 bg-primary/5 p-12 text-center space-y-6">
         <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto rotate-3">
             <MessageSquare className="w-8 h-8 text-white" />
         </div>
         <h2 className="text-3xl font-black italic">Hala çözüm bulamadınız mı?</h2>
         <p className="text-muted-foreground max-w-md mx-auto">7/24 aktif olan teknik ekibimiz ortalama 15 dakika içinde taleplerinizi yanıtlamaktadır.</p>
         <Button variant="link" className="text-primary font-bold text-lg">Sıkça Sorulan Sorular →</Button>
      </Card>
    </div>
  );
}

function SupportCard({ icon: Icon, title, description, linkText }: any) {
  return (
    <Card className="border-border bg-card/40 hover:bg-card hover:translate-y-[-4px] transition-all rounded-[2rem] p-8 space-y-6 border-b-4 border-b-primary/30">
       <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
       </div>
       <div className="space-y-2">
          <h3 className="font-bold text-xl">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
       </div>
       <Button variant="ghost" className="p-0 text-primary font-bold hover:bg-transparent">{linkText} →</Button>
    </Card>
  );
}
