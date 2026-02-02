"use client";

import * as Collapsible from "@radix-ui/react-collapsible";
import { ChevronRight } from "lucide-react";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

export default function ToggleBlock({
  title,
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} className="space-y-2">
      <Collapsible.Trigger className="flex w-full items-center gap-2 text-sm font-medium text-[var(--color-text)]">
        <ChevronRight
          className={cn("h-4 w-4 transition-transform", open && "rotate-90")}
        />
        {title ?? "Toggle section"}
      </Collapsible.Trigger>
      <Collapsible.Content className="ml-6 space-y-2 text-sm text-[var(--color-text-secondary)]">
        {children ?? "Add nested content or additional blocks here."}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
