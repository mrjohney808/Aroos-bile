import { Link } from "react-router-dom";
import { Users, Calculator, Store } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const dashboardCards = [
  {
    icon: Users,
    title: "Marti (Guest List)",
    description: "Manage your invites, RSVPs, and traditional family seating arrangements.",
    progress: 65,
    progressLabel: "65% Completed",
    iconBg: "bg-rose-light",
    iconColor: "text-rose",
  },
  {
    icon: Calculator,
    title: "Miisaaniyad (Budget)",
    description: "Track every shilling spent on the hall, food, and photography with ease.",
    amount: "$4,500",
    budget: "of $10,000 budget",
    iconBg: "bg-secondary",
    iconColor: "text-foreground",
  },
  {
    icon: Store,
    title: "Vendor Directory",
    description: "Connect with verified henna artists, traditional caterers, and photographers.",
    avatars: ["NH", "RA", "SM"],
    moreCount: 120,
    iconBg: "bg-rose-light",
    iconColor: "text-rose",
  },
];

export function PlanningDashboard() {
  return (
    <section className="py-16 px-4">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold">
            Planning Dashboard
          </h2>
          <Link
            to="/vendors"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All Tools
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {dashboardCards.map((card, index) => (
            <div
              key={card.title}
              className="card-elevated p-6 hover:shadow-elevated transition-shadow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.iconBg} mb-4`}
              >
                <card.icon className={`h-6 w-6 ${card.iconColor}`} />
              </div>

              <h3 className="font-display text-lg font-semibold text-primary mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {card.description}
              </p>

              {/* Progress variant */}
              {card.progress !== undefined && (
                <div className="space-y-2">
                  <Progress value={card.progress} className="h-2 bg-secondary" />
                  <p className="text-xs text-primary font-medium">
                    {card.progressLabel}
                  </p>
                </div>
              )}

              {/* Budget variant */}
              {card.amount && (
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {card.amount}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {card.budget}
                  </span>
                </div>
              )}

              {/* Avatars variant */}
              {card.avatars && (
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {card.avatars.map((initials) => (
                      <Avatar
                        key={initials}
                        className="h-8 w-8 border-2 border-card"
                      >
                        <AvatarFallback className="bg-rose-light text-rose-foreground text-xs">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    +{card.moreCount}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
