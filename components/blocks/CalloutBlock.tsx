import { Info } from "lucide-react";

export default function CalloutBlock({
  text,
}: {
  text?: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-secondary)]/30 p-4 text-sm text-[var(--color-text)]">
      <Info className="mt-0.5 h-4 w-4 text-[var(--color-text-secondary)]" />
      <p>{text ?? "Add an important note, reminder, or highlight here."}</p>
    </div>
  );
}
