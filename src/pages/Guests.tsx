import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { GuestStats } from "@/components/guests/GuestStats";
import { GuestTable } from "@/components/guests/GuestTable";
import { CateringOverview } from "@/components/guests/CateringOverview";
import { Button } from "@/components/ui/button";
import { Upload, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function GuestsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container px-4 py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-4">
          <Link to="/" className="text-primary hover:underline">
            Dashboard
          </Link>
          <span className="text-muted-foreground">›</span>
          <span className="text-muted-foreground">Marti Management</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Marti Management
            </h1>
            <p className="text-muted-foreground max-w-lg">
              Manage your wedding guest list, track RSVPs, and coordinate Somali
              cuisine meal preferences.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Export List
            </Button>
            <Button variant="rose" className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add New Guest
            </Button>
          </div>
        </div>

        {/* Stats */}
        <GuestStats />

        {/* Guest Table */}
        <div className="mt-8">
          <GuestTable />
        </div>

        {/* Catering Overview */}
        <div className="mt-8">
          <CateringOverview />
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Aroos Bile © 2026
          </p>
          <div className="flex gap-6">
            <Link to="/" className="text-sm text-primary hover:underline">
              Privacy Policy
            </Link>
            <Link to="/" className="text-sm text-primary hover:underline">
              Help Center
            </Link>
            <Link to="/" className="text-sm text-primary hover:underline">
              Contact Vendor
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
