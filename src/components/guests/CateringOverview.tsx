const cateringItems = [
  {
    name: "Bariis Iskukaris & Hilib",
    requests: 185,
    percentage: 65,
    color: "bg-rose",
  },
  {
    name: "Bastoor (Pasta)",
    requests: 72,
    percentage: 25,
    color: "bg-warning",
  },
  {
    name: "Soor & Khudrad",
    requests: 28,
    percentage: 10,
    color: "bg-olive",
  },
];

export function CateringOverview() {
  return (
    <div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-4">
        Catering Overview (Somali Cuisine)
      </h3>
      <div className="grid gap-4 sm:grid-cols-3">
        {cateringItems.map((item) => (
          <div key={item.name} className="card-elevated p-5">
            <h4 className="font-medium text-foreground mb-3">{item.name}</h4>
            <div className="h-2 bg-secondary rounded-full overflow-hidden mb-2">
              <div
                className={`h-full ${item.color} rounded-full`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary font-medium">
                {item.requests} Requests
              </span>
              <span className="text-primary">{item.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
