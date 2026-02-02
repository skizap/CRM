import { cn } from "@/lib/utils";

export default function HeadingBlock({
  text,
  level = 2,
}: {
  text?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cn(
        "font-semibold text-[var(--color-text)]",
        level === 1 && "text-3xl",
        level === 2 && "text-2xl",
        level === 3 && "text-xl",
        level === 4 && "text-lg",
        level >= 5 && "text-base",
      )}
    >
      {text ?? "Section heading"}
    </Tag>
  );
}
