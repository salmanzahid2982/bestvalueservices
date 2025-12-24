"use client";

import { DataTable } from "@/components/common/data-table";
import { CreateEntityModal } from "@/components/common/create-entity-modal";
import { ColumnDef } from "@tanstack/react-table";
import { User } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useStore } from "@/store/use-store";

// Mock Data
const users: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", lastLogin: "2023-10-01" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "User", status: "Inactive", lastLogin: "2023-09-25" },
  // Add more mock data here...
];

const columns: ColumnDef<User>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => <Badge variant="outline">{row.getValue("role")}</Badge>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge variant={status === "Active" ? "default" : "secondary"}>
          {status}
        </Badge>
      );
    },
  },
  { accessorKey: "lastLogin", header: "Last Login" },
];

export default function UsersPage() {
  const addNotification = useStore((state) => state.addNotification);

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("User created successfully!");
    addNotification({ title: "User Created", message: "A new user has been added to the system." });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Users</h2>
          <p className="text-muted-foreground">Manage user access and roles.</p>
        </div>
        <CreateEntityModal title="Create User" description="Add a new user to the system.">
          <form onSubmit={handleCreateUser} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" required />
            </div>
            <Button type="submit">Save User</Button>
          </form>
        </CreateEntityModal>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>A list of all registered users in your organization.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={users} searchKey="name" />
        </CardContent>
      </Card>
    </div>
  );
}