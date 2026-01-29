import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const transactions = [
  {
    item: "Bridal Dirac Set",
    date: "Oct 12, 2023",
    category: "Clothing",
    amount: 850,
    status: "Paid",
  },
  {
    item: "Gold Necklace (Xidid)",
    date: "Oct 10, 2023",
    category: "Jewelry",
    amount: 2400,
    status: "Pending",
  },
  {
    item: "Catering Deposit",
    date: "Oct 05, 2023",
    category: "Venue",
    amount: 1500,
    status: "Paid",
  },
];

export function RecentTransactions() {
  return (
    <div className="card-elevated p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-foreground">Recent Transactions</h3>
        <Link
          to="#"
          className="text-sm font-medium text-primary hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50">
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Item
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Date
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Category
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Amount
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.item} className="border-border/50">
                <TableCell className="font-medium">
                  {transaction.item}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {transaction.date}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {transaction.category}
                </TableCell>
                <TableCell className="font-medium">
                  ${transaction.amount.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      transaction.status === "Paid"
                        ? "bg-success/10 text-success border-success/20"
                        : "bg-warning/10 text-warning border-warning/20"
                    }
                  >
                    {transaction.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
