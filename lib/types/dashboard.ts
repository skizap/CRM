export type ProjectStatus = "Planning" | "In Progress" | "Review" | "Completed";
export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue";
export type ProposalStatus = "Draft" | "Sent" | "Accepted" | "Declined";
export type ActivityType = "project" | "invoice" | "proposal" | "client" | "task";
export type TaskStatus = "Backlog" | "In Progress" | "Done";
export type TaskPriority = "High" | "Medium" | "Low";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  status: "active" | "inactive" | "prospect";
  createdAt: Date;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  client: Client;
  status: ProjectStatus;
  progress: number;
  budget?: number;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  assignee: string;
  dueDate: Date;
  priority: TaskPriority;
  status: TaskStatus;
  completed: boolean;
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  date: Date;
  completed: boolean;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  client: Client;
  status: InvoiceStatus;
  total: number;
  items: InvoiceItem[];
  issuedAt: Date;
  dueAt: Date;
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  amount: number;
}

export interface Activity {
  id: string;
  user: string;
  userInitials: string;
  action: string;
  type: ActivityType;
  targetName: string;
  timestamp: Date;
}

export interface Proposal {
  id: string;
  title: string;
  clientId: string;
  client: Client;
  status: ProposalStatus;
  total: number;
  content: string;
  createdAt: Date;
  sentAt?: Date;
}

export interface RevenueData {
  month: string;
  value: number;
}

export interface RevenueMixData {
  name: string;
  value: number;
}
