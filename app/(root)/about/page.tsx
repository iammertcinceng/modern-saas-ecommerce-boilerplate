import { Cpu, Shield, Globe, Zap } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";

export default function AboutPage() {
  const stats = [
    { icon: Zap, label: "Deployment Speed", value: "< 5 Min" },
    { icon: Globe, label: "Global Nodes", value: "200+" },
    { icon: Shield, label: "Security Level", value: "Military" },
    { icon: Cpu, label: "System Uptime", value: "%99.99" },
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase italic tracking-tighter">
            Hakkımızda
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Gelecek nesil Enterprise SaaS Boilerplate ile projelerinizi sıfırdan zirveye taşıyoruz. 
            Güvenlik, ölçeklenebilirlik ve yüksek performans ilkelerimizle modern webin standartlarını belirliyoruz.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-xl transition-all rounded-3xl border-border bg-card/50">
              <CardContent className="pt-6">
                <stat.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-3xl font-black text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-bold text-sm uppercase tracking-wider">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-black text-foreground uppercase italic underline decoration-primary decoration-4 underline-offset-8">Vizyonumuz</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu boilerplate, geliştiricilerin monoton kurulum süreçlerini atlayarak doğrudan iş mantığına odaklanmalarını sağlamak için tasarlanmıştır. 
              Modern yazılım mimarisinin en iyi uygulamalarını (Best Practices) bir araya getirerek, her boyuttaki girişimin kurumsal düzeyde (Enterprise-grade) 
              bir başlangıç yapmasını sağlıyoruz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-card/50 border border-border rounded-[2rem] space-y-4">
              <h3 className="text-xl font-bold">Yüksek Güvenlik</h3>
              <p className="text-sm text-muted-foreground">JWT bazlı yetkilendirme, RBAC (Role Based Access Control) ve SQL Injection koruması en temel seviyede bile varsayılan olarak gelir.</p>
            </div>
            <div className="p-8 bg-card/50 border border-border rounded-[2rem] space-y-4">
              <h3 className="text-xl font-bold">Sonsuz Ölçek</h3>
              <p className="text-sm text-muted-foreground">Prisma ve PostgreSQL tabanlı veritabanı mimarisi, milyonlarca veriyi performans kaybı yaşamadan yönetmeniz için optimize edilmiştir.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
