import { cn } from "@/lib/utils";

export default function ListBlock({
  items,
  variant = "bulleted",
}: {
  items?: string[];
  variant?: "bulleted" | "numbered" | "checklist";
}) {
  const listItems = items ?? ["First item", "Second item", "Third item"];

  if (variant === "checklist") {
    return (
      <div className="space-y-2 text-sm text-[var(--color-text)]">
        {listItems.map((item, index) => (
          <label key={index} className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 accent-[var(--color-primary)]" />
            <span>{item}</span>
          </label>
        ))}
      </div>
    );
  }

  const Tag = variant === "numbered" ? "ol" : "ul";

  return (
    <Tag className={cn("ml-5 list-inside text-sm text-[var(--color-text)]", variant === "numbered" ? "list-decimal" : "list-disc")}>
      {listItems.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </Tag>
  );
}
