import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Support Line",
      content: "+1 (555) 000-0000",
      description: "Mon-Fri 9:00 AM - 6:00 PM EST",
    },
    {
      icon: Mail,
      title: "Direct Email",
      content: "mertcin0@outlook.com",
      description: "24/7 Priority Support",
    },
    {
      icon: MapPin,
      title: "Headquarters",
      content: "Innovation Way, Suite 100",
      description: "Silicon Valley, CA",
    },
    {
      icon: Clock,
      title: "Global Operations",
      content: "Monday - Friday",
      description: "9:00 AM - 6:00 PM",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-extrabold text-foreground tracking-tight">
            Connect with Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our engineering and support teams are ready to help you scale your operations.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center hover:shadow-xl transition-all border-border bg-card rounded-3xl">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <info.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-xl mb-2">{info.title}</h3>
                <p className="text-foreground font-semibold mb-1">{info.content}</p>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <Card className="rounded-[2.5rem] border-border shadow-2xl">
            <CardHeader className="pt-10">
              <CardTitle className="text-3xl font-bold text-center">Inquiry Form</CardTitle>
            </CardHeader>
            <CardContent className="px-8 pb-10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Business Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      className="rounded-xl h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Inquiry Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Scaling my SaaS infrastructure"
                    className="rounded-xl h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Brief Description</Label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl h-14 text-lg font-bold">
                  Send Inquiry
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy protocols.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* SSS placeholder redirect */}
          <div className="mt-12 text-center">
             <p className="text-muted-foreground">
               Prefer documentation? Check out our <a href="/faq" className="text-primary font-bold hover:underline">Support Portal</a>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
