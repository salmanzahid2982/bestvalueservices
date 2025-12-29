"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Download, Plus, Pencil, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialTransactions = [
  { id: "TRX-9871", user: "Alice Johnson", amount: "$150.00", status: "Completed", date: "2023-10-01" },
  { id: "TRX-9872", user: "Bob Smith", amount: "$45.50", status: "Pending", date: "2023-10-02" },
  { id: "TRX-9873", user: "Charlie Brown", amount: "$200.00", status: "Completed", date: "2023-10-02" },
  { id: "TRX-9874", user: "Diana Ross", amount: "$320.00", status: "Failed", date: "2023-10-03" },
  { id: "TRX-9875", user: "Edward Norton", amount: "$15.00", status: "Completed", date: "2023-10-03" },
  { id: "TRX-9876", user: "Fiona Apple", amount: "$89.99", status: "Completed", date: "2023-10-04" },
  { id: "TRX-9877", user: "George Clooney", amount: "$1200.00", status: "Pending", date: "2023-10-04" },
  { id: "TRX-9878", user: "Helen Mirren", amount: "$55.00", status: "Completed", date: "2023-10-05" },
  { id: "TRX-9879", user: "Ian McKellen", amount: "$75.25", status: "Completed", date: "2023-10-05" },
  { id: "TRX-9880", user: "Julia Roberts", amount: "$430.00", status: "Failed", date: "2023-10-06" },
  { id: "TRX-9881", user: "Kevin Bacon", amount: "$22.50", status: "Completed", date: "2023-10-06" },
  { id: "TRX-9882", user: "Laura Dern", amount: "$110.00", status: "Completed", date: "2023-10-07" },
];

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<any>(null);

  const handleAdd = () => {
    setCurrentTransaction(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (trx: any) => {
    setCurrentTransaction(trx);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const trx = Object.fromEntries(formData.entries());

    if (currentTransaction) {
      setTransactions(transactions.map((t) => (t.id === currentTransaction.id ? { ...t, ...trx } : t)));
    } else {
      setTransactions([...transactions, { id: `TRX-${Math.floor(Math.random() * 10000)}`, ...trx } as any]);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
        <div className="flex gap-2">
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>
      <div className="rounded-md border bg-card">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm text-left">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Transaction ID</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">User</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Amount</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {transactions.map((trx) => (
                <tr key={trx.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <td className="p-4 align-middle font-medium">{trx.id}</td>
                  <td className="p-4 align-middle">{trx.user}</td>
                  <td className="p-4 align-middle">{trx.amount}</td>
                  <td className="p-4 align-middle">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      trx.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      trx.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {trx.status}
                    </span>
                  </td>
                  <td className="p-4 align-middle">{trx.date}</td>
                  <td className="p-4 align-middle text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(trx)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600" onClick={() => handleDelete(trx.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={1}
          totalPages={Math.ceil(transactions.length / 10)}
          startIndex={1}
          endIndex={transactions.length}
          totalItems={transactions.length}
          className="border-t-0"
        />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentTransaction ? "Edit Transaction" : "Add Transaction"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="user">User</Label>
              <Input id="user" name="user" defaultValue={currentTransaction?.user} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" defaultValue={currentTransaction?.amount} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                name="status"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                defaultValue={currentTransaction?.status || "Pending"}
              >
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" defaultValue={currentTransaction?.date} required />
            </div>
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}