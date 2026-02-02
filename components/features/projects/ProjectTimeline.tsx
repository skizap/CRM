"use client";

import { useState } from "react";
import { Check, Circle } from "lucide-react";
import { getMilestonesByProject, formatFullDate } from "@/lib/data/mockData";
import type { Milestone } from "@/lib/types/dashboard";
import { cn } from "@/lib/utils";

interface ProjectTimelineProps {
  projectId?: string;
}

function MilestoneItem({
  milestone,
  isLast,
  onClick,
}: {
  milestone: Milestone;
  isLast: boolean;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isCompleted = milestone.completed;
  const isUpcoming = !isCompleted && new Date(milestone.date) > new Date();

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 transition-all duration-200",
        isHovered && "translate-x-0.5"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Progress line */}
      {!isLast && (
        <div
          className={cn(
            "absolute left-4 top-8 h-[calc(100%-1.5rem)] w-0.5",
            isCompleted
              ? "bg-[var(--color-primary)]"
              : "bg-[var(--color-border)]"
          )}
        />
      )}

      {/* Milestone indicator */}
      <button
        onClick={onClick}
        className={cn(
          "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200",
          isCompleted
            ? "bg-[var(--color-primary)] text-white"
            : isUpcoming
            ? "bg-[var(--color-accent)]/20 text-[var(--color-accent)] border-2 border-[var(--color-accent)]"
            : "bg-[var(--color-secondary)]/40 text-[var(--color-text)]"
        )}
        aria-label={`Milestone: ${milestone.title}`}
      >
        {isCompleted ? (
          <Check className="h-4 w-4" />
        ) : (
          <Circle className="h-4 w-4" />
        )}
      </button>

      {/* Milestone content */}
      <div
        className={cn(
          "flex-1 rounded-[var(--radius-sm)] p-2 transition-colors",
          isHovered && "bg-[var(--color-secondary)]/20",
          isUpcoming && "bg-[var(--color-accent)]/5"
        )}
      >
        <p
          className={cn(
            "text-sm font-medium",
            isCompleted && "line-through text-[var(--color-text-secondary)]",
            isUpcoming && "text-[var(--color-accent)]"
          )}
        >
          {milestone.title}
        </p>
        <p className="text-xs text-[var(--color-text-secondary)]">
          {formatFullDate(milestone.date)}
        </p>
      </div>
    </div>
  );
}

export default function ProjectTimeline({ projectId }: ProjectTimelineProps) {
  const milestones = projectId ? getMilestonesByProject(projectId) : [];

  const completedCount = milestones.filter((m) => m.completed).length;
  const progress = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0;

  const handleMilestoneClick = (milestone: Milestone) => {
    console.log(`[${new Date().toISOString()}] Milestone clicked:`, {
      id: milestone.id,
      title: milestone.title,
      projectId,
    });
  };

  if (milestones.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)]">
        <p className="text-sm font-semibold text-[var(--color-text)]">Timeline</p>
        <div className="mt-4 flex flex-col items-center justify-center py-6 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            No milestones available for this project
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)]">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-[var(--color-text)]">Timeline</p>
        <span className="text-xs text-[var(--color-text-secondary)]">
          {completedCount}/{milestones.length} completed
        </span>
      </div>

      <div className="space-y-1">
        {milestones.map((milestone, index) => (
          <MilestoneItem
            key={milestone.id}
            milestone={milestone}
            isLast={index === milestones.length - 1}
            onClick={() => handleMilestoneClick(milestone)}
          />
        ))}
      </div>

      {/* Progress summary */}
      <div className="mt-4 border-t border-[var(--color-border)] pt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--color-text-secondary)]">Overall Progress</span>
          <span className="font-medium text-[var(--color-text)]">{progress}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
          <div
            className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
