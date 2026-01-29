import { Users, CheckCircle, Clock, XCircle } from "lucide-react";

const stats = [
  {
    icon: Users,
    label: "TOTAL GUESTS",
    value: 420,
    iconBg: "bg-rose-light",
    iconColor: "text-rose",
  },
  {
    icon: CheckCircle,
    label: "CONFIRMED",
    value: 285,
    iconBg: "bg-success/10",
    iconColor: "text-success",
  },
  {
    icon: Clock,
    label: "PENDING",
    value: 104,
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
  },
  {
    icon: XCircle,
    label: "DECLINED",
    value: 31,
    iconBg: "bg-destructive/10",
    iconColor: "text-destructive",
  },
];

export function GuestStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="card-elevated p-5 flex items-center gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg}`}
          >
            <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {stat.label}
            </p>
            <p className="font-display text-2xl font-bold text-foreground">
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
