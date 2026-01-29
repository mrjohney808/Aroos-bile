import { useState } from "react";
import { MoreVertical, Utensils } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const tabs = ["All Guests", "Family", "Friends", "VIP"];

const guests = [
  {
    initials: "AM",
    name: "Abdi Mohamed",
    email: "abdi.m@example.com",
    status: "Confirmed",
    meal: "Bariis Iskukaris & Hilib",
    table: "Table 04",
    plusOne: "+2",
  },
  {
    initials: "HF",
    name: "Halima Farah",
    email: "halima.f@example.com",
    status: "Pending",
    meal: "Bastoor (Pasta)",
    table: "Unassigned",
    plusOne: "No",
  },
  {
    initials: "SA",
    name: "Sahra Ahmed",
    email: "sahra.a@gmail.com",
    status: "Confirmed",
    meal: "Soor & Khudrad (Vegetarian)",
    table: "Table 01",
    plusOne: "+1",
  },
  {
    initials: "ID",
    name: "Idris Duale",
    email: "idris.d@work.com",
    status: "Declined",
    meal: "N/A",
    table: "—",
    plusOne: "No",
  },
  {
    initials: "MO",
    name: "Muna Osman",
    email: "muna.o@provider.net",
    status: "Confirmed",
    meal: "Bariis Iskukaris & Hilib",
    table: "Table 12",
    plusOne: "No",
  },
];

export function GuestTable() {
  const [activeTab, setActiveTab] = useState("All Guests");

  return (
    <div className="card-elevated overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "text-sm font-medium pb-2 border-b-2 -mb-[17px] transition-colors",
                activeTab === tab
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          Filter by Table
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 bg-secondary/30">
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Guest Name
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                RSVP Status
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Meal Preference
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Table
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Plus One
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-primary">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {guests.map((guest) => (
              <TableRow key={guest.email} className="border-border/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback className="bg-rose-light text-rose-foreground text-sm font-medium">
                        {guest.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{guest.name}</p>
                      <p className="text-xs text-primary">{guest.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs font-medium",
                      guest.status === "Confirmed" &&
                        "bg-success/10 text-success border-success/20",
                      guest.status === "Pending" &&
                        "bg-warning/10 text-warning border-warning/20",
                      guest.status === "Declined" &&
                        "bg-destructive/10 text-destructive border-destructive/20"
                    )}
                  >
                    {guest.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {guest.meal !== "N/A" && (
                      <Utensils className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="text-sm text-muted-foreground">
                      {guest.meal}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "text-sm",
                      guest.table === "Unassigned"
                        ? "text-primary italic"
                        : "text-foreground"
                    )}
                  >
                    {guest.table}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "text-sm",
                      guest.plusOne === "No"
                        ? "text-muted-foreground"
                        : "text-primary font-medium"
                    )}
                  >
                    {guest.plusOne}
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-border">
        <p className="text-sm text-primary">Showing 5 of 420 guests</p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="rose" size="sm" className="w-8 h-8 p-0">
            1
          </Button>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            2
          </Button>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            3
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
