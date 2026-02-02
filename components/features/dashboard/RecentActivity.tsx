"use client";

import { FileText, FolderKanban, Receipt, Users, CheckCircle, LucideIcon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockActivities } from "@/lib/data/mockData";
import type { ActivityType } from "@/lib/types/dashboard";
import { cn } from "@/lib/utils";
import { logInteraction } from "@/lib/utils/analytics";

const activityIcons: Record<ActivityType, LucideIcon> = {
  project: FolderKanban,
  invoice: Receipt,
  proposal: FileText,
  client: Users,
  task: CheckCircle,
};

export default function RecentActivity() {
  const activities = mockActivities.slice(0, 5);

  const handleActivityClick = (activityId: string) => {
    logInteraction("RecentActivity", "click", { activityId });
  };

  return (
    <div className="space-y-4">
      {activities.map((item) => {
        const Icon = activityIcons[item.type] || CheckCircle;
        const timeAgo = formatDistanceToNow(item.timestamp, { addSuffix: true });

        return (
          <div
            key={item.id}
            onClick={() => handleActivityClick(item.id)}
            className={cn(
              "flex items-start gap-3 rounded-md p-2 transition-colors",
              "hover:bg-[var(--color-bg-hover)] cursor-pointer"
            )}
            role="button"
            tabIndex={0}
          >
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-[var(--color-secondary)] text-[var(--color-text)] text-xs">
                {item.userInitials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[var(--color-text)]">
                <span className="font-medium">{item.user}</span>{" "}
                {item.action}{" "}
                {item.targetName && (
                  <span className="font-medium">{item.targetName}</span>
                )}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)]">{timeAgo}</p>
            </div>
            <Icon className="h-4 w-4 text-[var(--color-text-secondary)] flex-shrink-0" />
          </div>
        );
      })}
    </div>
  );
}
