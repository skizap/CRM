export default function TextBlock({ text }: { text?: string }) {
  return <p className="text-sm text-[var(--color-text)]">{text ?? "Write your notes here."}</p>;
}
