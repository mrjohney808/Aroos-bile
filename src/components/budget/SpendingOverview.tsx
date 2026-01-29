import { CheckCircle, Clock } from "lucide-react";

export function SpendingOverview() {
  const totalBudget = 25000;
  const spent = 16250;
  const remaining = totalBudget - spent;
  const totalPaid = 12400;
  const pendingApproval = 3850;
  const spentPercentage = (spent / totalBudget) * 100;

  return (
    <div className="card-elevated p-6 space-y-6">
      <h3 className="font-semibold text-center text-foreground">
        Spending Overview
      </h3>

      {/* Donut Chart */}
      <div className="relative flex items-center justify-center">
        <svg className="w-48 h-48 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="96"
            cy="96"
            r="80"
            fill="none"
            stroke="hsl(var(--secondary))"
            strokeWidth="16"
          />
          {/* Progress circle */}
          <circle
            cx="96"
            cy="96"
            r="80"
            fill="none"
            stroke="hsl(var(--rose))"
            strokeWidth="16"
            strokeDasharray={`${spentPercentage * 5.02} ${500 - spentPercentage * 5.02}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-foreground">
            ${spent.toLocaleString()}
          </span>
          <span className="text-sm uppercase tracking-wider text-primary">
            Spent
          </span>
        </div>
      </div>

      {/* Budget Stats */}
      <div className="flex justify-center gap-8 text-center">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Total Budget
          </p>
          <p className="font-display text-xl font-bold text-foreground">
            ${totalBudget.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Remaining
          </p>
          <p className="font-display text-xl font-bold text-primary">
            ${remaining.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Paid</p>
            <p className="font-display text-lg font-semibold text-foreground">
              ${totalPaid.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
            <Clock className="h-5 w-5 text-warning" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Pending Approval</p>
            <p className="font-display text-lg font-semibold text-foreground">
              ${pendingApproval.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
