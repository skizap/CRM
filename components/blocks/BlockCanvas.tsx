"use client";

import { DndContext, closestCenter, type DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import Block, { type BlockData, blockRegistry } from "@/components/blocks/Block";
import { Button } from "@/components/ui/button";

const initialBlocks: BlockData[] = [
  { id: "block-1", type: "heading", content: "Project overview", level: 2 },
  {
    id: "block-2",
    type: "text",
    content: "Summarize client goals, timeline, and priority deliverables here.",
  },
  { id: "block-3", type: "callout" },
  {
    id: "block-4",
    type: "list",
    items: ["Discovery session", "Design sprint", "Prototype review"],
  },
  { id: "block-5", type: "toggle" },
];

export default function BlockCanvas() {
  const [blocks, setBlocks] = useState<BlockData[]>(initialBlocks);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const blockIds = useMemo(() => blocks.map((block) => block.id), [blocks]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = blocks.findIndex((block) => block.id === active.id);
    const newIndex = blocks.findIndex((block) => block.id === over.id);
    setBlocks((prev) => arrayMove(prev, oldIndex, newIndex));
  };

  const handleSelect = (id: string, multi: boolean) => {
    setSelectedIds((prev) => {
      if (!multi) return [id];
      return prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id];
    });
  };

  const handleDelete = (id: string) => {
    setBlocks((prev) => prev.filter((block) => block.id !== id));
    setSelectedIds((prev) => prev.filter((value) => value !== id));
  };

  const handleAddBlock = () => {
    setBlocks((prev) => [
      ...prev,
      { id: `block-${prev.length + 1}`, type: "text", content: "New block" },
    ]);
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text)]">Block canvas</p>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Drag, select, and organize modular blocks.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleAddBlock}>
          <Plus className="h-4 w-4" />
          Add block
        </Button>
      </div>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blockIds} strategy={verticalListSortingStrategy}>
          <div className={cn("mt-4 space-y-3")}> 
            {blocks.map((block) => {
              const Component = blockRegistry[block.type];
              return (
                <Block
                  key={block.id}
                  id={block.id}
                  selected={selectedIds.includes(block.id)}
                  onSelect={handleSelect}
                  onDelete={handleDelete}
                >
                  <Component
                    text={block.content}
                    title={block.content}
                    level={block.level}
                    items={block.items}
                  />
                </Block>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
