import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function CardBlock({
  title,
  description,
  actions,
  children,
  variant = "default",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  variant?: "default" | "outlined" | "elevated";
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4",
        variant === "outlined" && "bg-transparent",
        variant === "elevated" && "shadow-[var(--shadow-md)]",
      )}
    >
      {title ? (
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text)]">{title}</h3>
            {description ? (
              <p className="text-xs text-[var(--color-text-secondary)]">{description}</p>
            ) : null}
          </div>
          {actions}
        </div>
      ) : null}
      <div className="mt-3 text-sm text-[var(--color-text-secondary)]">
        {children ?? "Add modular content here."}
      </div>
    </div>
  );
}
