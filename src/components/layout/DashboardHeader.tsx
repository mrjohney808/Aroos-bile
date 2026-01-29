import { Link, useLocation } from "react-router-dom";
import { Heart, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navLinks = [
  { label: "Dashboard", href: "/" },
  { label: "Vendors", href: "/vendors" },
  { label: "Guest List", href: "/guests" },
  { label: "Budget", href: "/budget" },
  { label: "Timeline", href: "/" },
];

export function DashboardHeader() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-light">
            <Heart className="h-5 w-5 text-rose fill-rose" />
          </div>
          <span className="font-display text-xl font-semibold text-foreground">
            Aroos Bile
          </span>
        </Link>

        {/* Search */}
        <div className="hidden md:block relative flex-1 max-w-md mx-8">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search expenses..."
            className="w-full pl-9 bg-secondary/50 border-border/50 focus:bg-card"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === link.href
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Button variant="rose" size="sm" className="hidden sm:flex">
            Profile
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar className="h-9 w-9 border-2 border-rose-light">
            <AvatarImage src="" />
            <AvatarFallback className="bg-rose-light text-rose-foreground text-sm font-medium">
              FA
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
