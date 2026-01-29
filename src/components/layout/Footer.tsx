import { Link } from "react-router-dom";
import { Heart, Globe, Mail, Instagram } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
  tools: [
    { label: "Guest List Manager", href: "/guests" },
    { label: "Budget Calculator", href: "/budget" },
    { label: "Wedding Website", href: "/" },
    { label: "Vendor Messaging", href: "/vendors" },
  ],
  vendors: [
    { label: "Photographers", href: "/vendors" },
    { label: "Henna Artists", href: "/vendors" },
    { label: "Wedding Halls", href: "/vendors" },
    { label: "Catering", href: "/vendors" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-olive text-white">
      <div className="container px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Heart className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="font-display text-lg font-semibold">
                Aroos Bile
              </span>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed">
              Making Somali weddings simple, elegant, and culturally beautiful.
              From Mogadishu to London, we've got you covered.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-semibold mb-4">Tools</h4>
            <ul className="space-y-2">
              {footerLinks.tools.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vendors */}
          <div>
            <h4 className="font-semibold mb-4">Vendors</h4>
            <ul className="space-y-2">
              {footerLinks.vendors.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold">Join our newsletter</h4>
            <p className="text-sm text-white/80">
              Get planning tips and vendor deals delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20"
              />
              <Button className="bg-rose hover:bg-rose/90 shrink-0">
                →
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            © 2026 Aroos Bile. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
