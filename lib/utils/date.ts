import { format, formatDistanceToNow, isAfter } from "date-fns";

export function formatDate(date: Date): string {
  return format(date, "MMM d, yyyy");
}

export function formatRelativeDate(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true });
}

export function isOverdue(dueDate: Date): boolean {
  return isAfter(new Date(), dueDate);
}
