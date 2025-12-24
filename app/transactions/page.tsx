"use client";

import { DataTable } from "@/components/common/data-table";
import { CreateEntityModal } from "@/components/common/create-entity-modal";
import { ColumnDef } from "@tanstack/react-table";
import { Transaction } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useStore } from "@/store/use-store";

const transactions: Transaction[] = [
  { id: "TXN001", amount: 450.00, status: "Completed", customerName: "Alice Brown", date: "2023-10-05" },
  { id: "TXN002", amount: 120.50, status: "Pending", customerName: "Bob White", date: "2023-10-06" },
  { id: "TXN003", amount: 900.00, status: "Failed", customerName: "Charlie Green", date: "2023-10-04" },
];

const columns: ColumnDef<Transaction>[] = [
  { accessorKey: "id", header: "Transaction ID" },
  { accessorKey: "customerName", header: "Customer" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge variant={status === "Completed" ? "default" : status === "Pending" ? "secondary" : "destructive"}>
          {status}
        </Badge>
      );
    },
  },
  { accessorKey: "date", header: "Date" },
];

export default function TransactionsPage() {
  const addNotification = useStore((state) => state.addNotification);

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Transaction recorded successfully!");
    addNotification({ title: "Transaction Added", message: "New transaction recorded." });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground">View and manage recent financial activity.</p>
        </div>
        <CreateEntityModal title="New Transaction" description="Record a new transaction manually.">
          <form onSubmit={handleCreateTransaction} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0.00" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="customer">Customer Name</Label>
              <Input id="customer" placeholder="Customer Name" required />
            </div>
            <Button type="submit">Save Transaction</Button>
          </form>
        </CreateEntityModal>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>A detailed log of all transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={transactions} searchKey="customerName" />
        </CardContent>
      </Card>
    </div>
  );
}