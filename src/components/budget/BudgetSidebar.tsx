import { Link, useLocation } from "react-router-dom";
import {
  LayoutGrid,
  Receipt,
  CreditCard,
  PiggyBank,
  FileText,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { icon: LayoutGrid, label: "Overview", href: "/budget" },
  { icon: Receipt, label: "Expenses", href: "/budget" },
  { icon: CreditCard, label: "Payments", href: "/budget" },
  { icon: PiggyBank, label: "Savings", href: "/budget" },
  { icon: FileText, label: "Reports", href: "/budget" },
];

export function BudgetSidebar() {
  const location = useLocation();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-[calc(100vh-4rem)] border-r border-border bg-card p-4">
      <div className="mb-6">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Miisaaniyad
        </h2>
        <p className="text-sm text-primary">Wedding Budget Tracker</p>
      </div>

      <nav className="flex-1 space-y-1">
        {sidebarLinks.map((link, index) => (
          <Link
            key={link.label}
            to={link.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              index === 1
                ? "bg-rose-light text-rose-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        ))}
      </nav>

      <Button variant="rose" className="mt-auto gap-2">
        <Plus className="h-4 w-4" />
        Add Expense
      </Button>
    </aside>
  );
}
