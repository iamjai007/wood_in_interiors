import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export const Footer = () => {
  return (
    <footer id="contact" className="bg-navy border-t border-white/10">
      <div className="container mx-auto section-padding py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="Wood In Interiors"
              className="h-16 w-auto rounded-lg mb-4"
            />
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Transforming houses into homes with premium wooden interiors.
              We think like you.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary-foreground font-semibold mb-4">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              <a
                href="#home"
                className="text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                Services
              </a>
              <a
                href="#calculator"
                className="text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                Cost Calculator
              </a>
              <a
                href="#contact"
                className="text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                Contact Us
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary-foreground font-semibold mb-4">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                <Phone size={18} className="text-amber" />
                +91 98765 43210
              </a>
              <a
                href="mailto:hello@woodininteriors.com"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-amber transition-colors text-sm"
              >
                <Mail size={18} className="text-amber" />
                hello@woodininteriors.com
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/70 text-sm">
                <MapPin size={18} className="text-amber flex-shrink-0 mt-0.5" />
                <span>
                  123 Interior Lane, Design District,
                  <br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Wood In Interiors. All rights reserved.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            Crafted with ❤️ for beautiful homes
          </p>
        </div>
      </div>
    </footer>
  );
};
