import { LayoutDashboard, Users, Zap, Bell, Plus, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-2">
           <h1 className="text-3xl font-black italic uppercase tracking-tighter">Hoş Geldiniz, Mert</h1>
           <p className="text-slate-400 font-medium tracking-wide">İşte bugünün özeti ve bekleyen görevler.</p>
        </div>
        <div className="flex gap-3 relative z-10">
           <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold flex gap-2">
              <Plus className="w-4 h-4" /> Yeni Proje
           </Button>
           <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800 rounded-xl font-bold">
              <Settings className="w-4 h-4" /> Ayarlar
           </Button>
        </div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full translate-y-1/2"></div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Activity */}
         <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <DashboardStat title="Sistem Sağlığı" value="%99.9" detail="Tüm servisler aktif" icon={Zap} />
               <DashboardStat title="Bildirimler" value="3 Yeni" detail="2 kritik uyarı" icon={Bell} />
            </div>

            <Card className="rounded-[2.5rem] border-border bg-card/50 overflow-hidden">
               <CardHeader className="border-b border-border bg-muted/20">
                  <CardTitle className="text-lg flex items-center gap-2">
                     <LayoutDashboard className="w-4 h-4 text-primary" /> Son Aktiviteler
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-0">
                  <div className="divide-y divide-border">
                     <ActivityItem user="Ahmet Y." action="Yeni bir API key oluşturdu" time="2 dk önce" />
                     <ActivityItem user="Sistem" action="Güvenlik taraması tamamlandı" time="15 dk önce" />
                     <ActivityItem user="Mert C." action="Fatura bilgilerini güncelledi" time="45 dk önce" />
                     <ActivityItem user="Sistem" action="Yedekleme dosyaları oluşturuldu" time="2 sa önce" />
                  </div>
               </CardContent>
            </Card>
         </div>

         {/* Sidebar Stats */}
         <div className="space-y-8">
            <Card className="rounded-[2rem] border-border bg-card/50 p-6 space-y-6">
               <h3 className="font-bold">Hızlı Erişim</h3>
               <div className="grid grid-cols-1 gap-3">
                  <QuickLink label="Dokümantasyonu Oku" />
                  <QuickLink label="Topluluk Forumu" />
                  <QuickLink label="Destek Talepleri" />
                  <QuickLink label="API Referansı" />
               </div>
            </Card>

            <Card className="rounded-[2rem] border-primary/20 bg-primary/5 p-6 space-y-4">
               <div className="p-3 bg-primary/10 rounded-xl w-fit">
                  <Users className="w-6 h-6 text-primary" />
               </div>
               <h3 className="font-bold">Ekiplerinizi Yönetin</h3>
               <p className="text-xs text-muted-foreground leading-relaxed">Ekibinizde henüz kimse yok. Arkadaşlarınızı davet ederek birlikte çalışmaya başlayın.</p>
               <Button variant="link" className="p-0 text-primary font-bold h-auto">Arkadaşlarını Davet Et →</Button>
            </Card>
         </div>
      </div>
    </div>
  );
}

function DashboardStat({ title, value, detail, icon: Icon }: any) {
  return (
    <Card className="border-border bg-card/40 rounded-3xl p-6 hover:shadow-md transition-all">
       <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
             <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
             <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</p>
             <p className="text-2xl font-black">{value}</p>
             <p className="text-[10px] text-primary/60 font-medium">{detail}</p>
          </div>
       </div>
    </Card>
  );
}

function ActivityItem({ user, action, time }: any) {
  return (
    <div className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
       <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
          <div>
             <p className="text-sm font-bold">{user}</p>
             <p className="text-xs text-muted-foreground">{action}</p>
          </div>
       </div>
       <span className="text-[10px] text-muted-foreground font-medium">{time}</span>
    </div>
  );
}

function QuickLink({ label }: { label: string }) {
  return (
    <button className="w-full text-left p-3 rounded-xl hover:bg-muted font-medium text-sm transition-colors border border-transparent hover:border-border">
       {label}
    </button>
  );
}
