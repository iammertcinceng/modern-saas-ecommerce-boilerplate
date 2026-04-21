"use client";

import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Activity, 
  Layers, 
  Code, 
  Globe, 
  ArrowRight,
  CheckCircle2,
  Lock,
  Cpu
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import { Sphere3D } from "@/app/components/ui/Sphere3D";

export default function Page() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-accent/20 blur-[100px] rounded-full animate-pulse" />
      </div>

      <main className="relative z-10 container mx-auto px-4 pt-20 pb-32">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
          >
            <Zap size={16} />
            <span>v2.0: Now with AI-Powered Insights</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-tight"
          >
            The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Enterprise SaaS</span> Core
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            A battle-tested production-ready boilerplate for ambitious teams. 
            Scale from MVP to Enterprise with built-in auth, multitenancy, and security.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold group" onClick={() => router.push("/docs")}>
              Get Started <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-semibold" onClick={() => router.push("/demo")}>
              View Demo
            </Button>
          </motion.div>
        </section>

        {/* Visual Engine Section */}
        <section className="mt-16 flex justify-center">
            <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <Sphere3D pulse={true} />
            </div>
        </section>

        {/* Trusted By / Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-24 text-center border-y border-border py-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">Trusted by industry leaders worldwide</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
             <div className="flex items-center justify-center font-bold text-2xl">TECHCORP</div>
             <div className="flex items-center justify-center font-bold text-2xl">AVALON</div>
             <div className="flex items-center justify-center font-bold text-2xl">VORTEX</div>
             <div className="flex items-center justify-center font-bold text-2xl">NEXUS</div>
          </div>
        </motion.div>

        {/* Features Section */}
        <section className="mt-32">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Engineered for Performance</h2>
            <p className="text-muted-foreground">Every component is optimized for speed, security, and developer experience.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "RBAC Security",
                desc: "Robust Role-Based Access Control out of the box with multi-tenant support.",
                icon: Shield,
                color: "text-orange-600"
              },
              {
                title: "Advanced Analytics",
                desc: "Real-time insights and usage metrics built directly into your dashboard.",
                icon: Activity,
                color: "text-amber-500"
              },
              {
                title: "API-First Design",
                desc: "Fully typed API endpoints with automatic documentation and SDK generation.",
                icon: Code,
                color: "text-orange-500"
              },
              {
                title: "Global Edge",
                desc: "Deploy anywhere with edge-optimized middleware and global CDN delivery.",
                icon: Globe,
                color: "text-orange-400"
              },
              {
                title: "Infinite Scale",
                desc: "Optimized database architecture that handles growth without breaking a sweat.",
                icon: Layers,
                color: "text-amber-600"
              },
              {
                title: "Enterprise Core",
                desc: "Pre-integrated billing, logging, and audit trails for compliance.",
                icon: Cpu,
                color: "text-orange-700"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="group p-8 rounded-3xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5"
              >
                <div className={`w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Call to Action */}
        <section className="mt-32">
          <div className="relative rounded-[3rem] overflow-hidden bg-foreground text-background p-12 md:p-24 text-center">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent pointer-events-none" />
             <div className="relative z-10 space-y-8">
               <h2 className="text-4xl md:text-5xl font-bold">Ready to launch your enterprise?</h2>
               <p className="text-background/70 max-w-xl mx-auto">Join hundreds of developers building the future of SaaS on our platform.</p>
               <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" variant="outline" className="bg-transparent border-background/20 text-background hover:bg-background hover:text-foreground">
                    Get Started Free
                  </Button>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground border-none">
                    Contact Sales
                  </Button>
               </div>
               <div className="flex items-center justify-center gap-6 mt-8">
                  <div className="flex items-center gap-2 text-sm text-background/60">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> No credit card required
                  </div>
                  <div className="flex items-center gap-2 text-sm text-background/60">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> Free for startups
                  </div>
               </div>
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}
