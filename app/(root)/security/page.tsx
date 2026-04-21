import { Shield, Lock, Eye, ShieldCheck, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tight text-foreground uppercase italic">Güvenlik Merkezi</h1>
        <p className="text-muted-foreground">Kurumsal düzeyde koruma ve erişim kontrolü katmanları.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <SecurityFeature 
          icon={ShieldCheck} 
          title="RBAC Kontrolü" 
          description="Role-Based Access Control ile kullanıcı yetkilerini detaylıca yönetin." 
          status="Aktif"
        />
        <SecurityFeature 
          icon={Lock} 
          title="Uçtan Uca Şifreleme" 
          description="Tüm veriler dinlenme ve seyahat halinde 256-bit AES ile korunur." 
          status="Hazır"
        />
        <SecurityFeature 
          icon={Eye} 
          title="Sistem İzleme" 
          description="Her işlem loglanır ve anormal aktiviteler anında raporlanır." 
          status="Gözlemde"
        />
      </div>

      <div className="bg-destructive/5 border border-destructive/20 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-8">
         <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center shrink-0">
             <AlertCircle className="w-10 h-10 text-destructive" />
         </div>
         <div className="space-y-2">
            <h3 className="text-xl font-bold text-destructive">Kritik Yapılandırma Eksikliği</h3>
            <p className="text-muted-foreground">Veritabanı bağlantısı kurulmadığı için kimlik doğrulama servisleri demo modunda çalışmaktadır. Üretim bandına geçmeden önce bağlantıyı tamamlayın.</p>
         </div>
      </div>
    </div>
  );
}

function SecurityFeature({ icon: Icon, title, description, status }: any) {
  return (
    <Card className="border-border bg-card/50 rounded-3xl p-6 space-y-4">
      <div className="flex items-center justify-between">
         <div className="p-3 bg-primary/10 rounded-2xl">
           <Icon className="w-6 h-6 text-primary" />
         </div>
         <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">{status}</span>
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  );
}
