"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Bold,
  Italic,
  List,
  ListChecks,
  ListOrdered,
  Quote,
  Type,
  GripVertical,
  Trash2,
} from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import TextBlock from "@/components/blocks/TextBlock";
import HeadingBlock from "@/components/blocks/HeadingBlock";
import ListBlock from "@/components/blocks/ListBlock";
import ToggleBlock from "@/components/blocks/ToggleBlock";
import CardBlock from "@/components/blocks/Card";
import DividerBlock from "@/components/blocks/DividerBlock";
import CalloutBlock from "@/components/blocks/CalloutBlock";

export type BlockType =
  | "text"
  | "heading"
  | "list"
  | "toggle"
  | "card"
  | "divider"
  | "callout";

export type BlockData = {
  id: string;
  type: BlockType;
  content?: string;
  level?: number;
  items?: string[];
};

export const blockRegistry: Record<BlockType, (props: any) => JSX.Element> = {
  text: TextBlock,
  heading: HeadingBlock,
  list: ListBlock,
  toggle: ToggleBlock,
  card: CardBlock,
  divider: DividerBlock,
  callout: CalloutBlock,
};

export function BlockToolbar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white p-1 shadow-[var(--shadow-sm)]",
        className,
      )}
    >
      <Button variant="ghost" size="icon" aria-label="Bold">
        <Bold className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Italic">
        <Italic className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Heading">
        <Type className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Bulleted list">
        <List className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Numbered list">
        <ListOrdered className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Checklist">
        <ListChecks className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Quote">
        <Quote className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function Block({
  id,
  selected,
  onSelect,
  onDelete,
  children,
}: {
  id: string;
  selected?: boolean;
  onSelect?: (id: string, multi: boolean) => void;
  onDelete?: (id: string) => void;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(event) => onSelect?.(id, event.metaKey || event.ctrlKey || event.shiftKey)}
      className={cn(
        "group relative rounded-[var(--radius-md)] border border-transparent px-3 py-2 transition",
        selected && "border-[var(--color-primary)]/60 bg-[var(--color-primary)]/5",
      )}
    >
      <div className="absolute left-0 top-3 -translate-x-full pr-2 opacity-0 transition group-hover:opacity-100">
        <button
          className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-secondary)]/40"
          {...attributes}
          {...listeners}
          aria-label="Drag block"
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>
      <div className="absolute right-2 top-2 flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
        <BlockToolbar />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Delete block"
          onClick={(event) => {
            event.stopPropagation();
            onDelete?.(id);
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      {children}
    </div>
  );
}
