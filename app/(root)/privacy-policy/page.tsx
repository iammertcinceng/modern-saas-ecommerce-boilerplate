import { Shield, Lock, Eye, UserCheck, Database, FileText } from "lucide-react";
import { PolicySection } from "@/app/components/common/PolicySection";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: Database,
      title: "Data Collection",
      items: [
        "Personal identification information",
        "Email address and contact details",
        "Billing and transaction history",
        "Encrypted payment tokens",
        "System usage and feature preferences",
        "Technical logs and browser metadata",
      ],
    },
    {
      icon: Eye,
      title: "How We Use Data",
      items: [
        "Processing subscription and services",
        "Providing technical support",
        "Improving system performance",
        "Personalized dashboard experience",
        "Regulatory and legal compliance",
        "Fraud detection and prevention",
      ],
    },
    {
      icon: Lock,
      title: "Data Security",
      items: [
        "End-to-end 256-bit encryption",
        "PCI-DSS compliant payment processing",
        "Regular security audits and hardening",
        "WAF and DDoS protection",
        "Internal privacy protocols",
        "Secure cloud infrastructure",
      ],
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      items: [
        "Right to access your data",
        "Right to rectification",
        "Right to erasure (forgetting)",
        "Right to object to processing",
        "Right to data portability",
        "Right to withdraw consent",
      ],
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your data security and privacy are our top mathematical certainty.
          </p>
        </div>

        {/* Trust Banner */}
        <div className="bg-gradient-to-r from-primary to-orange-600 rounded-[2rem] p-8 text-primary-foreground text-center mb-12">
          <Shield className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Enterprise-Grade Security</h2>
          <p className="text-xl">Protected by 256-bit AES encryption architecture</p>
        </div>

        {/* Main Sections */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {sections.map((section, index) => (
            <PolicySection
              key={index}
              icon={section.icon}
              title={section.title}
              items={section.items}
            />
          ))}
        </div>

        {/* Detailed Policy */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="rounded-[2rem] overflow-hidden border-border bg-card">
            <CardHeader className="border-b border-border bg-muted/30">
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-primary" />
                Comprehensive Data Agreement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground pt-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">1. Introduction</h3>
                <p>
                  SaaS Boilerplate ("we", "us", or "our") is committed to protecting your privacy. 
                  This policy explains how we collect, use, and safeguard your data when using our enterprise services.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">2. Data Controller</h3>
                <p>
                  For the purposes of global data protection laws (GDPR, CCPA), the data controller is 
                  Enterprise SaaS Solutions Inc.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">3. Technical Infrastructure</h3>
                <p className="mb-2">
                  Our platform utilizes cookies and similar tracking technologies to enhance performance and security.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">4. Third-Party Integration</h3>
                <p className="mb-2">
                  We only share data with essential infrastructure partners:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                  <li>Cloud Hosting Services (AWS/Vercel)</li>
                  <li>Payment Processors (Stripe - encrypted tokens only)</li>
                  <li>Authentication Systems (NextAuth)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">5. Compliance & Rights</h3>
                <p>
                  You hold the ultimate power over your data. You can request export or deletion at any time via your dashboard.
                </p>
                <p className="mt-2">
                  Contact our security team at <strong>mertcin0@outlook.com</strong> for legal inquiries.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="bg-primary/5 border border-primary/20 rounded-[2rem] p-8">
            <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Security Architecture Certifications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-card rounded-2xl p-4 border border-border">
                <p className="font-semibold text-foreground">SSL</p>
                <p className="text-xs text-muted-foreground">End-to-End</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border">
                <p className="font-semibold text-foreground">SOC2</p>
                <p className="text-xs text-muted-foreground">Type II Compliant</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border">
                <p className="font-semibold text-foreground">GDPR</p>
                <p className="text-xs text-muted-foreground">Verified</p>
              </div>
              <div className="bg-card rounded-2xl p-4 border border-border">
                <p className="font-semibold text-foreground">ISO 27001</p>
                <p className="text-xs text-muted-foreground">Standardized</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
