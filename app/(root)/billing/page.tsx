import { CreditCard, Receipt, Wallet, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";

export default function BillingPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tight text-foreground uppercase italic">Ödeme ve Faturalama</h1>
        <p className="text-muted-foreground">Aboneliklerinizi yönetin ve fatura geçmişinizi görüntüleyin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <Card className="rounded-[2.5rem] bg-slate-900 text-white p-8 overflow-hidden relative border-0 shadow-2xl">
              <div className="relative z-10 space-y-8">
                 <div className="flex justify-between items-start">
                    <div className="space-y-1">
                       <p className="text-slate-400 text-sm font-medium">Güncel Plan</p>
                       <h2 className="text-3xl font-black italic">PRO ENTERPRISE</h2>
                    </div>
                    <div className="bg-primary px-4 py-1 rounded-full text-[10px] font-black tracking-tighter">Yıllık Ödeme</div>
                 </div>
                 <div className="flex items-end gap-2">
                    <span className="text-5xl font-black">$499</span>
                    <span className="text-slate-400 mb-2">/aylık</span>
                 </div>
                 <div className="flex gap-4">
                    <Button className="bg-white text-black hover:bg-slate-200 rounded-xl font-bold">Planı Yükselt</Button>
                    <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800 rounded-xl font-bold">İptal Et</Button>
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
           </Card>

           <div className="space-y-4">
              <h3 className="font-bold text-lg">Son İşlemler</h3>
              <TransactionItem title="Pro Abonelik - Nisan 2024" date="12 Nis 2024" amount="-$499.00" status="Başarılı" />
              <TransactionItem title="Extra API Limit Paketi" date="05 Nis 2024" amount="-$50.00" status="Başarılı" />
              <TransactionItem title="Pro Abonelik - Mart 2024" date="12 Mar 2024" amount="-$499.00" status="Başarılı" />
           </div>
        </div>

        <div className="space-y-6">
           <Card className="rounded-3xl p-6 border-border bg-card/50">
              <CardHeader className="px-0 pt-0">
                 <CardTitle className="text-md flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-primary" /> Ödeme Yöntemi
                 </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0 space-y-4">
                 <div className="flex items-center gap-4 p-4 border border-border rounded-2xl">
                    <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center font-bold text-[8px]">VISA</div>
                    <div className="flex-1">
                       <p className="text-xs font-bold">**** **** **** 4242</p>
                       <p className="text-[10px] text-muted-foreground">04 / 2026</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[10px]">Düzenle</Button>
                 </div>
                 <Button variant="outline" className="w-full rounded-xl border-dashed">Kart Ekle</Button>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}

function TransactionItem({ title, date, amount, status }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-card/30 border border-border rounded-2xl hover:bg-card/50 transition-all">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
             <Receipt className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
             <p className="text-sm font-bold">{title}</p>
             <p className="text-[10px] text-muted-foreground">{date}</p>
          </div>
       </div>
       <div className="text-right">
          <p className="text-sm font-black">{amount}</p>
          <p className="text-[10px] text-emerald-500 font-bold">{status}</p>
       </div>
    </div>
  );
}
