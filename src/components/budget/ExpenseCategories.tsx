import { MapPin, Gem, Gift, Shirt } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const categories = [
  {
    icon: MapPin,
    name: "Venue & Catering (Goobta)",
    items: 3,
    spent: 8500,
    budget: 10000,
    color: "bg-rose",
  },
  {
    icon: Gem,
    name: "Jewelry (Dahab)",
    items: 2,
    spent: 4200,
    budget: 5000,
    color: "bg-warning",
  },
  {
    icon: Gift,
    name: "Traditions (Dhaqan)",
    items: 5,
    spent: 2100,
    budget: 2500,
    color: "bg-olive",
  },
  {
    icon: Shirt,
    name: "Clothing (Dharka)",
    items: 4,
    spent: 1450,
    budget: 3000,
    color: "bg-primary",
  },
];

export function ExpenseCategories() {
  return (
    <div className="card-elevated p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-foreground">Expense Categories</h3>
        <div className="flex gap-2">
          <button className="p-1.5 rounded hover:bg-secondary transition-colors">
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
          </button>
          <button className="p-1.5 rounded hover:bg-secondary transition-colors">
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category) => {
          const percentage = (category.spent / category.budget) * 100;
          return (
            <div
              key={category.name}
              className="p-4 bg-secondary/50 rounded-xl space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-card">
                  <category.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">
                        {category.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {category.items} items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-semibold text-foreground">
                        ${category.spent.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Budget: ${category.budget.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-card rounded-full overflow-hidden">
                <div
                  className={`h-full ${category.color} rounded-full transition-all`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
