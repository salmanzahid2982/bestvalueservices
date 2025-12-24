export type User = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "User" | "Editor";
  status: "Active" | "Inactive";
  lastLogin: string;
};

export type Transaction = {
  id: string;
  amount: number;
  status: "Pending" | "Completed" | "Failed";
  customerName: string;
  date: string;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};