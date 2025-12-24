"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active", lastActive: "2023-10-01" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "User", status: "Inactive", lastActive: "2023-09-28" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "User", status: "Active", lastActive: "2023-10-02" },
  { id: 4, name: "Diana Ross", email: "diana@example.com", role: "Manager", status: "Active", lastActive: "2023-09-30" },
  { id: 5, name: "Edward Norton", email: "edward@example.com", role: "User", status: "Suspended", lastActive: "2023-09-25" },
  { id: 6, name: "Fiona Apple", email: "fiona@example.com", role: "User", status: "Active", lastActive: "2023-10-03" },
  { id: 7, name: "George Clooney", email: "george@example.com", role: "User", status: "Active", lastActive: "2023-10-01" },
  { id: 8, name: "Helen Mirren", email: "helen@example.com", role: "Admin", status: "Active", lastActive: "2023-09-29" },
  { id: 9, name: "Ian McKellen", email: "ian@example.com", role: "User", status: "Inactive", lastActive: "2023-09-20" },
  { id: 10, name: "Julia Roberts", email: "julia@example.com", role: "Manager", status: "Active", lastActive: "2023-10-02" },
  { id: 11, name: "Kevin Bacon", email: "kevin@example.com", role: "User", status: "Active", lastActive: "2023-10-03" },
  { id: 12, name: "Laura Dern", email: "laura@example.com", role: "User", status: "Active", lastActive: "2023-10-01" },
];

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const handleAdd = () => {
    setCurrentUser(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (user: any) => {
    setCurrentUser(user);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());

    if (currentUser) {
      setUsers(users.map((u) => (u.id === currentUser.id ? { ...u, ...user } : u)));
    } else {
      setUsers([...users, { id: users.length + 1, ...user, lastActive: new Date().toISOString().split("T")[0] } as any]);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>
      <div className="rounded-md border bg-card">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm text-left">
            <thead className="[&_tr]:border-b">
              <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Name</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Email</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Role</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Last Active</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {users.map((user) => (
                <tr key={user.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <td className="p-4 align-middle font-medium">{user.name}</td>
                  <td className="p-4 align-middle">{user.email}</td>
                  <td className="p-4 align-middle">{user.role}</td>
                  <td className="p-4 align-middle">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' :
                      user.status === 'Inactive' ? 'bg-gray-100 text-gray-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 align-middle">{user.lastActive}</td>
                  <td className="p-4 align-middle text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(user)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600" onClick={() => handleDelete(user.id)}>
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
          totalPages={Math.ceil(users.length / 10)}
          startIndex={1}
          endIndex={users.length}
          totalItems={users.length}
          className="border-t-0"
        />
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentUser ? "Edit User" : "Add User"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue={currentUser?.name} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" defaultValue={currentUser?.email} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                name="role"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                defaultValue={currentUser?.role || "User"}
              >
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="User">User</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                name="status"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                defaultValue={currentUser?.status || "Active"}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
              </select>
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