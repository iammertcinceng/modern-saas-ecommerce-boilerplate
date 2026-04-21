import { Package, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/mertcin-anonym-logo.png" alt="SaaS Boilerplate" className="h-10 w-auto object-contain" />
              <span className="text-base font-semibold text-foreground">SaaS Boilerplate</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Production-ready enterprise solution for modern businesses.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-foreground font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-foreground font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/docs" className="text-muted-foreground hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-foreground font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                mertcin0@outlook.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +1 (555) 000-0000
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Tech Park, Innovation City
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Enterprise SaaS Boilerplate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
