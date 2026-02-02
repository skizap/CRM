"use client";

import { useState } from "react";
import { FileText, FolderKanban, Receipt, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { logInteraction } from "@/lib/utils/analytics";

const actions = [
  { title: "New Project", description: "Kick off a new client engagement", icon: FolderKanban },
  { title: "Create Invoice", description: "Send a fresh billing request", icon: Receipt },
  { title: "Add Client", description: "Capture new client details", icon: Users },
  { title: "New Proposal", description: "Draft a new pitch deck", icon: FileText },
];

interface QuickActionsProps {
  onActionClick?: (action: string) => void;
}

export default function QuickActions({ onActionClick }: QuickActionsProps) {
  const [hoveredAction, setHoveredAction] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const handleClick = (actionTitle: string) => {
    console.log(`[Dashboard] Quick Action: ${actionTitle} at ${new Date().toISOString()}`);
    logInteraction("QuickActions", "click", { action: actionTitle });
    onActionClick?.(actionTitle);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {actions.map((action) => {
        const Icon = action.icon;
        const isHovered = hoveredAction === action.title;
        const isActive = activeAction === action.title;

        return (
          <button
            key={action.title}
            onClick={() => handleClick(action.title)}
            onMouseEnter={() => setHoveredAction(action.title)}
            onMouseLeave={() => setHoveredAction(null)}
            onMouseDown={() => setActiveAction(action.title)}
            onMouseUp={() => setActiveAction(null)}
            className={cn(
              "flex min-h-[96px] flex-col items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 text-left shadow-[var(--shadow-sm)] transition-all duration-200",
              isHovered && "-translate-y-0.5 shadow-[var(--shadow-md)]",
              isActive && "scale-[0.98] shadow-[var(--shadow-sm)]"
            )}
            aria-label={action.title}
          >
            <Icon className={cn(
              "h-5 w-5 transition-colors",
              isHovered ? "text-[var(--color-primary)]" : "text-[var(--color-text-secondary)]"
            )} />
            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">{action.title}</p>
              <p className="text-xs text-[var(--color-text-secondary)]">{action.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
