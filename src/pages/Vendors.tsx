import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VendorFilters } from "@/components/vendors/VendorFilters";
import { VendorGrid } from "@/components/vendors/VendorGrid";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = ["Mogadishu", "Hargeisa", "London", "Minneapolis"];

export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Find Your Perfect Team
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover top-rated Somali wedding professionals—from authentic catering to
            traditional henna artists—to make your special day unforgettable.
          </p>
        </div>

        {/* Location Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {locations.map((location) => (
            <Button
              key={location}
              variant="outline"
              size="sm"
              className="gap-1"
            >
              {location}
              <ChevronDown className="h-4 w-4" />
            </Button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside>
            <VendorFilters />
          </aside>
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-semibold">
                Featured Vendors
              </h2>
              <span className="text-sm text-primary">
                Showing 48 results
              </span>
            </div>
            <VendorGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
