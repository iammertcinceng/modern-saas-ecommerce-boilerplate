import { BarChart3, TrendingUp, Users, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

export default function AnalyticsPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tight text-foreground uppercase italic">Veri Analizi</h1>
        <p className="text-muted-foreground">Sistem performansını ve büyüme metriklerini gerçek zamanlı takip edin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <StatsCard title="Aktif Kullanıcılar" value="12,482" change="+12%" icon={Users} />
         <StatsCard title="Aylık Ciro" value="$42,000" change="+8.2%" icon={TrendingUp} />
         <StatsCard title="API Çağrıları" value="1.2M" change="+24%" icon={Activity} />
         <StatsCard title="Dönüşüm Oranı" value="3.2%" change="+0.4%" icon={BarChart3} />
      </div>

      <Card className="bg-card/50 backdrop-blur-xl border-border rounded-[2.5rem] p-8 min-h-[400px] flex items-center justify-center border-dashed border-2">
        <div className="text-center space-y-4">
           <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
             <BarChart3 className="w-10 h-10 text-primary" />
           </div>
           <h2 className="text-2xl font-bold">Grafikler Hazırlanıyor</h2>
           <p className="text-muted-foreground max-w-xs mx-auto">Veritabanı bağlantısı kurulduğunda burada detaylı ısı haritaları ve büyüme grafikleri belirecektir.</p>
        </div>
      </Card>
    </div>
  );
}

function StatsCard({ title, value, change, icon: Icon }: any) {
  return (
    <Card className="border-border bg-card/50 hover:bg-card transition-all rounded-3xl overflow-hidden shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-primary/10 rounded-xl">
             <Icon className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">{change}</span>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-black">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
