import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Store, Utensils, Building2, Camera, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Vendors", icon: Store },
  { id: "catering", label: "Cunto (Catering)", icon: Utensils },
  { id: "venues", label: "Huteelada (Venues)", icon: Building2 },
  { id: "photography", label: "Sawir-qaade", icon: Camera },
  { id: "henna", label: "Henna Artists", icon: Palette },
];

const priceRanges = ["$", "$$", "$$$"];

export function VendorFilters() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);
  const [selectedRating, setSelectedRating] = useState<string | null>(null);

  return (
    <div className="card-elevated p-6 space-y-6">
      <div>
        <h3 className="font-semibold text-foreground mb-1">Filters</h3>
        <p className="text-sm text-muted-foreground">Refine your vendor search</p>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
              selectedCategory === category.id
                ? "bg-rose-light text-primary"
                : "hover:bg-secondary text-muted-foreground"
            )}
          >
            <category.icon className="h-4 w-4" />
            {category.label}
          </button>
        ))}
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Price Range</h4>
        <div className="flex gap-2">
          {priceRanges.map((price) => (
            <Button
              key={price}
              variant={selectedPrice === price ? "rose" : "outline"}
              size="sm"
              onClick={() => setSelectedPrice(selectedPrice === price ? null : price)}
              className="flex-1"
            >
              {price}
            </Button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Rating</h4>
        <RadioGroup value={selectedRating || ""} onValueChange={setSelectedRating}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="4.5" id="r1" />
            <Label htmlFor="r1" className="text-sm text-muted-foreground cursor-pointer">
              4.5+ Stars
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="4.0" id="r2" />
            <Label htmlFor="r2" className="text-sm text-muted-foreground cursor-pointer">
              4.0+ Stars
            </Label>
          </div>
        </RadioGroup>
      </div>

      {/* Reset */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCategory("all");
          setSelectedPrice(null);
          setSelectedRating(null);
        }}
      >
        Reset Filters
      </Button>
    </div>
  );
}
