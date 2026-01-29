import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { BudgetSidebar } from "@/components/budget/BudgetSidebar";
import { SpendingOverview } from "@/components/budget/SpendingOverview";
import { ExpenseCategories } from "@/components/budget/ExpenseCategories";
import { RecentTransactions } from "@/components/budget/RecentTransactions";
import { Button } from "@/components/ui/button";
import { Download, Plus } from "lucide-react";

export default function BudgetPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="flex">
        <BudgetSidebar />
        <main className="flex-1 p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Budget Tracker
              </h1>
              <p className="text-muted-foreground">
                Manage your wedding finances for your special day.
              </p>
            </div>
            <Button variant="outline" className="gap-2 self-start">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
          </div>

          {/* Main Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            <SpendingOverview />
            <ExpenseCategories />
          </div>

          {/* Transactions */}
          <div className="mt-6">
            <RecentTransactions />
          </div>
        </main>
      </div>
    </div>
  );
}
