"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, User } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
// import { Sidebar } from "@/app/components/layout/Sidebar";
import { toast } from "sonner";

export default function Page() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  // const handleLogin = async (e: React.FormEvent) => {
    //   e.preventDefault();
  //   setIsLoading(true);

  //   try {
  //     const result = await signIn("credentials", {
  //       email: loginEmail,
  //       password: loginPassword,
  //       redirect: false,
  //     });

  //     if (result?.error) {
  //       toast.error(result.error);
  //     } else {
  //       toast.success("Giriş başarılı!");
        
  //       // Check if there's a guest cart to merge
  //       const guestCart = localStorage.getItem('guestCart');
  //       if (guestCart) {
  //         try {
  //           const response = await fetch('/api/cart/merge', {
  //             method: 'POST',
  //             headers: { 'Content-Type': 'application/json' },
  //             body: JSON.stringify({ guestCart: JSON.parse(guestCart) }),
  //           });

  //           if (response.ok) {
  //             localStorage.removeItem('guestCart');
  //             toast.success("Sepetiniz birleştirildi!");
  //             window.dispatchEvent(new Event('cartUpdated'));
  //           }
  //         } catch (error) {
  //           console.error("Failed to merge cart:", error);
  //         }
  //       }

  //       // Check if redirected from cart
  //       const from = searchParams.get('from');
  //       if (from === 'cart') {
  //         router.push('/cart');
  //       } else {
  //         router.push('/');
  //       }
  //       router.refresh();
  //     }
  //   } catch (error) {
  //     toast.error("Bir hata oluştu");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const result = await signIn("credentials", {
      email: loginEmail,
      password: loginPassword,
      redirect: false,
    });

    if (result?.error) {
      // 🛡️ Teknik hataları (Prisma, DB vb.) gizle ve kullanıcı dostu mesaj göster
      const isTechnicalError = result.error.includes("Prisma") || result.error.includes("DATABASE_URL") || result.error.includes("invocation");
      const friendlyMessage = isTechnicalError 
        ? "Sistem şu an yapılandırma aşamasında. Lütfen daha sonra tekrar deneyin." 
        : result.error;
        
      toast.error(friendlyMessage);
      return;
    }

    toast.success("Giriş başarılı!");

    // 🛒 Guest cart birleştirme
    const guestCart = localStorage.getItem("guestCart");
    if (guestCart) {
      try {
        const response = await fetch("/api/cart/merge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ guestCart: JSON.parse(guestCart) }),
        });

        if (response.ok) {
          localStorage.removeItem("guestCart");
          toast.success("Sepetiniz birleştirildi!");
          window.dispatchEvent(new Event("cartUpdated"));
        }
      } catch (error) {
        console.error("Failed to merge cart:", error);
      }
    }

    // 🧭 URL parametresi yerine window.location.search kullanımı
    const params = new URLSearchParams(window.location.search);
    const from = params.get("from");

    if (from === "cart") {
      router.push("/cart");
    } else {
      router.push("/");
    }

    router.refresh();
  } catch (error) {
    console.error(error);
    toast.error("Bir hata oluştu");
  } finally {
    setIsLoading(false);
  }
};

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: registerName,
          email: registerEmail,
          password: registerPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Kayıt başarısız");
        return;
      }

      toast.success("Kayıt başarılı! Giriş yapabilirsiniz.");
      setRegisterName("");
      setRegisterEmail("");
      setRegisterPassword("");
    } catch (error) {
      toast.error("Bir hata oluştu");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden">
      {/* Sidebar */}
      {/* <Sidebar isOpen={true} /> */}

      <div className="relative z-10 w-full max-w-xl pl-[220px]">
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid grid-cols-2 mb-8 bg-slate-800/50 backdrop-blur-sm border border-white/10">
            <TabsTrigger 
              value="login" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
            >
              Giriş Yap
            </TabsTrigger>
            <TabsTrigger 
              value="register" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
            >
              Kayıt Ol
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="bg-slate-800/50 backdrop-blur-xl border-white/10 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Giriş Yap</CardTitle>
                <CardDescription className="text-gray-400">Hesabınıza giriş yapın ve alışverişe başlayın</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-gray-300">E-posta</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input 
                        id="login-email"
                        type="email" 
                        placeholder="ornek@email.com"
                        value={loginEmail} 
                        onChange={(e) => setLoginEmail(e.target.value)}
                        disabled={isLoading}
                        required
                        className="pl-10 bg-slate-700/50 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-gray-300">Şifre</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input 
                        id="login-password"
                        type="password" 
                        placeholder="••••••••"
                        value={loginPassword} 
                        onChange={(e) => setLoginPassword(e.target.value)}
                        disabled={isLoading}
                        required
                        className="pl-10 bg-slate-700/50 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 transition-all" 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 transition-all hover:shadow-lg hover:scale-105 disabled:opacity-50"
                  >
                    {isLoading ? "Giriş yapılıyor..." : "Giriş Yap"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card className="bg-slate-800/50 backdrop-blur-xl border-white/10 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Kayıt Ol</CardTitle>
                <CardDescription className="text-gray-400">Yeni hesap oluşturun ve avantajlardan yararlanın</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="text-gray-300">Ad Soyad</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input 
                        id="register-name"
                        type="text" 
                        placeholder="Ad Soyad"
                        value={registerName} 
                        onChange={(e) => setRegisterName(e.target.value)}
                        disabled={isLoading}
                        required
                        className="pl-10 bg-slate-700/50 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-gray-300">E-posta</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input 
                        id="register-email"
                        type="email" 
                        placeholder="ornek@email.com"
                        value={registerEmail} 
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        disabled={isLoading}
                        required
                        className="pl-10 bg-slate-700/50 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-gray-300">Şifre</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input 
                        id="register-password"
                        type="password" 
                        placeholder="••••••••"
                        value={registerPassword} 
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        disabled={isLoading}
                        required
                        minLength={6}
                        className="pl-10 bg-slate-700/50 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-purple-500 transition-all" 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 transition-all hover:shadow-lg hover:scale-105 disabled:opacity-50"
                  >
                    {isLoading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
