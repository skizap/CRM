"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MoreHorizontal, DollarSign } from "lucide-react";
import type { ProjectStatus } from "@/lib/types/dashboard";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  budget?: number;
  projectId?: string;
  onProgressChange?: (projectId: string, newProgress: number) => void;
}

function getStatusVariant(status: ProjectStatus): "default" | "success" | "warning" | "outline" {
  switch (status) {
    case "Planning":
      return "outline";
    case "In Progress":
      return "default";
    case "Review":
      return "warning";
    case "Completed":
      return "success";
    default:
      return "default";
  }
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProjectCard({
  name,
  client,
  status,
  progress,
  budget,
  projectId,
  onProgressChange,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseInt(e.target.value, 10);
    if (projectId && onProgressChange) {
      onProgressChange(projectId, newProgress);
    }
  };

  return (
    <div
      className={cn(
        "group relative rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)] transition-all duration-200",
        isHovered && "shadow-[var(--shadow-md)] -translate-y-0.5"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Project: ${name}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--color-text)]">{name}</p>
          <p className="truncate text-xs text-[var(--color-text-secondary)]">{client}</p>
        </div>
        <div className="flex items-center gap-1">
          <Badge variant={getStatusVariant(status)}>{status}</Badge>
          <button
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] opacity-0 transition-opacity",
              isHovered && "opacity-100 hover:bg-[var(--color-secondary)]/30"
            )}
            aria-label="More actions"
          >
            <MoreHorizontal className="h-4 w-4 text-[var(--color-text-secondary)]" />
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
          <span>Progress</span>
          <span className="font-medium text-[var(--color-text)]">{progress}%</span>
        </div>
        <Progress value={progress} className="transition-all duration-300" />
        {onProgressChange && projectId && (
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--color-primary)]"
            aria-label={`Adjust progress for ${name}`}
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </div>

      {budget && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
          <DollarSign className="h-3.5 w-3.5" />
          <span>Budget: {formatCurrency(budget)}</span>
        </div>
      )}
    </div>
  );
}
